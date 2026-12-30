// Web Speech API: síntese (TTS) e reconhecimento de voz, sem serviços externos.
// Mudo global: quando ligado, nenhum TTS/efeito toca (a tela libera a
// transcrição para a lição não travar). A única exceção é o botão de exemplo
// nos Ajustes de Voz — tocar nele é um pedido explícito de ouvir aquela voz.
//
// Qualidade da voz (v2.3, feedback do Eder: "muito robótico, não dá pra
// entender"): o aparelho costuma ter várias vozes em inglês e a primeira da
// lista nem sempre é a melhor. Aqui a gente espera a lista carregar
// (voiceschanged), ranqueia por qualidade conhecida e deixa a pessoa
// escolher nos Ajustes ouvindo um exemplo de cada uma.

export interface VoiceLike {
  name: string;
  lang: string;
  voiceURI?: string;
  localService?: boolean;
  default?: boolean;
}

const normLang = (lang: string) => lang.toLowerCase().replace(/_/g, '-');

export const isEnglishVoice = (v: VoiceLike) => normLang(v.lang).startsWith('en');

/** Identidade estável pra salvar a escolha (voiceURI nem sempre existe). */
export const voiceId = (v: VoiceLike) => v.voiceURI || `${v.name}|${normLang(v.lang)}`;

// Vozes conhecidas boas (naturais/neurais ou bem gravadas) e ruins
// (compactas/de brincadeira, que soam robóticas ou incompreensíveis).
const KNOWN_GOOD: Array<[RegExp, number]> = [
  [/google us english/i, 55],
  [/google uk english/i, 45],
  [/microsoft (aria|jenny|guy|ana|emma|brian|christopher|eric|michelle|roger|steffan)/i, 50],
  [/\b(samantha|karen|daniel|moira|tessa|serena|fiona|veena|aaron|nicky|allison|ava|susan|tom|joelle|evan|nathan)\b/i, 45],
  [/microsoft (zira|david|mark|hazel|george|catherine|james|heera|ravi|sean|richard|linda)/i, 15],
  [/google/i, 25],
  [/microsoft/i, 12],
];
const KNOWN_BAD = /compact|robot|espeak|festival|eloquence|novelty|albert|bad news|bahh|bells|boing|bubbles|cellos|deranged|good news|hysterical|junior|kathy|organ|princess|ralph|trinoids|whisper|zarvox|fred|bruce|agnes|vicki|victoria/i;

/**
 * Nota de qualidade de uma voz em inglês (maior = mais clara/natural).
 * Qualidade manda mais que sotaque: uma voz natural britânica vence uma
 * compacta americana; com qualidade igual, en-US vence os outros ingleses.
 */
export function scoreVoice(v: VoiceLike): number {
  if (!isEnglishVoice(v)) return -Infinity;
  const lang = normLang(v.lang);
  let score =
    lang === 'en-us' ? 30 : lang === 'en-gb' ? 18 : /^en-(au|ca|ie|nz|in|za|sg|ph)$/.test(lang) ? 12 : 6;
  const name = v.name;
  if (/natural|neural/i.test(name)) score += 60;
  if (/premium/i.test(name)) score += 55;
  if (/enhanced|wavenet|studio/i.test(name)) score += 50;
  if (/\bonline\b/i.test(name)) score += 10;
  for (const [re, pts] of KNOWN_GOOD) {
    if (re.test(name)) {
      score += pts;
      break;
    }
  }
  if (KNOWN_BAD.test(name)) score -= 90;
  if (v.default) score += 3;
  return score;
}

/** Vozes em inglês ordenadas da melhor pra pior (estável em empate). */
export function rankVoices<T extends VoiceLike>(voices: readonly T[]): T[] {
  return voices
    .filter(isEnglishVoice)
    .map((v, i) => ({ v, i, s: scoreVoice(v) }))
    .sort((a, b) => b.s - a.s || a.v.name.localeCompare(b.v.name) || a.i - b.i)
    .map((x) => x.v);
}

