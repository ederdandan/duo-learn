import { useEffect, useMemo, useRef, useState } from 'react';
import { Keyboard, Mic, Snail, Square, Volume2 } from 'lucide-react';
import type { ExerciseV2 as ExerciseV2Type } from '../types';
import { canRecognize, isMuted, listenOnce, speak, SLOW_RATE_FACTOR } from '../lib/speech';
import { normalize, speechMatchesAny, typedMatchesAny } from '../lib/validation';
import { shuffle } from './exercises/shared';

export interface ExerciseV2Props {
  exercise: ExerciseV2Type;
  ttsRate: number;
  locked: boolean;
  /** Informa como verificar + resposta certa (texto e áudio pós-resposta). */
  onReady: (check: (() => boolean) | null, answerText: string, spokenText: string) => void;
}

export function answerTextOf(e: ExerciseV2Type): string {
  switch (e.type) {
    case 'comprehension':
      return e.options[e.answerIndex];
    case 'gap':
      return `${e.sentenceEn.replace('___', e.options[e.answerIndex])} — ${e.pt}`;
    case 'wordbank':
      return e.answerEn;
    case 'listenWrite':
      return e.phraseEn;
    case 'speaking':
      return e.phraseEn;
  }
}

export function spokenTextOf(e: ExerciseV2Type): string {
  switch (e.type) {
    case 'comprehension':
      return '';
    case 'gap':
      return e.sentenceEn.replace('___', e.options[e.answerIndex]);
    case 'wordbank':
      return e.answerEn;
    case 'listenWrite':
      return e.phraseEn;
    case 'speaking':
      return e.phraseEn;
  }
}

const optCls = (selected: boolean, state?: 'right' | 'wrong') =>
  `min-h-14 w-full rounded-2xl border-2 border-b-4 px-4 py-3 text-left text-lg font-bold transition ${
    state === 'right'
      ? 'border-emerald-400 bg-emerald-50 text-emerald-700'
      : state === 'wrong'
        ? 'border-rose-400 bg-rose-50 text-rose-700'
        : selected
          ? 'border-sky-400 bg-sky-50 text-sky-700'
          : 'border-slate-200 bg-white hover:bg-slate-50'
  }`;

export function ExerciseV2View({ exercise, ttsRate, locked, onReady }: ExerciseV2Props) {
  switch (exercise.type) {
    case 'comprehension':
      return <Comprehension exercise={exercise} locked={locked} onReady={onReady} />;
    case 'gap':
      return <Gap exercise={exercise} locked={locked} onReady={onReady} />;
    case 'wordbank':
      return <WordBankV2 exercise={exercise} locked={locked} onReady={onReady} />;
    case 'listenWrite':
      return <ListenWrite exercise={exercise} ttsRate={ttsRate} locked={locked} onReady={onReady} />;
    case 'speaking':
      return <SpeakingV2 exercise={exercise} locked={locked} onReady={onReady} />;
  }
}

type SubProps<E extends ExerciseV2Type> = {
  exercise: E;
  locked: boolean;
  onReady: ExerciseV2Props['onReady'];
};

function Comprehension({ exercise, locked, onReady }: SubProps<Extract<ExerciseV2Type, { type: 'comprehension' }>>) {
  const options = useMemo(
    () => shuffle(exercise.options.map((text, i) => ({ text, correct: i === exercise.answerIndex }))),
    [exercise],
  );
  const [picked, setPicked] = useState<number | null>(null);
  return (
    <div className="space-y-6">
      <p className="text-sm font-extrabold uppercase tracking-wide text-brand-600">Compreensão da historinha</p>
      <h2 className="text-2xl font-extrabold">{exercise.questionPt}</h2>
      <div className="space-y-3" role="radiogroup" aria-label="Opções de resposta">
        {options.map((o, i) => (
          <button
            key={o.text}
            role="radio"
            aria-checked={picked === i}
            aria-label={`Opção: ${o.text}`}
            disabled={locked}
            onClick={() => {
              setPicked(i);
              onReady(() => o.correct, answerTextOf(exercise), spokenTextOf(exercise));
            }}
            className={optCls(picked === i, locked ? (o.correct ? 'right' : picked === i ? 'wrong' : undefined) : undefined)}
          >
            {o.text}
          </button>
        ))}
      </div>
    </div>
  );
}

