import type { AgeGroup, CefrLevel, HistoryEntry, UserProfile } from '../types';
import { findLevel, trackLevels, tracks } from '../data/curriculum';
import { lessonsFor } from '../data/v2';
import { daysBetween, todayKey, weekKey } from './dates';
import { DEFAULT_PREFS } from './prefs';

// Regras do jogo em um único lugar, como funções puras (fáceis de testar).

/** Corações padrão (= erros permitidos antes de pausar). Cada perfil pode mudar. */
export const MAX_HEARTS = 5;
export const HEART_OPTIONS = [3, 5, 10, 20];
export const maxHearts = (p: Pick<UserProfile, 'maxHearts'>) => p.maxHearts || MAX_HEARTS;
export const HEART_REFILL_MS = 30 * 60 * 1000; // 1 coração a cada 30 min
export const XP_PER_LESSON = 20;
export const XP_PERFECT_BONUS = 5;
export const XP_PRACTICE = 5;
export const STREAK_FREEZE_COST = 50;
export const MAX_STREAK_FREEZES = 2;
/** Dias seguidos sem jogar que fazem a etapa atual recomeçar. */
export const INACTIVITY_DAYS = 5;
export const MAX_HISTORY = 200;

export const AGE_GROUPS: Record<AgeGroup, { label: string; emoji: string; ttsRate: number; hint: string }> = {
  kids: { label: 'Crianças', emoji: '🧒', ttsRate: 0.92, hint: 'Escola, família e brincadeira' },
  teens: { label: 'Adolescentes', emoji: '🎧', ttsRate: 0.98, hint: 'Música, amigos e celular' },
  adults: { label: 'Adultos', emoji: '🧑', ttsRate: 0.95, hint: 'Vida real: comida, viagem, trabalho' },
  seniors: { label: '60+', emoji: '🧓', ttsRate: 0.82, hint: 'Saúde e família, letra grande e voz lenta' },
};

export const LEVELS: Record<CefrLevel, { label: string; hint: string }> = {
  A1: { label: 'A1 · Começando', hint: 'Frases curtas do dia a dia' },
  A2: { label: 'A2 · Já me viro', hint: 'Ligo frases e conto o que aconteceu' },
  B1: { label: 'B1 · Converso', hint: 'Dou opinião e explico o porquê' },
};

export const BADGES: Record<string, { label: string; icon: string; description: string }> = {
  first_lesson: { label: 'Primeira lição', icon: '🎉', description: 'Completou a primeira lição' },
  perfect: { label: 'Perfeito', icon: '💎', description: 'Lição sem nenhum erro' },
  streak_3: { label: 'Constância', icon: '🔥', description: '3 dias seguidos' },
  streak_7: { label: 'Semana de fogo', icon: '🌟', description: '7 dias seguidos' },
  xp_100: { label: 'Centena', icon: '💯', description: '100 XP acumulados' },
  unit_1: { label: 'Primeira etapa', icon: '🏅', description: 'Concluiu uma etapa inteira' },
  answers_100: { label: '100 respostas', icon: '🎯', description: 'Acertou 100 respostas' },
  goal_1: { label: 'Meta batida', icon: '✅', description: 'Bateu a meta diária pela primeira vez' },
  goal_7: { label: '7 metas', icon: '📆', description: 'Bateu a meta diária em 7 dias' },
  first_review: { label: 'Revisor', icon: '🔁', description: 'Fez a primeira revisão de erros' },
  mastered_10: { label: 'Fixou 10', icon: '🧠', description: 'Dominou 10 itens que tinha errado' },
  first_chest: { label: 'Primeiro baú', icon: '🎁', description: 'Abriu o primeiro baú de missão' },
  all_levels: { label: 'Mestre da trilha', icon: '👑', description: 'Concluiu todas as lições' },
};

export function newProfile(
  name: string,
  avatar: string,
  ageGroup: AgeGroup,
  hearts = MAX_HEARTS,
  photo: string | null = null,
  opts: { level?: CefrLevel; guest?: boolean; unlockedThrough?: number; placementScore?: number | null } = {},
): UserProfile {
  const now = Date.now();
  return {
    id: `usr_${now}_${Math.random().toString(36).slice(2, 6)}`,
    name: name.trim(),
    avatar,
    photo,
    ageGroup,
    xp: 0,
    weeklyXp: 0,
    weekId: weekKey(),
    streak: 0,
    lastActiveDate: null,
    streakFreezes: 0,
    hearts,
    maxHearts: hearts,
    heartsUpdatedAt: now,
    completedLevels: [],
    badges: [],
    createdAt: now,
    lessonInProgress: null,
    history: [],
    answers: { correct: 0, wrong: 0 },
    inactivityResetFor: null,
    notice: null,
    dailyGoal: DEFAULT_DAILY_GOAL,
    dailyXp: 0,
    dailyDate: null,
    goalDays: 0,
    reviews: {},
    mastered: 0,
    quests: null,
    chestsOpened: 0,
    level: opts.level ?? 'A1',
    updatedAt: now,
    completedLessons: [],
    learnedChunks: [],
    tutorialSeen: false,
    guest: opts.guest ?? false,
    comboDay: null,
    trainingDay: null,
    unlockedThrough: opts.unlockedThrough ?? 0,
    placementScore: opts.placementScore ?? null,
    prefs: { ...DEFAULT_PREFS },
  };
}

