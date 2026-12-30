// Web Speech API: síntese (TTS) e reconhecimento de voz, sem serviços externos.
// Mudo global: quando ligado, nenhum TTS/efeito toca (a tela libera a
// transcrição para a lição não travar).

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

let cachedVoice: SpeechSynthesisVoice | null | undefined;

function englishVoice() {
  if (cachedVoice) return cachedVoice;
  const voices = window.speechSynthesis?.getVoices() ?? [];
  cachedVoice =
    voices.find((v) => v.lang === 'en-US' && /natural|google|samantha/i.test(v.name)) ??
    voices.find((v) => v.lang === 'en-US') ??
    voices.find((v) => v.lang.startsWith('en')) ??
    null;
  return cachedVoice;
}

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

let dialogueToken = 0;
export function stopSpeaking() {
  dialogueToken++;
  if (canSpeak()) window.speechSynthesis.cancel();
}

export function speak(text: string, rate = 1, pitch = 1) {
  if (muted || !canSpeak() || !text.trim()) return false;
  stopSpeaking();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-US';
  u.rate = rate * voiceRateMultiplier;
  u.pitch = pitch;
  const v = englishVoice();
  if (v) u.voice = v;
  window.speechSynthesis.speak(u);
  return true;
}

/**
 * Toca o diálogo fala a fala: falante 'a' mais agudo/rápido, 'b' mais grave.
 * onLine(i) marca a fala atual; onDone(heard) avisa o fim (heard=false se
 * mudo/sem TTS — a tela libera a transcrição sem travar).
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
  const token = ++dialogueToken;
  let i = 0;
  const next = () => {
    if (token !== dialogueToken) return;
    if (i >= lines.length) {
      opts.onDone?.(true);
      return;
    }
    const line = lines[i];
    opts.onLine?.(i);
    const u = new SpeechSynthesisUtterance(line.en);
    u.lang = 'en-US';
    u.rate = baseRate * voiceRateMultiplier * (opts.slow ? 0.65 : 1) * (line.speaker === 'a' ? 1.02 : 0.94);
    u.pitch = line.speaker === 'a' ? 1.15 : 0.85;
    const v = englishVoice();
    if (v) u.voice = v;
    u.onend = () => {
      i++;
      setTimeout(next, 320);
    };
    u.onerror = () => {
      i++;
      setTimeout(next, 320);
    };
    window.speechSynthesis.speak(u);
  };
  next();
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