function Gap({ exercise, locked, onReady }: SubProps<Extract<ExerciseV2Type, { type: 'gap' }>>) {
  const options = useMemo(
    () => shuffle(exercise.options.map((text, i) => ({ text, correct: i === exercise.answerIndex }))),
    [exercise],
  );
  const [picked, setPicked] = useState<number | null>(null);
  const [before, after] = exercise.sentenceEn.split('___');
  return (
    <div className="space-y-6">
      <p className="text-sm font-extrabold uppercase tracking-wide text-brand-600">Complete a frase</p>
      <p className="reading-text rounded-2xl border-2 border-dashed border-slate-300 bg-white p-5 text-2xl font-bold leading-relaxed">
        {before}
        <span className="mx-1 inline-block min-w-20 border-b-4 border-brand-500 px-2 text-center text-brand-700">
          {picked !== null ? options[picked].text : '____'}
        </span>
        {after}
      </p>
      <p className="text-slate-500">{exercise.pt}</p>
      <div className="flex flex-wrap gap-3" role="radiogroup" aria-label="Opções para completar">
        {options.map((o, i) => (
          <button
            key={o.text}
            role="radio"
            aria-checked={picked === i}
            aria-label={`Completar com ${o.text}`}
            disabled={locked}
            onClick={() => {
              setPicked(i);
              onReady(() => o.correct, answerTextOf(exercise), spokenTextOf(exercise));
            }}
            className={`${optCls(picked === i, locked ? (o.correct ? 'right' : picked === i ? 'wrong' : undefined) : undefined)} w-auto min-w-24 text-center`}
          >
            {o.text}
          </button>
        ))}
      </div>
    </div>
  );
}

