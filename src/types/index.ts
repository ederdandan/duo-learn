// Modelos de dados da plataforma (baseados na SPEC, com alguns campos extras
// para reset semanal, recarga de corações e streak).

export type AgeGroup = 'kids' | 'teens' | 'adults' | 'seniors';
/** Trilha = faixa etária (tema/tom). Nível CEFR é um segundo eixo, independente. */
export type Track = AgeGroup;
export type CefrLevel = 'A1' | 'A2' | 'B1';

export interface UserProfile {
  id: string;
  name: string;
  avatar: string;
  /** Foto do perfil (data URL JPEG pequena). Se existir, aparece no lugar do emoji. */
  photo: string | null;
  ageGroup: AgeGroup;
  xp: number;
  weeklyXp: number;
  /** Semana (ISO, ex.: "2026-W45") a que o weeklyXp pertence. Muda → zera o weeklyXp. */
  weekId: string;
  streak: number;
  /** Último dia (AAAA-MM-DD) em que completou uma lição. */
  lastActiveDate: string | null;
  /** Bloqueios de streak que protegem um dia perdido. */
  streakFreezes: number;
  hearts: number;
  /** Erros permitidos (corações máximos), configurável no perfil. */
  maxHearts: number;
  /** Momento (ms) da última recarga de corações. */
  heartsUpdatedAt: number;
  completedLevels: string[];
  badges: string[];
  createdAt: number;
  /** Lição começada e não terminada: ao voltar, continua de onde parou. */
  lessonInProgress: LessonProgress | null;
  /** Histórico de lições, treinos e reinícios (mais recentes primeiro). */
  history: HistoryEntry[];
  /** Total de respostas certas e erradas de todos os tempos. */
  answers: { correct: number; wrong: number };
  /** lastActiveDate que já gerou um reinício por inatividade (evita repetir). */
  inactivityResetFor: string | null;
  /** Aviso a mostrar na trilha (ex.: etapa reiniciada). */
  notice: string | null;
  /** Meta diária de XP escolhida pela pessoa. */
  dailyGoal: number;
  /** XP ganho no dia `dailyDate`. */
  dailyXp: number;
  dailyDate: string | null;
  /** Quantos dias a meta diária foi batida. */
  goalDays: number;
  /** Exercícios errados aguardando revisão, por id do exercício. */
  reviews: Record<string, ReviewItem>;
  /** Itens que saíram da revisão por terem sido fixados. */
  mastered: number;
  /** Missões do dia (sorteadas uma vez por dia). */
  quests: DailyQuests | null;
  /** Baús abertos desde sempre. */
  chestsOpened: number;
  // ---- v2 ----
  /** Nível declarado/estimado (A1 é o conteúdo da v2.0; A2/B1 vêm depois). */
  level: CefrLevel;
  /** Última alteração do perfil (ms) — merge entre abas/backup usa o mais recente. */
  updatedAt: number;
  /** Lições v2 concluídas (ids de LessonV2). */
  completedLessons: string[];
  /** Chunks já aprendidos (ids), base do treino sob demanda. */
  learnedChunks: string[];
  /** Tutorial curto já visto. */
  tutorialSeen: boolean;
  /** Perfil visitante (criado sem nome; pode completar depois no Perfil). */
  guest: boolean;
  /** Acertos seguidos do dia — persiste entre lições no mesmo dia. */
  comboDay: { date: string; current: number; best: number } | null;
  /** Treinos sob demanda feitos hoje (XP com retorno decrescente). */
  trainingDay: { date: string; count: number } | null;
  /** Nivelamento: até que ordem de lição está liberado (pula o básico sem XP). */
  unlockedThrough: number;
  placementScore: number | null;
  /** Preferências de aparência/leitura deste perfil (v2.1). */
  prefs: Prefs;
}

export type QuestMetric = 'xp' | 'lessons' | 'perfect' | 'combo' | 'speaking' | 'listening' | 'pairs' | 'reviews';

export interface DailyQuests {
  date: string;
  /** Ids das 3 missões sorteadas (ver QUEST_POOL em lib/quests.ts). */
  ids: string[];
  /** Contadores do dia por métrica. */
  progress: Partial<Record<QuestMetric, number>>;
  /** Missões cujo baú já foi aberto, com o prêmio recebido. */
  opened: Record<string, string>;
}

export interface ReviewItem {
  /** Caixa de Leitner (0 = errou agora). */
  box: number;
  /** Quando volta para revisão (ms). */
  due: number;
  /** Quantas vezes já errou. */
  misses: number;
}

export interface LessonProgress {
  levelId: string;
  practice: boolean;
  /** Ids dos exercícios na ordem da fila (erros voltam para o fim). */
  queue: string[];
  idx: number;
  mistakes: number;
  solved: number;
  updatedAt: number;
}

export interface HistoryEntry {
  at: number;
  kind: 'lesson' | 'practice' | 'review' | 'reset' | 'training';
  title: string;
  xp: number;
  mistakes?: number;
}

export type ExerciseType =
  | 'speaking'
  | 'word-bank'
  | 'multiple-choice'
  | 'fill-blank'
  | 'listening'
  | 'match-pairs'
  | 'listen-choose'
  | 'translate';

interface BaseExercise {
  id: string;
  type: ExerciseType;
  prompt: string;
}

export interface SpeakingExercise extends BaseExercise {
  type: 'speaking';
  targetPhrase: string;
  portugueseHint: string;
}

