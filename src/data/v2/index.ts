import type { CefrLevel, LessonV2, Track } from '../../types';
import { lessons as kids } from './kids';
import { lessons as teens } from './teens';
import { lessons as adults } from './adults';
import { lessons as seniors } from './seniors';

// Conteúdo v2 por trilha. A estrutura já aceita níveis futuros (A2/B1):
// quando existirem lições nesses níveis, entram aqui sem mudar o app.
export const lessonsV2: Record<Track, LessonV2[]> = { kids, teens, adults, seniors };

export const allLessonsV2: LessonV2[] = [...kids, ...teens, ...adults, ...seniors];

export function lessonsFor(track: Track, level: CefrLevel = 'A1'): LessonV2[] {
  return lessonsV2[track].filter((l) => l.level === level).sort((a, b) => a.order - b.order);
}

export function findLessonV2(id: string): LessonV2 | undefined {
  return allLessonsV2.find((l) => l.id === id);
}

/** Níveis com conteúdo de verdade hoje (para a tela ser honesta). */
export function levelsWithContent(track: Track): CefrLevel[] {
  const levels = new Set<CefrLevel>(lessonsV2[track].map((l) => l.level));
  return (['A1', 'A2', 'B1'] as CefrLevel[]).filter((l) => levels.has(l));
}

/** Primeira lição ainda não concluída da trilha (a "lição atual"). */
export function currentLesson(track: Track, completed: string[]): LessonV2 | null {
  return lessonsFor(track).find((l) => !completed.includes(l.id)) ?? null;
}

/** Desbloqueio: concluída, a atual, ou liberada pelo nivelamento. */
export function isLessonUnlocked(lesson: LessonV2, completed: string[], unlockedThrough: number): boolean {
  if (completed.includes(lesson.id)) return true;
  if (lesson.order <= unlockedThrough) return true;
  const list = lessonsFor(lesson.track, lesson.level);
  const idx = list.findIndex((l) => l.id === lesson.id);
  return idx === 0 || (idx > 0 && completed.includes(list[idx - 1].id));
}

/** Chunks de uma lista de ids (para o treino sob demanda). */
export function chunksById(ids: string[]) {
  const wanted = new Set(ids);
  return allLessonsV2.flatMap((l) => l.chunks).filter((c) => wanted.has(c.id));
}
