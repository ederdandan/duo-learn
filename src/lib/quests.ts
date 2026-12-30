import type { DailyQuests, Exercise, QuestMetric, UserProfile } from '../types';
import { todayKey } from './dates';
import { MAX_STREAK_FREEZES, dailyXpToday, maxHearts, reviewQueue, trainingXpFor, trainingCountToday } from './rules';
import { lessonsFor } from '../data/v2';

// Missões diárias: 3 sorteadas por dia; cada uma concluída libera um baú.
// Toda missão sorteada é VIÁVEL naquele dia: revisão só com item vencido,
// combo persiste entre lições no mesmo dia, e lição só conta lição nova.

export interface Quest {
  id: string;
  metric: QuestMetric;
  target: number;
  label: string;
  icon: string;
}

export const QUEST_POOL: Quest[] = [
  { id: 'xp30', metric: 'xp', target: 30, label: 'Ganhe 30 XP', icon: '⚡' },
  { id: 'xp50', metric: 'xp', target: 50, label: 'Ganhe 50 XP', icon: '⚡' },
  { id: 'lessons2', metric: 'lessons', target: 2, label: 'Complete 2 lições novas', icon: '📘' },
  { id: 'lessons3', metric: 'lessons', target: 3, label: 'Complete 3 lições novas', icon: '📚' },
  { id: 'perfect1', metric: 'perfect', target: 1, label: 'Faça 1 lição sem erros', icon: '💎' },
  { id: 'combo5', metric: 'combo', target: 5, label: 'Acerte 5 seguidas', icon: '🔥' },
  { id: 'combo10', metric: 'combo', target: 10, label: 'Acerte 10 seguidas (vale somar lições)', icon: '🔥' },
  { id: 'speak2', metric: 'speaking', target: 2, label: 'Acerte 2 exercícios de fala', icon: '🎤' },
  { id: 'listen3', metric: 'listening', target: 3, label: 'Acerte 3 exercícios de escuta', icon: '👂' },
  { id: 'pairs2', metric: 'pairs', target: 2, label: 'Complete 2 exercícios de pares', icon: '🔗' },
  { id: 'review1', metric: 'reviews', target: 1, label: 'Faça 1 revisão de erros', icon: '🔁' },
];

const byId = new Map(QUEST_POOL.map((q) => [q.id, q]));
export const findQuest = (id: string) => byId.get(id);

export interface QuestContext {
  /** Itens de revisão vencidos agora (não só agendados). */
  dueReviews: number;
  /** Lições v2 novas restantes na trilha. */
  lessonsLeft: number;
  /** XP ainda ganhável hoje (lições novas + treino decrescente restante). */
  xpAvailableToday: number;
  hasSpeaking: boolean;
  hasListening: boolean;
  hasPairs: boolean;
}

export function questContext(p: UserProfile, now = Date.now()): QuestContext {
  const lessons = lessonsFor(p.ageGroup);
  const left = lessons.filter((l) => !p.completedLessons.includes(l.id));
  const trainingLeft = [0, 1, 2, 3, 4, 5].reduce(
    (sum, i) => sum + trainingXpFor(trainingCountToday(p) + i),
    0,
  );
  return {
    dueReviews: reviewQueue(p, now).due.length,
    lessonsLeft: left.length,
    xpAvailableToday: left.length * 25 + trainingLeft + dailyXpToday(p),
    // Toda lição v2 tem fala e escuta; pares vivem no banco de revisão.
    hasSpeaking: left.length > 0 || p.learnedChunks.length > 0,
    hasListening: left.length > 0 || p.learnedChunks.length > 0,
    hasPairs: reviewQueue(p, now).due.length > 0,
  };
}

/** A missão dá para cumprir hoje, jogando bem e sem farm? */
export function questFeasible(q: Quest, ctx: QuestContext): boolean {
  switch (q.metric) {
    case 'reviews':
      return ctx.dueReviews > 0;
    case 'lessons':
      return ctx.lessonsLeft >= q.target;
    case 'perfect':
      return ctx.lessonsLeft >= 1;
    case 'xp':
      return ctx.xpAvailableToday >= q.target;
    case 'speaking':
      return ctx.hasSpeaking;
    case 'listening':
      return ctx.hasListening;
    case 'pairs':
      return ctx.hasPairs;
    case 'combo':
      // Combo persiste entre lições no mesmo dia: 10 seguidas é alcançável
      // somando lição + treino/revisão, sem precisar errar de propósito.
      return ctx.lessonsLeft > 0 || ctx.dueReviews > 0 || ctx.hasSpeaking;
  }
}

