// Notificações push pela Central de Avisos (Cloudflare), mesmo fluxo do
// Liturgia do Dia e do Orações Católicas: inscrição push do aparelho +
// horário/fuso/preferência na Central, cron a cada minuto (horário exato).
//
// Desenho: UM aviso, o lembrete diário de estudo em horário escolhido pela
// pessoa, com supressão "já estudei hoje" (o app avisa a Central quando uma
// lição/treino/revisão é concluído — só abrir o app não suprime). Revisão
// vencida/ofensiva em risco exigiriam sincronizar progresso com o servidor;
// por privacidade (criança no app) e simplicidade, ficam fora: a Central só
// sabe inscrição, horário, fuso e que houve estudo hoje. Mudar o horário
// rearma o aviso no mesmo dia (regra da Central, testada lá).
//
// A configuração é POR APARELHO (a inscrição push é do aparelho, como nos
// outros dois apps), não por perfil: um lembrete por celular, mesmo com a
// família toda tendo perfil nele. Estudou qualquer perfil → não avisa.

import { todayKey } from './dates';
import { isIos, isStandalone } from './pwa';

export const AVISOS_URL = 'https://central-avisos.catequeseemcancao.workers.dev/duo-learn';
const TOKEN_KEY = 'duo-learn-avisos-token';

export interface NotifPrefs {
  ativo: boolean;
  /** Horário local do lembrete (HH:MM). */
  hora: string;
  /** Não avisar se alguém já estudou hoje neste aparelho. */
  naoAvisarSeEstudou: boolean;
}

export const DEFAULT_NOTIF: NotifPrefs = { ativo: false, hora: '19:00', naoAvisarSeEstudou: true };

const HORA = /^([01]\d|2[0-3]):[0-5]\d$/;
export const horaNotifValida = (h: unknown): h is string => typeof h === 'string' && HORA.test(h);

/** Valida/completa a configuração vinda do disco/backup (migração v2.3 → v2.4). */
export function normalizeNotifPrefs(raw: unknown): NotifPrefs {
  const p = (raw && typeof raw === 'object' ? raw : {}) as Partial<NotifPrefs>;
  return {
    ativo: p.ativo === true,
    hora: horaNotifValida(p.hora) ? p.hora : DEFAULT_NOTIF.hora,
    naoAvisarSeEstudou: p.naoAvisarSeEstudou !== false,
  };
}

/** Preferências no formato genérico da Central de Avisos. */
export function prefsCentral(cfg: NotifPrefs) {
  return {
    tipos: { lembrete: { ativo: true, hora: cfg.hora } },
    naoAvisarSeAbriu: cfg.naoAvisarSeEstudou,
  };
}

export type SuportePush = 'ok' | 'ios-instalar' | 'sem-suporte';

/**
 * Push funciona aqui? No iPhone/iPad, só com o app instalado na tela de
 * início (regra do iOS) — a tela explica em vez de mostrar botão morto.
 */
export function suportePush(
  env: { sw: boolean; push: boolean; notification: boolean; ios: boolean; standalone: boolean } = {
    sw: 'serviceWorker' in navigator,
    push: 'PushManager' in window,
    notification: 'Notification' in window,
    ios: isIos(),
    standalone: isStandalone(),
  },
): SuportePush {
  if (env.sw && env.push && env.notification) return 'ok';
  if (env.ios && !env.standalone) return 'ios-instalar';
  return 'sem-suporte';
}

export const permissaoNotif = (): NotificationPermission | 'sem-suporte' =>
  'Notification' in window ? Notification.permission : 'sem-suporte';

function tokenAparelho(): string {
  let t = localStorage.getItem(TOKEN_KEY);
  if (!t || t.length < 32) {
    t =
      (crypto.randomUUID ? crypto.randomUUID().replace(/-/g, '') : '') +
      Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, '0')).join('');
    localStorage.setItem(TOKEN_KEY, t);
  }
  return t;
}

async function chamar(acao: string, dados: Record<string, unknown> = {}) {
  const r = await fetch(AVISOS_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ acao, token: tokenAparelho(), ...dados }),
  });
  const corpo = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(corpo.erro || `Servidor respondeu ${r.status}`);
  return corpo;
}

function vapidBytes(s: string) {
  const b = s.replace(/-/g, '+').replace(/_/g, '/');
  const raw = atob(b + '='.repeat((4 - (b.length % 4)) % 4));
  return Uint8Array.from(raw, (c) => c.charCodeAt(0));
}

async function assinar(): Promise<PushSubscription> {
  const reg = await navigator.serviceWorker.ready;
  let sub = await reg.pushManager.getSubscription();
  if (!sub) {
    const r = await fetch(`${AVISOS_URL}?acao=vapid`);
    if (!r.ok) throw new Error('Não consegui falar com a Central de Avisos agora.');
    const { publicKey } = await r.json();
    sub = await reg.pushManager.subscribe({
      userVisibleOnly: true,
      applicationServerKey: vapidBytes(publicKey),
    });
  }
  return sub;
}

const fusoAparelho = () => Intl.DateTimeFormat().resolvedOptions().timeZone || 'America/Sao_Paulo';

/** Inscreve/atualiza na Central (auto-cura: reinscreve se a inscrição caiu). */
export async function sincronizarNotif(cfg: NotifPrefs, acao: 'inscrever' | 'atualizar' = 'atualizar') {
  const sub = await assinar();
  await chamar(acao, { inscricao: sub.toJSON(), fuso: fusoAparelho(), prefs: prefsCentral(cfg) });
}

/** Liga no gesto da pessoa: pede permissão, inscreve e registra na Central. */
export async function ligarNotif(cfg: NotifPrefs) {
  if (suportePush() !== 'ok') throw new Error('Este navegador não suporta avisos neste aparelho.');
  const perm = await Notification.requestPermission();
  if (perm !== 'granted') {
    throw new Error('Permissão negada. Libere as notificações do Duo Learn nos ajustes do aparelho.');
  }
  await sincronizarNotif(cfg, 'inscrever');
}

/** Desliga: apaga da Central e cancela a inscrição do aparelho. */
export async function desligarNotif() {
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    await chamar('desativar', { endpoint: sub?.endpoint });
    await sub?.unsubscribe();
  } catch {
    // sem rede a inscrição local já era o que importava; a Central limpa no 410
  }
}

/** Estado real no servidor: inscrito ou não (null = não deu pra conferir). */
export async function statusNotif(): Promise<boolean | null> {
  try {
    const reg = await navigator.serviceWorker.ready;
    const sub = await reg.pushManager.getSubscription();
    if (!sub) return false;
    const st = await chamar('status', { endpoint: sub.endpoint });
    return st.inscrito === true;
  } catch {
    return null;
  }
}

/** Botão "Testar notificação agora": manda o lembrete real de hoje. */
export async function testarNotif() {
  const reg = await navigator.serviceWorker.ready;
  const sub = await reg.pushManager.getSubscription();
  if (!sub) throw new Error('Este aparelho ainda não está inscrito. Desligue e ligue de novo.');
  await chamar('teste', { endpoint: sub.endpoint, tipo: 'lembrete' });
}

/**
 * Avisa a Central que houve estudo hoje (supressão do lembrete). É a ação
 * 'abriu' do protocolo, com a semântica de "estudou" neste app.
 */
export async function avisarEstudouHoje() {
  const reg = await navigator.serviceWorker.ready;
  const sub = await reg.pushManager.getSubscription();
  if (!sub) return;
  await chamar('abriu', { endpoint: sub.endpoint, data: todayKey() });
}