export interface WordBankExercise extends BaseExercise {
  type: 'word-bank';
  sentence: string;
  words: string[];
}

export interface MultipleChoiceExercise extends BaseExercise {
  type: 'multiple-choice';
  /** Palavra/frase falada em inglês ao abrir o exercício (opcional). */
  speak?: string;
  options: Array<{ text: string; icon: string; correct: boolean }>;
}

export interface FillBlankExercise extends BaseExercise {
  type: 'fill-blank';
  sentenceParts: [string, string];
  correctWord: string;
  options: string[];
}

/** Item do backlog da SPEC: ouvir a frase e digitar o que ouviu. */
export interface ListeningExercise extends BaseExercise {
  type: 'listening';
  phrase: string;
}

/** Ligar os pares: palavras em inglês ↔ português. */
export interface MatchPairsExercise extends BaseExercise {
  type: 'match-pairs';
  pairs: Array<[en: string, pt: string]>;
}

/** Ouvir e escolher: a palavra é falada (sem pergunta escrita) e a pessoa toca na opção. */
export interface ListenChooseExercise extends BaseExercise {
  type: 'listen-choose';
  speak: string;
  options: Array<{ text: string; icon: string; correct: boolean }>;
}

/** Traduzir digitando: frase em português → inglês. */
export interface TranslateExercise extends BaseExercise {
  type: 'translate';
  portuguese: string;
  sentence: string;
  /** Outras traduções aceitas. */
  accept?: string[];
}

export type Exercise =
  | SpeakingExercise
  | WordBankExercise
  | MultipleChoiceExercise
  | FillBlankExercise
  | ListeningExercise
  | MatchPairsExercise
  | ListenChooseExercise
  | TranslateExercise;

export interface Level {
  id: string;
  title: string;
  description: string;
  icon: string;
  /** Classes Tailwind de cor do nó na trilha. */
  color: string;
  borderColor: string;
  exercises: Exercise[];
}

export interface Unit {
  id: string;
  title: string;
  description: string;
  levels: Level[];
}

// ---------- Preferências (v2.1: temas, fonte, modos de leitura) ----------

export type ThemePref = 'system' | 'light' | 'dark' | 'book';
export type AccentPref = 'roxo' | 'verde' | 'azul' | 'laranja' | 'rosa';
/** Como a transcrição/textos da lição aparecem depois da escuta sem texto. */
export type ReadingMode = 'listen-read' | 'english' | 'bilingual' | 'hidden-translation';
export type MotionPref = 'system' | 'reduce' | 'full';

/**
 * Preferências POR PERFIL: cada pessoa da família tem seu tema, fonte e
 * modo de leitura no mesmo aparelho. O estado também guarda um espelho em
 * `settings.prefs` (último perfil usado) pra tela de perfis já abrir no
 * tema certo antes de escolher quem vai jogar.
 */
export interface Prefs {
  theme: ThemePref;
  accent: AccentPref;
  /** Degrau do tamanho da fonte (0..4, ver FONT_STEPS em lib/prefs). */
  fontStep: number;
  readingMode: ReadingMode;
  /** Multiplicador da velocidade da voz sobre a base da trilha. */
  voiceRate: number;
  /** Voz em inglês escolhida (voiceURI/id); null = automática, melhor do aparelho. */
  voiceURI: string | null;
  motion: MotionPref;
  highContrast: boolean;
  /** Tocar a historinha sozinha ao entrar na etapa de escuta. */
  autoplayDialogue: boolean;
  /** Efeitos sonoros de acerto/erro (separado do mudo da voz). */
  soundEffects: boolean;
}

export interface AppState {
  version: 2;
  profiles: UserProfile[];
  activeProfileId: string | null;
  settings: {
    muted: boolean;
    /** Espelho das preferências do último perfil ativo (tela de perfis). */
    prefs: Prefs;
    prefsUpdatedAt: number;
    /** Lembrete diário push (v2.4): por APARELHO, como nos outros apps da
     * Central de Avisos — a inscrição push é do celular, não do perfil. */
    notificacoes: import('../lib/notificacoes').NotifPrefs;
  };
}

// ---------- Conteúdo v2 (micro-histórias) ----------

export interface ChunkV2 {
  id: string;
  text: string;
  pt: string;
  /** Ids de lições futuras onde o chunk reaparece. */
  reappearsIn: string[];
}

export interface DialogueLineV2 {
  speaker: 'a' | 'b';
  name: string;
  en: string;
  pt: string;
}

export type ExerciseV2 =
  | { type: 'comprehension'; questionPt: string; options: string[]; answerIndex: number }
  | { type: 'gap'; sentenceEn: string; options: string[]; answerIndex: number; pt: string }
  | { type: 'wordbank'; promptPt: string; words: string[]; answerEn: string; alternatives: string[] }
  | { type: 'listenWrite'; phraseEn: string; alternatives: string[] }
  | { type: 'speaking'; phraseEn: string; pt: string; alternatives: string[] };

export interface ProductionCheckV2 {
  id: string;
  labelPt: string;
  anyOf: string[];
}

export interface LessonV2 {
  id: string;
  title: string;
  track: Track;
  level: 'A1';
  stage: number;
  order: number;
  theme: string;
  chunks: ChunkV2[];
  dialogue: DialogueLineV2[];
  tip: { title: string; body: string };
  exercises: ExerciseV2[];
  production: { promptPt: string; checklist: ProductionCheckV2[]; exampleEn: string };
}