function seeded(text: string) {
  let h = 2166136261;
  for (const c of text) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/** Sorteia até 3 missões viáveis, de métricas diferentes. */
export function pickQuests(p: UserProfile, date: string, ctx: QuestContext = questContext(p)): string[] {
  const rand = seeded(`${p.id}|${date}`);
  const pool = QUEST_POOL.filter((q) => questFeasible(q, ctx));
  const chosen: Quest[] = [];
  while (chosen.length < 3 && pool.length) {
    const q = pool.splice(Math.floor(rand() * pool.length), 1)[0];
    if (!chosen.some((c) => c.metric === q.metric)) chosen.push(q);
  }
  return chosen.map((q) => q.id);
}

export function ensureQuests(p: UserProfile, now = new Date()): UserProfile {
  const date = todayKey(now);
  if (p.quests?.date === date) return p;
  const quests: DailyQuests = { date, ids: pickQuests(p, date), progress: {}, opened: {} };
  return { ...p, quests };
}

export function questValue(p: UserProfile, q: Quest) {
  if (q.metric === 'xp') return dailyXpToday(p);
  return p.quests?.progress[q.metric] ?? 0;
}

export const questDone = (p: UserProfile, q: Quest) => questValue(p, q) >= q.target;

export function bumpQuest(p: UserProfile, metric: QuestMetric, amount = 1): UserProfile {
  const base = ensureQuests(p);
  const qs = base.quests!;
  const current = qs.progress[metric] ?? 0;
  const value = metric === 'combo' ? Math.max(current, amount) : current + amount;
  if (value === current) return base;
  return { ...base, quests: { ...qs, progress: { ...qs.progress, [metric]: value } } };
}

/**
 * Atualiza combo (persistente no dia, entre lições) e missões depois de
 * cada resposta. `type` aceita tipos antigos e v2.
 */
export function questsAfterAnswer(
  p: UserProfile,
  type: Exercise['type'] | 'comprehension' | 'gap' | 'wordbank' | 'listenWrite' | 'production',
  correct: boolean,
  now = new Date(),
): UserProfile {
  const date = todayKey(now);
  const prev = p.comboDay?.date === date ? p.comboDay : { date, current: 0, best: 0 };
  const current = correct ? prev.current + 1 : 0;
  let n: UserProfile = { ...p, comboDay: { date, current, best: Math.max(prev.best, current) } };
  if (!correct) return n;
  n = bumpQuest(n, 'combo', current);
  if (type === 'speaking') n = bumpQuest(n, 'speaking');
  if (type === 'listening' || type === 'listen-choose' || type === 'listenWrite') n = bumpQuest(n, 'listening');
  if (type === 'match-pairs') n = bumpQuest(n, 'pairs');
  return n;
}

/** Missões ao terminar: só lição NOVA conta como lição (treino não farma). */
export function questsAfterLesson(
  p: UserProfile,
  r: { mistakes: number; practice: boolean; review: boolean; training?: boolean },
) {
  if (r.review) return bumpQuest(p, 'reviews');
  if (r.practice || r.training) return p;
  let n = bumpQuest(p, 'lessons');
  if (r.mistakes === 0) n = bumpQuest(n, 'perfect');
  return n;
}

export function newlyCompleted(before: UserProfile, after: UserProfile) {
  return todaysQuests(after).filter((q) => questDone(after, q) && !questDone(before, q));
}

export function todaysQuests(p: UserProfile): Quest[] {
  return (p.quests?.ids ?? []).map(findQuest).filter((q): q is Quest => !!q);
}

export function chestsReady(p: UserProfile) {
  return todaysQuests(p).filter((q) => questDone(p, q) && !p.quests?.opened[q.id]);
}

export type ChestReward = { kind: 'xp'; amount: number } | { kind: 'hearts' } | { kind: 'freeze' };

export function rewardLabel(r: ChestReward) {
  if (r.kind === 'xp') return `+${r.amount} XP`;
  if (r.kind === 'hearts') return 'Corações cheios ❤️';
  return '+1 bloqueio de sequência 🧊';
}

export function openChest(
  p: UserProfile,
  questId: string,
  rand = Math.random,
): { profile: UserProfile; reward: ChestReward } | null {
  const q = findQuest(questId);
  if (!q || !p.quests || !questDone(p, q) || p.quests.opened[questId]) return null;

  const options: ChestReward[] = [
    { kind: 'xp', amount: 10 },
    { kind: 'xp', amount: 15 },
    { kind: 'xp', amount: 20 },
  ];
  if (p.hearts < maxHearts(p)) options.push({ kind: 'hearts' });
  if (p.streakFreezes < MAX_STREAK_FREEZES) options.push({ kind: 'freeze' });
  const reward = options[Math.floor(rand() * options.length)];

  let next: UserProfile = { ...p };
  if (reward.kind === 'xp') {
    next = { ...next, xp: next.xp + reward.amount, weeklyXp: next.weeklyXp + reward.amount };
  } else if (reward.kind === 'hearts') {
    next = { ...next, hearts: maxHearts(next), heartsUpdatedAt: Date.now() };
  } else {
    next = { ...next, streakFreezes: next.streakFreezes + 1 };
  }
  next = {
    ...next,
    chestsOpened: next.chestsOpened + 1,
    badges: next.badges.includes('first_chest') ? next.badges : [...next.badges, 'first_chest'],
    quests: { ...p.quests, opened: { ...p.quests.opened, [questId]: rewardLabel(reward) } },
  };
  return { profile: next, reward };
}
