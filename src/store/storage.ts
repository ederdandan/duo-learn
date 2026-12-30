import type { AppState, UserProfile } from '../types';
import { MAX_HEARTS, MAX_HISTORY } from '../lib/rules';
import { weekKey } from '../lib/dates';
import { DEFAULT_PREFS, normalizePrefs } from '../lib/prefs';
import { DEFAULT_NOTIF, normalizeNotifPrefs } from '../lib/notificacoes';

// Banco local versionado:
// - v2 grava em `duo-learn:v2`; a chave v1 (`duo-learn:v1`) é só lida na
//   migração e NUNCA apagada/sobrescrita (rede de segurança).
// - Dado corrompido nunca é sobrescrito: a cópia original é preservada em
//   `duo-learn:corrupt-<hash>` e a tela avisa.
// - Erro ao salvar (cheio/modo privado) volta como resultado, não é engolido.

export const KEY_V2 = 'duo-learn:v2';
export const KEY_V1 = 'duo-learn:v1';

export const emptyState = (): AppState => ({
  version: 2,
  profiles: [],
  activeProfileId: null,
  settings: { muted: false, prefs: { ...DEFAULT_PREFS }, prefsUpdatedAt: 0, notificacoes: { ...DEFAULT_NOTIF } },
});

export interface LoadResult {
  state: AppState;
  /** Aviso para mostrar na tela (migração, dado corrompido preservado...). */
  warning: string | null;
  migratedFromV1: boolean;
}

function hashOf(text: string) {
  let h = 5381;
  for (let i = 0; i < text.length; i++) h = ((h << 5) + h + text.charCodeAt(i)) >>> 0;
  return h.toString(36);
}

/** Preserva o dado corrompido sem sobrescrever cópia anterior igual. */
export function preserveCorrupt(raw: string, storage: Pick<Storage, 'getItem' | 'setItem'> = localStorage): string {
  const key = `duo-learn:corrupt-${hashOf(raw)}`;
  try {
    if (!storage.getItem(key)) storage.setItem(key, raw);
  } catch {
    // nem a cópia coube: o original continua onde estava, intocado
  }
  return key;
}

export function loadState(storage: Pick<Storage, 'getItem' | 'setItem'> = localStorage): LoadResult {
  const rawV2 = safeGet(storage, KEY_V2);
  if (rawV2) {
    try {
      return { state: parseState(JSON.parse(rawV2)), warning: null, migratedFromV1: false };
    } catch {
      const key = preserveCorrupt(rawV2, storage);
      return {
        state: emptyState(),
        warning: `Os dados salvos estavam danificados. Guardamos uma cópia intacta (${key}) e começamos do zero — nada foi apagado por cima. Se tiver um backup, importe no Perfil.`,
        migratedFromV1: false,
      };
    }
  }
  const rawV1 = safeGet(storage, KEY_V1);
  if (rawV1) {
    try {
      const state = parseState(JSON.parse(rawV1));
      return {
        state,
        warning: 'Seu progresso da versão anterior foi trazido para a v2.0, sem perder nada. 🎉',
        migratedFromV1: true,
      };
    } catch {
      const key = preserveCorrupt(rawV1, storage);
      return {
        state: emptyState(),
        warning: `Os dados da versão anterior estavam danificados. Guardamos uma cópia intacta (${key}) e nada foi sobrescrito.`,
        migratedFromV1: false,
      };
    }
  }
  return { state: emptyState(), warning: null, migratedFromV1: false };
}

function safeGet(storage: Pick<Storage, 'getItem'>, key: string): string | null {
  try {
    return storage.getItem(key);
  } catch {
    return null;
  }
}

/** Salva e devolve o erro (null = ok). Quem chama mostra o aviso na tela. */
export function saveState(
  state: AppState,
  storage: Pick<Storage, 'setItem'> = localStorage,
): string | null {
  try {
    storage.setItem(KEY_V2, JSON.stringify(state));
    return null;
  } catch {
    return 'Não consegui salvar neste aparelho (armazenamento cheio ou modo privado). O progresso desta sessão pode se perder ao fechar — exporte um backup no Perfil.';
  }
}