const addHistory = (p: UserProfile, e: HistoryEntry): HistoryEntry[] => [e, ...p.history].slice(0, MAX_HISTORY);

/** Dias sem jogar: NENHUMA punição (60+ e criança de férias não perdem nada).
 * Só um aviso carinhoso de retomada, uma vez por ausência. */
export function applyInactivityReset(p: UserProfile, now = Date.now()): UserProfile {
  if (!p.lastActiveDate || p.inactivityResetFor === p.lastActiveDate) return p;
  const missed = daysBetween(p.lastActiveDate, todayKey(new Date(now))) - 1;
  if (missed < INACTIVITY_DAYS) return p;
  return {
    ...p,
    inactivityResetFor: p.lastActiveDate,
    notice: `Que bom te ver de volta! Foram ${missed} dias de pausa e está tudo guardado: XP, lições e conquistas continuam aqui. Retome de onde parou, sem pressa. 💪`,
  };
}

/**
 * Aplica as regras que dependem do tempo: reset semanal do weeklyXp,
 * recarga de corações e quebra de streak. Chamado ao carregar e periodicamente.
 */
export function refreshProfile(p: UserProfile, now = Date.now()): UserProfile {
  let next = applyInactivityReset(p, now);
  const wk = weekKey(new Date(now));
  if (p.weekId !== wk) next = { ...next, weeklyXp: 0, weekId: wk };

  const max = maxHearts(next);
  if (next.hearts < max) {
    const gained = Math.floor((now - next.heartsUpdatedAt) / HEART_REFILL_MS);
    if (gained > 0) {
      const hearts = Math.min(max, next.hearts + gained);
      next = {
        ...next,
        hearts,
        heartsUpdatedAt: hearts === max ? now : next.heartsUpdatedAt + gained * HEART_REFILL_MS,
      };
    }
  }

  if (next.lastActiveDate && next.streak > 0) {
    const gap = daysBetween(next.lastActiveDate, todayKey(new Date(now)));
    // gap 1 = ainda pode jogar hoje; cada dia perdido consome um bloqueio.
    const missed = gap - 1;
    if (missed > next.streakFreezes) next = { ...next, streak: 0 };
  }
  return next;
}

/** Milissegundos até o próximo coração (ou null se cheio). */
export function msToNextHeart(p: UserProfile, now = Date.now()) {
  if (p.hearts >= maxHearts(p)) return null;
  return Math.max(0, HEART_REFILL_MS - (now - p.heartsUpdatedAt));
}

export function loseHeart(p: UserProfile): UserProfile {
  if (p.hearts <= 0) return p;
  // Se estava cheio, o relógio da recarga começa agora.
  const heartsUpdatedAt = p.hearts >= maxHearts(p) ? Date.now() : p.heartsUpdatedAt;
  return { ...p, hearts: p.hearts - 1, heartsUpdatedAt };
}

export interface LessonResult {
  /** Lição jogada (vazio numa revisão de erros). */
  levelId: string;
  mistakes: number;
  practice: boolean;
  /** Revisão de erros: não conclui lição, recupera 1 coração. */
  review?: boolean;
  /** Treino sob demanda (recombinação de chunks): XP decrescente no dia. */
  training?: boolean;
  /** Lição v2 concluída: entra em completedLessons e os chunks são aprendidos. */
  lessonV2Id?: string;
  chunkIds?: string[];
  title?: string;
}

export interface LessonReward {
  xp: number;
  newBadges: string[];
  streak: number;
  streakIncreased: boolean;
  dailyXp: number;
  dailyGoal: number;
  /** A meta diária foi batida justamente nesta lição. */
  dailyGoalReached: boolean;
}

// ---------- Meta diária ----------

export const DAILY_GOAL_OPTIONS = [10, 20, 30, 50];
export const DEFAULT_DAILY_GOAL = 20;

export const dailyGoal = (p: Pick<UserProfile, 'dailyGoal'>) => p.dailyGoal || DEFAULT_DAILY_GOAL;

