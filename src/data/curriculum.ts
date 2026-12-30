import type { AgeGroup, Level, Unit } from '../types';
import { kids } from './tracks/kids';
import { adults } from './tracks/adults';
import { seniors } from './tracks/seniors';

// Banco de revisão/treino: as 360 perguntas da v1 (3 trilhas × 120).
// Continuam acessíveis na v2 como revisão espaçada e treino — nada é apagado.
// A trilha Adolescentes nasceu na v2 e não tem banco antigo.
export const tracks: Record<AgeGroup, Unit[]> = { kids, teens: [], adults, seniors };

export const trackLevels = (g: AgeGroup): Level[] => tracks[g].flatMap((u) => u.levels);

const everyLevel = Object.values(tracks).flatMap((units) => units.flatMap((u) => u.levels));

export function findLevel(id: string) {
  return everyLevel.find((l) => l.id === id);
}

export function findExercise(id: string) {
  for (const l of everyLevel) {
    const e = l.exercises.find((x) => x.id === id);
    if (e) return e;
  }
  return undefined;
}

/** De qual trilha é um exercício do banco antigo (para revisão não ficar órfã). */
export function exerciseTrack(id: string): AgeGroup | null {
  for (const g of Object.keys(tracks) as AgeGroup[]) {
    if (trackLevels(g).some((l) => l.exercises.some((e) => e.id === id))) return g;
  }
  return null;
}

export function findUnitOfLevel(id: string) {
  return Object.values(tracks)
    .flat()
    .find((u) => u.levels.some((l) => l.id === id));
}

/** Desbloqueio sequencial dentro do banco antigo. */
export function isLevelUnlocked(g: AgeGroup, levelId: string, completed: string[]) {
  const levels = trackLevels(g);
  const idx = levels.findIndex((l) => l.id === levelId);
  return idx === 0 || (idx > 0 && completed.includes(levels[idx - 1].id));
}

/** Etapa atual do banco antigo: a que contém a primeira lição ainda não concluída. */
export function currentUnit(g: AgeGroup, completed: string[]) {
  return tracks[g].find((u) => u.levels.some((l) => !completed.includes(l.id))) ?? null;
}