/** Valida e completa campos faltantes (aceita v1, v2 e backups antigos). */
export function parseState(data: unknown): AppState {
  if (!data || typeof data !== 'object' || !Array.isArray((data as AppState).profiles)) {
    throw new Error('Arquivo inválido: não parece um backup do Duo Learn.');
  }
  const d = data as Partial<AppState> & {
    settings?: { muted?: boolean; prefs?: unknown; prefsUpdatedAt?: number; notificacoes?: unknown };
  };
  const raw = (d.profiles ?? []) as Array<Partial<UserProfile> | null>;
  const profiles = raw
    .filter((p): p is Partial<UserProfile> & Pick<UserProfile, 'id' | 'name'> =>
      !!p && typeof p.id === 'string' && typeof p.name === 'string',
    )
    .map((p): UserProfile => {
      const base: UserProfile = {
        id: p.id,
        name: p.name,
        avatar: '🙂',
        photo: null,
        ageGroup: 'adults',
        xp: 0,
        weeklyXp: 0,
        weekId: weekKey(),
        streak: 0,
        lastActiveDate: null,
        streakFreezes: 0,
        hearts: MAX_HEARTS,
        maxHearts: MAX_HEARTS,
        heartsUpdatedAt: Date.now(),
        completedLevels: [],
        badges: [],
        createdAt: Date.now(),
        lessonInProgress: null,
        history: [],
        answers: { correct: 0, wrong: 0 },
        inactivityResetFor: null,
        dailyGoal: 20,
        dailyXp: 0,
        dailyDate: null,
        goalDays: 0,
        reviews: {},
        mastered: 0,
        quests: null,
        chestsOpened: 0,
        notice: null,
        level: 'A1',
        updatedAt: 0,
        completedLessons: [],
        learnedChunks: [],
        tutorialSeen: false,
        guest: false,
        comboDay: null,
        trainingDay: null,
        unlockedThrough: 0,
        placementScore: null,
        prefs: { ...DEFAULT_PREFS },
      };
      const merged = { ...base, ...p };
      // Migração v1: quem já jogava não precisa de tutorial nem perde nada.
      if (p.updatedAt === undefined) {
        merged.updatedAt = p.createdAt ?? Date.now();
        merged.tutorialSeen = (p.xp ?? 0) > 0 || (p.completedLevels?.length ?? 0) > 0;
      }
      if (!['kids', 'teens', 'adults', 'seniors'].includes(merged.ageGroup)) merged.ageGroup = 'adults';
      if (!['A1', 'A2', 'B1'].includes(merged.level)) merged.level = 'A1';
      merged.history = (merged.history ?? []).slice(0, MAX_HISTORY);
      merged.completedLessons = merged.completedLessons ?? [];
      merged.learnedChunks = merged.learnedChunks ?? [];
      merged.completedLevels = merged.completedLevels ?? [];
      merged.badges = merged.badges ?? [];
      merged.reviews = merged.reviews ?? {};
      // v2.1: preferências por perfil; estado v2.0 ganha os padrões sem perder nada.
      merged.prefs = normalizePrefs((p as { prefs?: unknown }).prefs);
      return merged;
    });
  const activeProfileId = profiles.some((p) => p.id === d.activeProfileId) ? d.activeProfileId! : null;
  return {
    version: 2,
    profiles,
    activeProfileId,
    settings: {
      muted: d.settings?.muted === true,
      prefs: normalizePrefs(d.settings?.prefs),
      prefsUpdatedAt: typeof d.settings?.prefsUpdatedAt === 'number' ? d.settings.prefsUpdatedAt : 0,
      // v2.4: estado v2.3 ganha o lembrete desligado, sem perder nada.
      notificacoes: normalizeNotifPrefs(d.settings?.notificacoes),
    },
  };
}

export function downloadBackup(state: AppState) {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `duo-learn-backup-${new Date().toISOString().slice(0, 10)}.json`;
  a.click();
  URL.revokeObjectURL(url);
}

const union = (a: string[] = [], b: string[] = []) => [...new Set([...a, ...b])];

/**
 * Junta dois perfis de mesmo id sem descartar progresso em silêncio:
 * base = o alterado mais recentemente; conquistas/lições/chunks são união;
 * contadores ficam com o maior valor. Devolve também o que mudou.
 */