export type VoiceTier = 'boa' | 'basica' | 'ruim';
export function voiceTier(v: VoiceLike): VoiceTier {
  const s = scoreVoice(v);
  return s >= 60 ? 'boa' : s >= 20 ? 'basica' : 'ruim';
}

const LANG_LABEL: Record<string, string> = {
  'en-us': 'inglês dos EUA',
  'en-gb': 'inglês britânico',
  'en-au': 'inglês australiano',
  'en-ca': 'inglês canadense',
  'en-ie': 'inglês irlandês',
  'en-in': 'inglês indiano',
  'en-nz': 'inglês neozelandês',
  'en-za': 'inglês sul-africano',
};
export const voiceLangLabel = (v: VoiceLike) => LANG_LABEL[normLang(v.lang)] ?? 'inglês';

/** Nome amigável, sem jargão: "Microsoft Aria Online (Natural) - English (United States)" → "Aria (natural)". */
export function friendlyVoiceName(v: VoiceLike): string {
  const raw = v.name.trim();
  if (/google us english/i.test(raw)) return 'Google — inglês dos EUA';
  if (/google uk english female/i.test(raw)) return 'Google — inglês britânico (feminina)';
  if (/google uk english male/i.test(raw)) return 'Google — inglês britânico (masculina)';
  const natural = /natural|neural|premium|enhanced/i.test(raw);
  let name = raw
    .replace(/^(microsoft|google|apple|samsung)\s+/i, '')
    .replace(/\s*[-–—]\s*english.*$/i, '')
    .replace(/\s*\((natural|neural|premium|enhanced|online|compact)\)\s*/gi, ' ')
    .replace(/\bonline\b/gi, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim();
  if (!name) name = raw;
  return natural && !/natural/i.test(name) ? `${name} (natural)` : name;
}

/**
 * Escolhe a voz: a salva pela pessoa se ela existir neste aparelho;
 * senão (automática ou voz que sumiu) a melhor do ranking.
 */
export function pickVoice<T extends VoiceLike>(voices: readonly T[], savedId: string | null): T | null {
  const ranked = rankVoices(voices);
  if (!ranked.length) return null;
  if (savedId) {
    const saved = ranked.find((v) => voiceId(v) === savedId || v.name === savedId);
    if (saved) return saved;
  }
  return ranked[0];
}

const FEMALE_NAMES = /\b(aria|jenny|ana|emma|michelle|samantha|karen|moira|tessa|serena|fiona|veena|nicky|allison|ava|susan|joelle|zira|hazel|catherine|heera|linda|female|woman)\b/i;
const MALE_NAMES = /\b(guy|brian|christopher|eric|roger|steffan|daniel|aaron|tom|evan|nathan|david|mark|george|james|ravi|sean|richard|male|man)\b/i;
export function voiceGender(v: VoiceLike): 'f' | 'm' | null {
  if (FEMALE_NAMES.test(v.name)) return 'f';
  if (MALE_NAMES.test(v.name)) return 'm';
  return null;
}

/**
 * Par de vozes do diálogo: falante A usa a voz escolhida/automática; o B usa
 * outra voz boa (de preferência do outro gênero) quando o aparelho tem.
 * Sem segunda voz decente, B é a mesma voz — o pitch sutil diferencia.
 */
export function pickDialogueVoices<T extends VoiceLike>(
  voices: readonly T[],
  savedId: string | null,
): { a: T | null; b: T | null } {
  const ranked = rankVoices(voices);
  const a = pickVoice(voices, savedId);
  if (!a) return { a: null, b: null };
  const others = ranked.filter((v) => voiceId(v) !== voiceId(a) && voiceTier(v) !== 'ruim');
  if (!others.length) return { a, b: a };
  const ga = voiceGender(a);
  const opposite = ga ? others.find((v) => voiceGender(v) && voiceGender(v) !== ga) : undefined;
  return { a, b: opposite ?? others[0] };
}

/** Pitch do diálogo: diferença sutil, sem distorcer a voz (antes era 1.15/0.85). */
export const dialoguePitch = (speaker: 'a' | 'b') => (speaker === 'a' ? 1.03 : 0.97);

/** "Ouvir devagar": 0.7× da base (antes 0.6×, robô em câmera lenta). */
export const SLOW_RATE_FACTOR = 0.7;

/** Taxa final com piso/teto de inteligibilidade, mesmo combinando ajustes. */
export const clampRate = (rate: number) => Math.min(1.3, Math.max(0.55, rate));

/** Texto pronto pra falar: pontuação garantida e abreviações abertas. */
export function prepareSpokenText(text: string): string {
  let t = text
    .replace(/\s+/g, ' ')
    .replace(/\s*[—–]\s*/g, ', ')
    .replace(/\bMr\./g, 'Mister')
    .replace(/\bMrs\./g, 'Missus')
    .replace(/\bDr\./g, 'Doctor')
    .trim();
  if (t && !/[.!?…]["')\]]?$/.test(t)) t += '.';
  return t;
}

/**
 * Frase longa vira trechos naturais (pausa de respiro entre eles) — ajuda a
 * entender e evita o corte de fala longa de alguns navegadores.
 */
export function splitSpokenChunks(text: string): string[] {
  const t = prepareSpokenText(text);
  if (!t) return [];
  const sentences = t.match(/[^.!?…]+[.!?…]+["')\]]?/g)?.map((s) => s.trim()) ?? [t];
  const chunks: string[] = [];
  for (const s of sentences) {
    if (s.split(' ').length <= 14) {
      chunks.push(s);
      continue;
    }
    // Frase longa: quebra nas vírgulas, juntando pedaços curtos.
    let cur = '';
    for (const part of s.split(/(?<=,)\s+/)) {
      if (cur && (cur + ' ' + part).split(' ').length > 12) {
        chunks.push(cur);
        cur = part;
      } else {
        cur = cur ? `${cur} ${part}` : part;
      }
    }
    if (cur) chunks.push(cur);
  }
  return chunks;
}

// ---------------------------------------------------------------------------
// Estado em tempo de execução
// ---------------------------------------------------------------------------

let muted = false;
export const isMuted = () => muted;

// Velocidade da voz escolhida nos Ajustes (multiplica a base da trilha).
let voiceRateMultiplier = 1;
export function setVoiceRateMultiplier(v: number) {
  voiceRateMultiplier = v > 0 ? v : 1;
}
export const getVoiceRateMultiplier = () => voiceRateMultiplier;
export function setMuted(v: boolean) {
  muted = v;
  if (v) stopSpeaking();
}

// Voz escolhida pela pessoa (null = automática, melhor do aparelho).
let preferredVoiceId: string | null = null;
export function setPreferredVoice(id: string | null) {
  preferredVoiceId = id && id.trim() ? id : null;
}
export const getPreferredVoiceId = () => preferredVoiceId;

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

let voiceList: SpeechSynthesisVoice[] = [];
let watchStarted = false;
const listeners = new Set<() => void>();

function refreshVoices() {
  if (!canSpeak()) return;
  const list = window.speechSynthesis.getVoices();
  if (!list.length) return;
  const sig = (vs: SpeechSynthesisVoice[]) => vs.map((v) => voiceId(v)).join('¦');
  if (sig(list) === sig(voiceList)) return; // sem mudança, sem re-render
  voiceList = list;
  listeners.forEach((fn) => fn());
}

/**
 * Começa a vigiar a lista de vozes cedo (a lista costuma chegar depois, via
 * voiceschanged). Sem isso, a primeira escolha pode fixar uma voz ruim que
 * apareceu antes das boas.
 */
export function initSpeechVoices() {
  if (!canSpeak() || watchStarted) return;
  watchStarted = true;
  refreshVoices();
  window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
  // Alguns navegadores só populam a lista depois de um tempo/chamada repetida.
  setTimeout(refreshVoices, 250);
  setTimeout(refreshVoices, 1000);
}

export function subscribeVoices(fn: () => void): () => void {
  initSpeechVoices();
  listeners.add(fn);
  return () => listeners.delete(fn);
}

/** Vozes em inglês do aparelho, da melhor pra pior. */
export function getEnglishVoices(): SpeechSynthesisVoice[] {
  initSpeechVoices();
  if (!voiceList.length && canSpeak()) refreshVoices();
  return rankVoices(voiceList);
}

export function getChosenVoice(): SpeechSynthesisVoice | null {
  return pickVoice(getEnglishVoices(), preferredVoiceId);
}

export interface VoiceStatus {
  voices: SpeechSynthesisVoice[];
  chosen: SpeechSynthesisVoice | null;
  /** A voz salva não existe neste aparelho (caiu pra automática). */
  savedMissing: boolean;
  /** Nenhuma voz boa: só básica/robótica, ou nenhuma em inglês. */
  lowQualityOnly: boolean;
}
export function voiceStatus(): VoiceStatus {
  const voices = getEnglishVoices();
  const chosen = pickVoice(voices, preferredVoiceId);
  return {
    voices,
    chosen,
    savedMissing: !!preferredVoiceId && !!voices.length && !voices.some((v) => voiceId(v) === preferredVoiceId),
    lowQualityOnly: !voices.length || voiceTier(voices[0]) !== 'boa',
  };
}

let dialogueToken = 0;
let pendingTimer: ReturnType<typeof setTimeout> | null = null;
export function stopSpeaking() {
  dialogueToken++;
  if (pendingTimer) {
    clearTimeout(pendingTimer);
    pendingTimer = null;
  }
  if (canSpeak()) window.speechSynthesis.cancel();
}

interface UtteranceOpts {
  voice: SpeechSynthesisVoice | null;
  rate: number;
  pitch: number;
  onEnd: () => void;
}

function speakChunks(chunks: string[], opts: UtteranceOpts, token: number, pauseMs: number) {
  if (!chunks.length || token !== dialogueToken) {
    opts.onEnd();
    return;
  }
  const [head, ...rest] = chunks;
  const u = new SpeechSynthesisUtterance(head);
  u.lang = opts.voice ? normLang(opts.voice.lang) : 'en-US';
  u.rate = clampRate(opts.rate);
  u.pitch = Math.min(1.1, Math.max(0.9, opts.pitch));
  u.volume = 1;
  if (opts.voice) u.voice = opts.voice;
  let advanced = false;
  const advance = () => {
    if (advanced || token !== dialogueToken) return;
    advanced = true;
    if (rest.length) pendingTimer = setTimeout(() => speakChunks(rest, opts, token, pauseMs), pauseMs);
    else opts.onEnd();
  };
  u.onend = advance;
  u.onerror = advance;
  // Rede de segurança: há navegador que não dispara onend e travaria a lição.
  const guardMs = Math.min(20000, Math.max(3000, 2000 + (head.length * 170) / clampRate(opts.rate)));
  pendingTimer = setTimeout(advance, guardMs);
  window.speechSynthesis.speak(u);
}

/**
 * Espera a lista de vozes por um instante se ela ainda não chegou, pra não
 * falar com a voz padrão (que pode nem ser em inglês). Se não vier, fala
 * mesmo assim — lição não trava por causa de voz.
 */
function withVoices(token: number, run: () => void) {
  initSpeechVoices();
  if (voiceList.length || !canSpeak()) {
    run();
    return;
  }
  let done = false;
  const finish = () => {
    if (done || token !== dialogueToken) return;
    done = true;
    window.speechSynthesis.removeEventListener?.('voiceschanged', onChange);
    run();
  };
  const onChange = () => {
    refreshVoices();
    if (voiceList.length) finish();
  };
  window.speechSynthesis.addEventListener?.('voiceschanged', onChange);
  pendingTimer = setTimeout(finish, 400);
}

export function speak(
  text: string,
  rate = 1,
  pitch = 1,
  opts: { voice?: SpeechSynthesisVoice | null; bypassMute?: boolean } = {},
) {
  if ((muted && !opts.bypassMute) || !canSpeak() || !text.trim()) return false;
  stopSpeaking();
  const token = dialogueToken;
  withVoices(token, () => {
    speakChunks(
      splitSpokenChunks(text),
      {
        voice: opts.voice !== undefined ? opts.voice : getChosenVoice(),
        rate: rate * voiceRateMultiplier,
        pitch,
        onEnd: () => {},
      },
      token,
      110,
    );
  });
  return true;
}

/** Exemplo dos Ajustes: toca mesmo com o som desligado (pedido explícito). */
export function speakSample(voice: SpeechSynthesisVoice | null) {
  return speak("Hi! Let's learn English together.", 0.95, 1, { voice, bypassMute: true });
}

/** Uma fala do diálogo avulsa (toque na transcrição), com a voz do falante. */
export function speakDialogueLine(line: { speaker: 'a' | 'b'; en: string }, baseRate: number) {
  if (muted || !canSpeak()) return false;
  stopSpeaking();
  const token = dialogueToken;
  withVoices(token, () => {
    const pair = pickDialogueVoices(getEnglishVoices(), preferredVoiceId);
    speakChunks(
      splitSpokenChunks(line.en),
      {
        voice: line.speaker === 'a' ? pair.a : pair.b,
        rate: baseRate * voiceRateMultiplier,
        pitch: dialoguePitch(line.speaker),
        onEnd: () => {},
      },
      token,
      110,
    );
  });
  return true;
}

/**
 * Toca o diálogo fala a fala: dois falantes com vozes diferentes quando o
 * aparelho tem; senão mesma voz com pitch sutil (±0.03). Pausa natural
 * entre falas. onLine(i) marca a fala atual; onDone(heard) avisa o fim
 * (heard=false se mudo/sem TTS — a tela libera a transcrição sem travar).
 */
export function speakDialogue(
  lines: Array<{ speaker: 'a' | 'b'; en: string }>,
  baseRate: number,
  opts: { slow?: boolean; onLine?: (i: number) => void; onDone?: (heard: boolean) => void } = {},
) {
  if (muted || !canSpeak()) {
    opts.onDone?.(false);
    return;
  }
  stopSpeaking();
  const token = dialogueToken;
  withVoices(token, () => {
    const pair = pickDialogueVoices(getEnglishVoices(), preferredVoiceId);
    let i = 0;
    const next = () => {
      if (token !== dialogueToken) return;
      if (i >= lines.length) {
        opts.onDone?.(true);
        return;
      }
      const line = lines[i];
      opts.onLine?.(i);
      speakChunks(
        splitSpokenChunks(line.en),
        {
          voice: line.speaker === 'a' ? pair.a : pair.b,
          rate: baseRate * voiceRateMultiplier * (opts.slow ? SLOW_RATE_FACTOR : 1),
          pitch: dialoguePitch(line.speaker),
          onEnd: () => {
            i++;
            if (token === dialogueToken) pendingTimer = setTimeout(next, 380);
          },
        },
        token,
        110,
      );
    };
    next();
  });
}

interface RecognitionLike {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start(): void;
  stop(): void;
  onresult: ((e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  onend: (() => void) | null;
}

function recognitionCtor(): (new () => RecognitionLike) | null {
  const w = window as unknown as Record<string, unknown>;
  return (w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null) as (new () => RecognitionLike) | null;
}

export const canRecognize = () => typeof window !== 'undefined' && recognitionCtor() !== null;

/**
 * Escuta o microfone uma vez. Atenção: no Chrome o reconhecimento exige
 * rede — a tela avisa e digitar vale o mesmo.
 */
export function listenOnce(): { promise: Promise<string[]>; stop: () => void } {
  const Ctor = recognitionCtor();
  if (!Ctor) return { promise: Promise.reject(new Error('unsupported')), stop: () => {} };
  const rec = new Ctor();
  rec.lang = 'en-US';
  rec.interimResults = false;
  rec.maxAlternatives = 3;
  const promise = new Promise<string[]>((resolve, reject) => {
    let done = false;
    rec.onresult = (e) => {
      done = true;
      resolve(Array.from(e.results[0] ?? []).map((a) => a.transcript));
    };
    rec.onerror = (e) => {
      done = true;
      reject(new Error(e.error));
    };
    rec.onend = () => {
      if (!done) resolve([]);
    };
  });
  rec.start();
  return { promise, stop: () => rec.stop() };
}
