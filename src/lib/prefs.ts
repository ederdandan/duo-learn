import type { AccentPref, AgeGroup, MotionPref, Prefs, ReadingMode, ThemePref } from '../types';

// Preferências de aparência e leitura (v2.1): temas, cor de destaque,
// tamanho da fonte, modo de leitura, velocidade da voz e acessibilidade.
// Funções puras aqui; quem aplica no documento é o App.

export const DEFAULT_PREFS: Prefs = {
  theme: 'system',
  accent: 'roxo',
  fontStep: 1,
  readingMode: 'bilingual',
  voiceRate: 1,
  voiceURI: null,
  motion: 'system',
  highContrast: false,
  autoplayDialogue: false,
  soundEffects: true,
};

export const THEME_OPTIONS: Array<{ id: ThemePref; label: string; hint: string }> = [
  { id: 'system', label: 'Seguir o aparelho', hint: 'Claro ou escuro conforme o celular' },
  { id: 'light', label: 'Claro', hint: 'Fundo claro, sempre' },
  { id: 'dark', label: 'Escuro', hint: 'Fundo escuro, bom à noite' },
  { id: 'book', label: 'Livro', hint: 'Papel sépia e letra de livro, pra ler com calma' },
];

export const ACCENT_OPTIONS: Array<{ id: AccentPref; label: string; swatch: string }> = [
  { id: 'roxo', label: 'Roxo', swatch: '#7c3aed' },
  { id: 'verde', label: 'Verde', swatch: '#15803d' },
  { id: 'azul', label: 'Azul', swatch: '#0369a1' },
  { id: 'laranja', label: 'Laranja', swatch: '#c2410c' },
  { id: 'rosa', label: 'Rosa', swatch: '#be185d' },
];

export const READING_OPTIONS: Array<{ id: ReadingMode; label: string; hint: string }> = [
  {
    id: 'listen-read',
    label: 'Ouvir e ler junto',
    hint: 'A fala que está tocando fica destacada na transcrição',
  },
  { id: 'bilingual', label: 'Inglês + tradução', hint: 'Cada fala com a tradução embaixo' },
  { id: 'english', label: 'Só inglês', hint: 'Sem tradução: treino de imersão' },
  {
    id: 'hidden-translation',
    label: 'Tradução escondida',
    hint: 'Tente entender primeiro; toque numa fala para revelar',
  },
];

export const MOTION_OPTIONS: Array<{ id: MotionPref; label: string; hint: string }> = [
  { id: 'system', label: 'Seguir o aparelho', hint: 'Respeita o ajuste de animações do celular' },
  { id: 'reduce', label: 'Reduzir animações', hint: 'Quase nada se mexe na tela' },
  { id: 'full', label: 'Animações ligadas', hint: 'Sempre com movimento' },
];

/** Degraus da fonte: multiplicador sobre a base da trilha (60+ parte de 20px). */
export const FONT_STEPS = [
  { label: 'Pequena', scale: 0.875 },
  { label: 'Normal', scale: 1 },
  { label: 'Grande', scale: 1.125 },
  { label: 'Muito grande', scale: 1.25 },
  { label: 'Enorme', scale: 1.375 },
] as const;

/** Fonte base por trilha: 60+ maior (tudo em rem acompanha). */
export const BASE_FONT_PX: Record<AgeGroup, number> = { kids: 17, teens: 16, adults: 16, seniors: 20 };

export function fontPx(ageGroup: AgeGroup | null, fontStep: number): number {
  const base = ageGroup ? BASE_FONT_PX[ageGroup] : 16;
  const step = FONT_STEPS[clampStep(fontStep)];
  return Math.round(base * step.scale * 10) / 10;
}

export function clampStep(step: unknown): number {
  const n = typeof step === 'number' && Number.isFinite(step) ? Math.round(step) : DEFAULT_PREFS.fontStep;
  return Math.min(FONT_STEPS.length - 1, Math.max(0, n));
}

export const VOICE_RATE_OPTIONS = [
  { value: 0.75, label: 'Bem devagar' },
  { value: 0.9, label: 'Devagar' },
  { value: 1, label: 'Normal da trilha' },
  { value: 1.1, label: 'Um pouco rápida' },
  { value: 1.25, label: 'Rápida' },
] as const;

export function voiceRateLabel(value: number): string {
  return VOICE_RATE_OPTIONS.find((o) => o.value === value)?.label ?? 'Normal da trilha';
}

/** Tema efetivo: 'system' segue o aparelho; claro/escuro/livro mandam. */
export function resolveTheme(pref: ThemePref, systemDark: boolean): 'light' | 'dark' | 'book' {
  return pref === 'system' ? (systemDark ? 'dark' : 'light') : pref;
}

/** Animações reduzidas? 'system' respeita o prefers-reduced-motion. */
export function resolveReduceMotion(pref: MotionPref, systemReduce: boolean): boolean {
  return pref === 'system' ? systemReduce : pref === 'reduce';
}

const oneOf = <T extends string>(value: unknown, allowed: readonly T[], fallback: T): T =>
  typeof value === 'string' && (allowed as readonly string[]).includes(value) ? (value as T) : fallback;

/** Valida/completa preferências vindas do disco/backup (migração v2.0 → v2.1). */
export function normalizePrefs(raw: unknown): Prefs {
  const p = (raw && typeof raw === 'object' ? raw : {}) as Partial<Prefs>;
  const voice = VOICE_RATE_OPTIONS.some((o) => o.value === p.voiceRate) ? p.voiceRate! : DEFAULT_PREFS.voiceRate;
  return {
    theme: oneOf(p.theme, ['system', 'light', 'dark', 'book'] as const, DEFAULT_PREFS.theme),
    accent: oneOf(p.accent, ['roxo', 'verde', 'azul', 'laranja', 'rosa'] as const, DEFAULT_PREFS.accent),
    fontStep: clampStep(p.fontStep),
    readingMode: oneOf(
      p.readingMode,
      ['listen-read', 'english', 'bilingual', 'hidden-translation'] as const,
      DEFAULT_PREFS.readingMode,
    ),
    voiceRate: voice,
    voiceURI:
      typeof p.voiceURI === 'string' && p.voiceURI.trim() && p.voiceURI.length <= 300 ? p.voiceURI : null,
    motion: oneOf(p.motion, ['system', 'reduce', 'full'] as const, DEFAULT_PREFS.motion),
    highContrast: p.highContrast === true,
    autoplayDialogue: p.autoplayDialogue === true,
    soundEffects: p.soundEffects !== false,
  };
}
