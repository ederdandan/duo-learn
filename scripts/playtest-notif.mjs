// Playtest v2.4: lembrete push pela Central de Avisos (mock de Notification/
// PushManager/serviceWorker + rota da Central interceptada e registrada).
// Uso: npm run build && npx vite preview --port 4173 & node scripts/playtest-notif.mjs
import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync } from 'node:fs';

const BASE = process.env.BASE_URL ?? 'http://localhost:4173/';
const EXE =
  process.env.CHROME_PATH ?? `${process.env.HOME}/.cache/ms-playwright/chromium-1255/chrome-linux64/chrome`;
mkdirSync(new URL('../shots', import.meta.url), { recursive: true });

const problems = [];
const notes = [];
const check = (cond, msg) => (cond ? notes.push(`✔ ${msg}`) : problems.push(msg));

const PREFS = {
  theme: 'system', accent: 'roxo', fontStep: 1, readingMode: 'bilingual',
  voiceRate: 1, voiceURI: null, motion: 'system', highContrast: false,
  autoplayDialogue: false, soundEffects: true,
};
const seed = (notificacoes) => ({
  version: 2,
  profiles: [{
    id: 'p1', name: 'Teste', avatar: '🙂', photo: null, ageGroup: 'adults',
    xp: 40, weeklyXp: 20, weekId: '2026-W01', streak: 2, hearts: 5, maxHearts: 5,
    completedLessons: [], learnedChunks: [], tutorialSeen: true, level: 'A1',
    updatedAt: Date.now(), createdAt: Date.now() - 86400000, prefs: PREFS,
  }],
  activeProfileId: 'p1',
  settings: { muted: false, prefs: PREFS, prefsUpdatedAt: Date.now(), ...(notificacoes ? { notificacoes } : {}) },
});

const browser = await chromium.launch({ executablePath: EXE, args: ['--no-sandbox'] });

async function newPage({ notificacoes = null, permissao = 'default', ios = false } = {}) {
  const ctx = await browser.newContext({
    viewport: { width: 390, height: 844 },
    ...(ios ? { userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15' } : {}),
  });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() === 'error') problems.push(`console: ${m.text()}`); });
  page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
  const chamadas = [];
  await page.route('https://central-avisos.catequeseemcancao.workers.dev/**', async (route) => {
    const req = route.request();
    if (req.method() === 'GET') {
      chamadas.push({ acao: 'vapid' });
      return route.fulfill({ json: { publicKey: 'BEl62iUYgUivxIkv69yViEuiBIa-Ib9-SkvMeAtA3LFgDzkrxZJjSgSnfckjBJuBkr3qBUYIHBQFLXYp5Nksh8U' } });
    }
    const corpo = req.postDataJSON();
    chamadas.push(corpo);
    return route.fulfill({ json: corpo.acao === 'status' ? { inscrito: true } : { ok: true } });
  });
  await page.addInitScript(({ estado, permissao, ios }) => {
    if (!localStorage.getItem('duo-learn:v2')) localStorage.setItem('duo-learn:v2', JSON.stringify(estado));
    let perm = sessionStorage.getItem('mock-perm') || permissao;
    window.Notification = class {
      static get permission() { return perm; }
      static async requestPermission() { if (perm === 'default') perm = 'granted'; sessionStorage.setItem('mock-perm', perm); return perm; }
    };
    if (ios) { delete window.PushManager; }
    else window.PushManager = class {};
    let sub = null;
    const novaSub = () => { sessionStorage.setItem('mock-sub', '1'); return (sub = {
      endpoint: 'https://push.example.com/duo-teste',
      toJSON: () => ({ endpoint: 'https://push.example.com/duo-teste', keys: { p256dh: 'chave', auth: 'segredo' } }),
      unsubscribe: async () => { sub = null; sessionStorage.removeItem('mock-sub'); return true; },
    }); };
    const reg = {
      pushManager: {
        getSubscription: async () => sub ?? (sessionStorage.getItem('mock-sub') ? novaSub() : null),
        subscribe: async () => novaSub(),
      },
      update: async () => {},
    };
    Object.defineProperty(navigator, 'serviceWorker', {
      configurable: true,
      value: { ready: Promise.resolve(reg), register: async () => reg, getRegistration: async () => reg },
    });
  }, { estado: seed(notificacoes), permissao, ios });
  await page.goto(BASE);
  return { ctx, page, chamadas };
}

async function abrirAjustesNotif(page) {
  await page.getByRole('button', { name: /Perfil/ }).last().click();
  await page.getByText('🔔 Notificações').scrollIntoViewIfNeeded();
}