/** XP ganho hoje (zera sozinho na virada do dia). */
export function dailyXpToday(p: Pick<UserProfile, 'dailyXp' | 'dailyDate'>, now = new Date()) {
  return p.dailyDate === todayKey(now) ? p.dailyXp : 0;
}

// ---------- Revisão de erros (repetição espaçada) ----------

/**
 * Caixas de Leitner: cada acerto na revisão empurra o item para a próxima
 * caixa, que volta depois de mais dias. Passou da última → item dominado.
 * Caixa 0 = errou agora (pode revisar já).
 */
export const REVIEW_INTERVALS_DAYS = [0, 1, 3, 7, 14];
export const REVIEW_SESSION_SIZE = 10;
export const XP_REVIEW = 10;
const DAY_MS = 86_400_000;

/** Errou um exercício numa lição: entra (ou volta) para a revisão. */
export function markForReview(p: UserProfile, exerciseId: string, now = Date.now()): UserProfile {
  const old = p.reviews[exerciseId];
  return { ...p, reviews: { ...p.reviews, [exerciseId]: { box: 0, due: now, misses: (old?.misses ?? 0) + 1 } } };
}

/** Resultado da 1ª tentativa de um item numa revisão. */
export function gradeReview(p: UserProfile, exerciseId: string, correct: boolean, now = Date.now()): UserProfile {
  const old = p.reviews[exerciseId];
  if (!old) return p;
  const reviews = { ...p.reviews };
  if (!correct) {
    reviews[exerciseId] = { box: 0, due: now + DAY_MS, misses: old.misses + 1 };
    return { ...p, reviews };
  }
  const box = old.box + 1;
  if (box >= REVIEW_INTERVALS_DAYS.length) {
    delete reviews[exerciseId];
    return { ...p, reviews, mastered: p.mastered + 1 };
  }
  reviews[exerciseId] = { ...old, box, due: now + REVIEW_INTERVALS_DAYS[box] * DAY_MS };
  return { ...p, reviews };
}

/** Itens da trilha atual para revisar, os mais atrasados primeiro. */
export function reviewQueue(p: UserProfile, now = Date.now()) {
  const inTrack = new Set([
    ...trackLevels(p.ageGroup).flatMap((l) => l.exercises.map((e) => e.id)),
    // Exercícios v2 errados: id "<lessonId>:ex<índice>" ou "<lessonId>:production".
    ...lessonsFor(p.ageGroup).flatMap((l) => [
      ...l.exercises.map((_, i) => `${l.id}:ex${i}`),
      `${l.id}:production`,
    ]),
  ]);
  const items = Object.entries(p.reviews).filter(([id]) => inTrack.has(id));
  return {
    due: items
      .filter(([, r]) => r.due <= now)
      .sort((a, b) => a[1].due - b[1].due)
      .map(([id]) => id),
    scheduled: items.length,
    nextDue: items.filter(([, r]) => r.due > now).reduce((m, [, r]) => Math.min(m, r.due), Infinity),
  };
}

/** XP do treino sob demanda: retorno decrescente no dia (fecha o farm). */
export const TRAINING_XP_TABLE = [10, 8, 6, 4, 2, 1];
export function trainingXpFor(countToday: number): number {
  return countToday < TRAINING_XP_TABLE.length ? TRAINING_XP_TABLE[countToday] : 0;
}
export function trainingCountToday(p: Pick<UserProfile, 'trainingDay'>, now = new Date()) {
  return p.trainingDay?.date === todayKey(now) ? p.trainingDay.count : 0;
}