function WordBankV2({ exercise, locked, onReady }: SubProps<Extract<ExerciseV2Type, { type: 'wordbank' }>>) {
  const pool = useMemo(() => shuffle(exercise.words.map((w, i) => ({ w, i }))), [exercise]);
  const [chosen, setChosen] = useState<number[]>([]);
  useEffect(() => {
    const sentence = chosen.map((i) => exercise.words[i]).join(' ');
    onReady(
      chosen.length
        ? () =>
            normalize(sentence) === normalize(exercise.answerEn) ||
            typedMatchesAny(sentence, [exercise.answerEn, ...exercise.alternatives])
        : null,
      answerTextOf(exercise),
      spokenTextOf(exercise),
    );
  }, [chosen, exercise, onReady]);
  return (
    <div className="space-y-6">
      <p className="text-sm font-extrabold uppercase tracking-wide text-brand-600">Monte a frase</p>
      <h2 className="text-2xl font-extrabold">{exercise.promptPt}</h2>
      <div className="flex min-h-16 flex-wrap items-center gap-2 border-y-2 border-slate-200 py-3" aria-label="Frase montada">
        {chosen.length === 0 && <span className="text-slate-400">Toque nas palavras na ordem certa…</span>}
        {chosen.map((i) => (
          <button
            key={i}
            disabled={locked}
            aria-label={`Tirar a palavra ${exercise.words[i]}`}
            onClick={() => setChosen((c) => c.filter((x) => x !== i))}
            className="animate-pop min-h-11 rounded-xl border-2 border-b-4 border-sky-300 bg-sky-50 px-4 py-2 text-lg font-bold text-sky-700"
          >
            {exercise.words[i]}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap justify-center gap-2">
        {pool.map(({ w, i }) => {
          const used = chosen.includes(i);
          return (
            <button
              key={i}
              disabled={used || locked}
              aria-label={`Usar a palavra ${w}`}
              onClick={() => setChosen((c) => [...c, i])}
              className={`min-h-11 rounded-xl border-2 border-b-4 px-4 py-2 text-lg font-bold transition ${
                used ? 'border-slate-200 bg-slate-200 text-transparent' : 'border-slate-200 bg-white hover:bg-slate-50'
              }`}
            >
              {w}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function ListenWrite({
  exercise,
  ttsRate,
  locked,
  onReady,
}: SubProps<Extract<ExerciseV2Type, { type: 'listenWrite' }>> & { ttsRate: number }) {
  const [text, setText] = useState('');
  const muted = isMuted();
  useEffect(() => {
    onReady(
      text.trim() ? () => typedMatchesAny(text, [exercise.phraseEn, ...exercise.alternatives]) : null,
      answerTextOf(exercise),
      spokenTextOf(exercise),
    );
  }, [text, exercise, onReady]);
  return (
    <div className="space-y-6">
      <p className="text-sm font-extrabold uppercase tracking-wide text-brand-600">Ouça e escreva</p>
      <h2 className="text-2xl font-extrabold">{muted ? 'Som desligado: leia e copie a frase' : 'Toque para ouvir e escreva o que ouviu'}</h2>
      {muted ? (
        <p className="reading-text rounded-2xl border-2 border-slate-200 bg-white p-5 text-2xl font-bold">{exercise.phraseEn}</p>
      ) : (
        <div className="flex gap-3">
          <button
            onClick={() => speak(exercise.phraseEn, ttsRate)}
            aria-label="Ouvir a frase"
            className="min-h-14 min-w-14 rounded-2xl border-b-4 border-sky-700 bg-sky-500 p-5 text-white hover:bg-sky-400"
          >
            <Volume2 className="size-8" />
          </button>
          <button
            onClick={() => speak(exercise.phraseEn, ttsRate * SLOW_RATE_FACTOR)}
            aria-label="Ouvir devagar"
            className="min-h-14 min-w-14 rounded-2xl border-b-4 border-sky-700 bg-sky-500 p-5 text-white hover:bg-sky-400"
          >
            <Snail className="size-8" />
          </button>
        </div>
      )}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={locked}
        rows={2}
        placeholder="Escreva em inglês…"
        aria-label="Sua resposta em inglês"
        autoCapitalize="off"
        spellCheck={false}
        className="w-full rounded-2xl border-2 border-slate-200 bg-white p-4 text-lg outline-none focus:border-sky-400"
      />
    </div>
  );
}

function SpeakingV2({ exercise, locked, onReady }: SubProps<Extract<ExerciseV2Type, { type: 'speaking' }>>) {
  const [typing, setTyping] = useState(!canRecognize());
  const [status, setStatus] = useState<'idle' | 'listening' | 'heard' | 'error'>('idle');
  const [heard, setHeard] = useState<string[]>([]);
  const [text, setText] = useState('');
  const stopRef = useRef<() => void>(() => {});
  const targets = [exercise.phraseEn, ...exercise.alternatives];

  useEffect(() => () => stopRef.current(), []);
  useEffect(() => {
    onReady(
      typing
        ? text.trim()
          ? () => typedMatchesAny(text, targets)
          : null
        : heard.length
          ? () => speechMatchesAny(heard, targets)
          : null,
      answerTextOf(exercise),
      spokenTextOf(exercise),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [typing, text, heard, exercise, onReady]);

  async function record() {
    if (status === 'listening') return stopRef.current();
    setStatus('listening');
    const { promise, stop } = listenOnce();
    stopRef.current = stop;
    try {
      const alts = await promise;
      setHeard(alts);
      setStatus(alts.length ? 'heard' : 'idle');
    } catch (err) {
      setStatus('error');
      if ((err as Error).message === 'not-allowed') setTyping(true);
    }
  }

  return (
    <div className="space-y-6">
      <p className="text-sm font-extrabold uppercase tracking-wide text-brand-600">Fale em voz alta</p>
      <h2 className="text-2xl font-extrabold">Diga em inglês: “{exercise.pt}”</h2>
      <p className="text-sm text-slate-500">
        O microfone precisa de internet para entender a fala. Sem internet ou sem poder falar, digitar vale o mesmo.
        Depois de responder, você ouve a pronúncia certa.
      </p>
      {typing ? (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          disabled={locked}
          placeholder="Digite a frase em inglês…"
          aria-label="Digite a frase em inglês"
          autoCapitalize="off"
          spellCheck={false}
          className="min-h-14 w-full rounded-2xl border-2 border-slate-200 bg-white p-4 text-lg outline-none focus:border-sky-400"
        />
      ) : (
        <div className="flex flex-col items-center gap-3">
          <button
            onClick={record}
            disabled={locked}
            aria-label={status === 'listening' ? 'Parar de ouvir' : 'Falar no microfone'}
            className={`flex size-24 items-center justify-center rounded-full border-b-4 text-white transition ${
              status === 'listening' ? 'animate-pulse border-rose-700 bg-rose-500' : 'border-brand-700 bg-brand-600 hover:bg-brand-500'
            }`}
          >
            {status === 'listening' ? <Square className="size-9" /> : <Mic className="size-10" />}
          </button>
          <p className="min-h-6 text-center text-slate-500" aria-live="polite">
            {status === 'idle' && 'Toque no microfone e fale a frase'}
            {status === 'listening' && 'Ouvindo…'}
            {status === 'heard' && (
              <>
                Entendi: <b className="text-slate-700">“{heard[0]}”</b> · toque para tentar de novo
              </>
            )}
            {status === 'error' && 'Não consegui ouvir (o microfone precisa de internet). Tente de novo ou digite.'}
          </p>
        </div>
      )}
      {canRecognize() && (
        <button
          onClick={() => setTyping((t) => !t)}
          disabled={locked}
          className="mx-auto flex min-h-11 items-center gap-2 px-3 text-sm font-bold uppercase text-slate-400 hover:text-slate-600"
        >
          {typing ? <Mic className="size-4" /> : <Keyboard className="size-4" />}
          {typing ? 'Usar o microfone' : 'Não posso falar agora'}
        </button>
      )}
    </div>
  );
}