// 1) Ligar no gesto: pede permissão, inscreve na Central com horário/fuso.
{
  const { ctx, page, chamadas } = await newPage();
  await abrirAjustesNotif(page);
  check(await page.getByText('Desligado neste aparelho.').isVisible(), 'estado inicial: desligado');
  await page.getByRole('switch', { name: 'Lembrete diário de estudo' }).click();
  await page.waitForTimeout(400);
  const ins = chamadas.find((c) => c.acao === 'inscrever');
  check(!!ins, 'ligar chamou inscrever na Central');
  check(ins?.prefs?.tipos?.lembrete?.hora === '19:00', 'inscrição com horário padrão 19:00');
  check(ins?.prefs?.naoAvisarSeAbriu === true, 'supressão "já estudei hoje" ligada por padrão');
  check(typeof ins?.fuso === 'string' && ins.fuso.length > 2, `fuso enviado (${ins?.fuso})`);
  check(await page.getByText(/Lembrete ligado para as 19:00/).isVisible(), 'estado visível ao ligar');
  await page.screenshot({ path: new URL('../shots/notif-ajustes.png', import.meta.url).pathname });

  // 2) Mudar o horário sincroniza (rearme é regra da Central, testada lá).
  await page.getByLabel('Horário do lembrete diário').fill('07:30');
  await page.waitForTimeout(400);
  const atu = chamadas.filter((c) => c.acao === 'atualizar').at(-1);
  check(atu?.prefs?.tipos?.lembrete?.hora === '07:30', 'mudar horário sincronizou 07:30');
  check(await page.getByText(/Lembrete às 07:30/).isVisible(), 'tela avisa que o horário novo vale já hoje');

  // 3) Botão de teste chama a Central com o tipo real.
  await page.getByRole('button', { name: /Testar notificação agora/ }).click();
  await page.waitForTimeout(300);
  check(chamadas.some((c) => c.acao === 'teste' && c.tipo === 'lembrete'), 'teste chamou a Central (tipo lembrete)');

  // 4) Recarregar: ligado + horário persistem e a auto-cura sincroniza.
  const antes = chamadas.length;
  await page.reload();
  await page.waitForTimeout(600);
  check(chamadas.slice(antes).some((c) => c.acao === 'atualizar'), 'auto-cura ao abrir sincronizou');
  await abrirAjustesNotif(page);
  check(await page.getByLabel('Horário do lembrete diário').inputValue() === '07:30', 'horário persistiu após recarregar');
  check(await page.getByRole('switch', { name: 'Lembrete diário de estudo' }).getAttribute('aria-checked') === 'true',
    'ligado persistiu após recarregar');
  check(await page.getByText(/Inscrito neste aparelho/).isVisible(), 'estado visível: inscrito (conferido no servidor)');

  // 5) Desligar apaga na Central.
  await page.getByRole('switch', { name: 'Lembrete diário de estudo' }).click();
  await page.waitForTimeout(400);
  check(chamadas.some((c) => c.acao === 'desativar'), 'desligar chamou desativar na Central');
  await ctx.close();
}

// 6) Permissão negada: não liga e explica.
{
  const { ctx, page, chamadas } = await newPage({ permissao: 'denied' });
  await abrirAjustesNotif(page);
  await page.getByRole('switch', { name: 'Lembrete diário de estudo' }).click();
  await page.waitForTimeout(400);
  check(await page.getByText(/Permissão negada/).isVisible(), 'permissão negada explicada na tela');
  check(!chamadas.some((c) => c.acao === 'inscrever'), 'sem permissão, nada foi inscrito');
  check(await page.getByRole('switch', { name: 'Lembrete diário de estudo' }).getAttribute('aria-checked') === 'false',
    'continuou desligado após negação');
  await ctx.close();
}

// 7) iPhone sem instalar: explica a regra do iOS, sem botão morto.
{
  const { ctx, page } = await newPage({ ios: true, notificacoes: { ativo: true, hora: '19:00', naoAvisarSeEstudou: true } });
  await abrirAjustesNotif(page);
  check(await page.getByText(/Adicionar à Tela de Início/).first().isVisible(), 'iOS sem instalar: caminho explicado');
  await page.screenshot({ path: new URL('../shots/notif-ios.png', import.meta.url).pathname });
  await ctx.close();
}

// 8) Service worker tem push + clique abrindo na trilha.
{
  const sw = readFileSync(new URL('../public/sw.js', import.meta.url), 'utf8');
  check(sw.includes("addEventListener('push'"), 'SW trata push');
  check(sw.includes("addEventListener('notificationclick'"), 'SW trata clique na notificação');
  check(sw.includes('#estudar'), 'clique abre em #estudar (trilha/lição do dia)');
  check(sw.includes("addEventListener('pushsubscriptionchange'"), 'SW reinscreve se a inscrição mudar');
}

await browser.close();
console.log(notes.join('\n'));
if (problems.length) {
  console.log('\nPROBLEMAS:');
  problems.forEach((p) => console.log(`✘ ${p}`));
  process.exit(1);
}
console.log(`\nPlaytest notificações: ${notes.length} verificações OK`);