export function completeLesson(p: UserProfile, r: LessonResult): { profile: UserProfile; reward: LessonReward } {
  const today = todayKey();
  const xp = r.review
    ? XP_REVIEW
    : r.training
      ? trainingXpFor(trainingCountToday(p))
      : r.practice
        ? XP_PRACTICE
        : XP_PER_LESSON + (r.mistakes === 0 ? XP_PERFECT_BONUS : 0);
  const goal = dailyGoal(p);
  const dailyBefore = dailyXpToday(p);
  const dailyXp = dailyBefore + xp;

  // Streak
  let { streak, streakFreezes } = p;
  let streakIncreased = false;
  if (p.lastActiveDate !== today) {
    const gap = p.lastActiveDate ? daysBetween(p.lastActiveDate, today) : Infinity;
    const missed = gap - 1;
    if (streak > 0 && missed >= 0 && missed <= streakFreezes) {
      streakFreezes -= missed;
      streak += 1;
    } else {
      streak = 1;
    }
    streakIncreased = true;
  }

  const completedLevels =
    r.review || r.practice || r.training || !r.levelId || p.completedLevels.includes(r.levelId)
      ? p.completedLevels
      : [...p.completedLevels, r.levelId];
  const completedLessons =
    r.lessonV2Id && !r.practice && !p.completedLessons.includes(r.lessonV2Id)
      ? [...p.completedLessons, r.lessonV2Id]
      : p.completedLessons;
  const learnedChunks = r.chunkIds?.length
    ? [...new Set([...p.learnedChunks, ...r.chunkIds])]
    : p.learnedChunks;
  const dailyGoalReached = dailyBefore < goal && dailyXp >= goal;

  let next: UserProfile = {
    ...p,
    xp: p.xp + xp,
    weeklyXp: p.weeklyXp + xp,
    dailyXp,
    dailyDate: today,
    goalDays: dailyGoalReached ? p.goalDays + 1 : p.goalDays,
    streak,
    streakFreezes,
    lastActiveDate: today,
    completedLevels,
    completedLessons,
    learnedChunks,
    trainingDay: r.training ? { date: today, count: trainingCountToday(p) + 1 } : p.trainingDay,
    // Treino e revisão recuperam 1 coração: errar não trava o estudo.
    hearts: r.practice || r.review || r.training ? Math.min(maxHearts(p), p.hearts + 1) : p.hearts,
    lessonInProgress: r.review || r.training ? p.lessonInProgress : null,
    history: addHistory(p, {
      at: Date.now(),
      kind: r.review ? 'review' : r.training ? 'training' : r.practice ? 'practice' : 'lesson',
      title: r.title ?? (r.review ? 'Revisão de erros' : r.training ? 'Treino sob demanda' : (findLevel(r.levelId)?.title ?? r.levelId)),
      xp,
      mistakes: r.mistakes,
    }),
  };

  const newBadges = earnedBadges(next, r).filter((b) => !p.badges.includes(b));
  next = { ...next, badges: [...p.badges, ...newBadges] };
  return {
    profile: next,
    reward: { xp, newBadges, streak, streakIncreased, dailyXp, dailyGoal: goal, dailyGoalReached },
  };
}

function earnedBadges(p: UserProfile, r: LessonResult) {
  const out: string[] = [];
  if (p.completedLevels.length >= 1 || p.completedLessons.length >= 1) out.push('first_lesson');
  if (r.mistakes === 0 && !r.practice && !r.review) out.push('perfect');
  if (r.review) out.push('first_review');
  if (p.goalDays >= 1) out.push('goal_1');
  if (p.goalDays >= 7) out.push('goal_7');
  if (p.mastered >= 10) out.push('mastered_10');
  if (p.streak >= 3) out.push('streak_3');
  if (p.streak >= 7) out.push('streak_7');
  if (p.xp >= 100) out.push('xp_100');
  if (p.answers.correct >= 100) out.push('answers_100');
  const done = (ids: { id: string }[]) => ids.length > 0 && ids.every((l) => p.completedLevels.includes(l.id));
  if (tracks[p.ageGroup].some((u) => done(u.levels))) out.push('unit_1');
  const v2 = lessonsFor(p.ageGroup);
  if (v2.length > 0 && v2.every((l) => p.completedLessons.includes(l.id))) out.push('all_levels');
  else if (done(trackLevels(p.ageGroup))) out.push('all_levels');
  return out;
}

/** Conta cada resposta (certa/errada) no perfil. */
export function recordAnswer(p: UserProfile, correct: boolean): UserProfile {
  return {
    ...p,
    answers: {
      correct: p.answers.correct + (correct ? 1 : 0),
      wrong: p.answers.wrong + (correct ? 0 : 1),
    },
  };
}

/** Muda os erros permitidos. Aumentar o limite NÃO enche na hora (fecha o
 * truque de recarregar pelos ajustes): os corações novos chegam pela
 * recarga normal. Diminuir corta o excedente. */
export function setMaxHearts(p: UserProfile, value: number): UserProfile {
  return { ...p, maxHearts: value, hearts: Math.min(value, p.hearts) };
}

export function buyStreakFreeze(p: UserProfile): UserProfile | null {
  if (p.xp < STREAK_FREEZE_COST || p.streakFreezes >= MAX_STREAK_FREEZES) return null;
  return { ...p, xp: p.xp - STREAK_FREEZE_COST, streakFreezes: p.streakFreezes + 1 };
}

export function leagueTier(weeklyXp: number) {
  if (weeklyXp >= 150) return { name: 'Ouro', icon: '🥇', color: 'text-amber-500' };
  if (weeklyXp >= 60) return { name: 'Prata', icon: '🥈', color: 'text-slate-400' };
  return { name: 'Bronze', icon: '🥉', color: 'text-orange-700' };
}