export function mergeProfile(a: UserProfile, b: UserProfile): { profile: UserProfile; notes: string[] } {
  const [base, other] = (a.updatedAt ?? 0) >= (b.updatedAt ?? 0) ? [a, b] : [b, a];
  const notes: string[] = [];
  const profile: UserProfile = {
    ...base,
    xp: Math.max(a.xp, b.xp),
    weeklyXp: base.weekId === other.weekId ? Math.max(a.weeklyXp, b.weeklyXp) : base.weeklyXp,
    streak: Math.max(a.streak, b.streak),
    completedLevels: union(a.completedLevels, b.completedLevels),
    completedLessons: union(a.completedLessons, b.completedLessons),
    learnedChunks: union(a.learnedChunks, b.learnedChunks),
    badges: union(a.badges, b.badges),
    mastered: Math.max(a.mastered, b.mastered),
    goalDays: Math.max(a.goalDays, b.goalDays),
    chestsOpened: Math.max(a.chestsOpened, b.chestsOpened),
    answers: {
      correct: Math.max(a.answers.correct, b.answers.correct),
      wrong: Math.max(a.answers.wrong, b.answers.wrong),
    },
    reviews: mergeReviews(a.reviews, b.reviews),
    history: mergeHistory(a.history, b.history),
    unlockedThrough: Math.max(a.unlockedThrough ?? 0, b.unlockedThrough ?? 0),
    tutorialSeen: a.tutorialSeen || b.tutorialSeen,
    updatedAt: Math.max(a.updatedAt ?? 0, b.updatedAt ?? 0),
  };
  if (profile.completedLessons.length > base.completedLessons.length) {
    notes.push(`+${profile.completedLessons.length - base.completedLessons.length} lição(ões) v2`);
  }
  if (profile.completedLevels.length > base.completedLevels.length) {
    notes.push(`+${profile.completedLevels.length - base.completedLevels.length} lição(ões) do banco`);
  }
  if (profile.xp > base.xp) notes.push(`XP ${base.xp} → ${profile.xp}`);
  return { profile, notes };
}

function mergeReviews(
  a: UserProfile['reviews'],
  b: UserProfile['reviews'],
): UserProfile['reviews'] {
  const out = { ...a };
  for (const [id, item] of Object.entries(b)) {
    const old = out[id];
    if (!old || item.due > old.due) out[id] = { ...item, misses: Math.max(item.misses, old?.misses ?? 0) };
  }
  return out;
}

function mergeHistory(a: UserProfile['history'], b: UserProfile['history']) {
  const seen = new Set<string>();
  return [...a, ...b]
    .filter((h) => {
      const key = `${h.at}|${h.kind}|${h.title}|${h.xp}`;
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((x, y) => y.at - x.at)
    .slice(0, MAX_HISTORY);
}

export interface MergeReport {
  state: AppState;
  lines: string[];
}

/** Merge de backup/aba com relatório do que entrou (nada some em silêncio). */
export function mergeStatesWithReport(current: AppState, incoming: AppState): MergeReport {
  const lines: string[] = [];
  const byId = new Map(current.profiles.map((p) => [p.id, p]));
  for (const p of incoming.profiles) {
    const existing = byId.get(p.id);
    if (!existing) {
      byId.set(p.id, p);
      lines.push(`Perfil novo importado: ${p.name} (${p.xp} XP).`);
    } else {
      const { profile, notes } = mergeProfile(existing, p);
      byId.set(p.id, profile);
      lines.push(
        notes.length
          ? `${p.name}: progresso juntado (${notes.join(', ')}).`
          : `${p.name}: já estava igual ou mais novo aqui; nada foi perdido.`,
      );
    }
  }
  return {
    state: {
      ...current,
      profiles: [...byId.values()],
      activeProfileId: current.activeProfileId ?? incoming.activeProfileId,
      settings:
        (incoming.settings.prefsUpdatedAt ?? 0) > (current.settings.prefsUpdatedAt ?? 0)
          ? incoming.settings
          : current.settings,
    },
    lines,
  };
}

export function mergeStates(current: AppState, incoming: AppState): AppState {
  return mergeStatesWithReport(current, incoming).state;
}
