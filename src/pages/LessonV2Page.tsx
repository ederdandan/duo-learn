import { useCallback, useEffect, useRef, useState } from 'react';
import { CheckCircle2, Eye, Heart, Mic, Snail, Volume2, VolumeX, X, XCircle } from 'lucide-react';
import type { LessonV2 } from '../types';
import { useStore } from '../store/AppStore';
import {
  AGE_GROUPS,
  BADGES,
  completeLesson,
  loseHeart,
  markForReview,
  recordAnswer,
  type LessonReward,
} from '../lib/rules';
import { sounds } from '../lib/sounds';
import { newlyCompleted, questsAfterAnswer, questsAfterLesson, type Quest } from '../lib/quests';
import { canRecognize, listenOnce, speak, speakDialogue, stopSpeaking } from '../lib/speech';
import { checkProduction, type ChecklistResult } from '../lib/validation';
import { Button } from '../components/Button';
import { ExerciseV2View } from '../components/ExerciseV2';

interface Props {
  lesson: LessonV2;
  practice: boolean;
  onExit: () => void;
}

type Phase = 'intro' | 'listen' | 'exercise' | 'tip' | 'production' | 'done' | 'outOfHearts';

export function LessonV2Page({ lesson, practice, onExit }: Props) {
  const { active, state, updateActive, setMutedSetting } = useStore();
  // Retoma de onde parou se saiu no meio desta lição.
  const [saved] = useState(() => {
    const s = active?.lessonInProgress;
    if (!s || s.levelId !== lesson.id || s.practice !== practice) return null;
    const queue = s.queue.map(Number).filter((i) => i >= 0 && i < lesson.exercises.length);
    return queue.length && s.idx < queue.length ? { queue, idx: s.idx, mistakes: s.mistakes } : null;
  });
  const [phase, setPhase] = useState<Phase>(saved ? 'exercise' : 'intro');
  const [heardDialogue, setHeardDialogue] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);
  const [playingLine, setPlayingLine] = useState<number | null>(null);
  const [queue, setQueue] = useState<number[]>(() => saved?.queue ?? lesson.exercises.map((_, i) => i));
  const [idx, setIdx] = useState(saved?.idx ?? 0);
  const [mistakes, setMistakes] = useState(saved?.mistakes ?? 0);
  const [checker, setChecker] = useState<(() => boolean) | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [spokenText, setSpokenText] = useState('');
  const [feedback, setFeedback] = useState<{ correct: boolean } | null>(null);
  const [reward, setReward] = useState<LessonReward | null>(null);
  const [questsDone, setQuestsDone] = useState<Quest[]>([]);
  const [productionText, setProductionText] = useState('');
  const [productionResult, setProductionResult] = useState<ChecklistResult[] | null>(null);
  const [productionAttempts, setProductionAttempts] = useState(0);
  const [listeningMic, setListeningMic] = useState(false);
  const heartsAtStart = useRef(active?.hearts ?? 0);

  const ttsRate = active ? AGE_GROUPS[active.ageGroup].ttsRate : 1;
  const muted = state.settings.muted;
  const readingMode = active?.prefs.readingMode ?? 'bilingual';
  const [revealedLines, setRevealedLines] = useState<Set<number>>(new Set());
  const [revealedChunks, setRevealedChunks] = useState<Set<string>>(new Set());
  const autoplayDone = useRef(false);

  useEffect(() => () => stopSpeaking(), []);

  const onReady = useCallback((fn: (() => boolean) | null, answer: string, spoken: string) => {
    setChecker(() => fn);
    setAnswerText(answer);
    setSpokenText(spoken);
  }, []);

  if (!active) return null;
  const exercise = lesson.exercises[queue[idx]];
  const totalSteps = 1 + lesson.exercises.length + 1 + 1; // escuta + prática + dica + produção
  const stepNow =
    phase === 'intro' || phase === 'listen'
      ? phase === 'intro'
        ? 0
        : 1
      : phase === 'exercise'
        ? 1 + Math.min(idx, lesson.exercises.length)
        : phase === 'tip'
          ? 1 + lesson.exercises.length
          : totalSteps;

  function playDialogue(slow = false) {
    speakDialogue(lesson.dialogue, ttsRate, {
      slow,
      onLine: setPlayingLine,
      onDone: (heard) => {
        setPlayingLine(null);
        if (heard) setHeardDialogue(true);
        else setShowTranscript(true); // mudo/sem TTS: libera a transcrição, sem travar
      },
    });
  }

  // Historinha automática (opção nos Ajustes): uma vez ao entrar na escuta.
  useEffect(() => {
    if (phase !== 'listen' || autoplayDone.current) return;
    autoplayDone.current = true;
    if (active?.prefs.autoplayDialogue && !muted && !showTranscript) playDialogue(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  function checkExercise() {
    if (!checker || !exercise) return;
    const correct = checker();
    setFeedback({ correct });
    if (correct) sounds.correct();
    else sounds.wrong();
    // Áudio da resposta só agora, depois de responder.
    if (spokenText) speak(spokenText, ttsRate);
    const nextQueue = correct ? queue : [...queue, queue[idx]];
    const nextMistakes = mistakes + (correct ? 0 : 1);
    setQueue(nextQueue);
    setMistakes(nextMistakes);
    updateActive((p) => {
      let n = questsAfterAnswer(recordAnswer(p, correct), exercise.type, correct);
      if (!correct) {
        n = markForReview(n, `${lesson.id}:ex${queue[idx]}`);
        if (!practice) n = loseHeart(n);
      }
      return {
        ...n,
        lessonInProgress: {
          levelId: lesson.id,
          practice,
          queue: nextQueue.map(String),
          idx: idx + 1,
          mistakes: nextMistakes,
          solved: idx + (correct ? 1 : 0),
          updatedAt: Date.now(),
        },
      };
    });
  }

  function nextExercise() {
    setFeedback(null);
    setChecker(null);
    stopSpeaking();
    if (!practice && active!.hearts <= 0 && idx + 1 < queue.length) {
      setPhase('outOfHearts');
      return;
    }
    if (idx + 1 >= queue.length) setPhase('tip');
    else setIdx(idx + 1);
  }

  function checkProductionNow() {
    const result = checkProduction(productionText, lesson.production.checklist);
    setProductionResult(result);
    const allDone = result.every((r) => r.done);
    const attempt = productionAttempts + 1;
    setProductionAttempts(attempt);
    if (allDone) {
      sounds.correct();
      finishLesson(mistakes);
    } else {
      sounds.wrong();
      if (attempt === 1) {
        setMistakes((m) => m + 1);
        updateActive((p) => {
          let n = questsAfterAnswer(recordAnswer(p, false), 'production', false);
          n = markForReview(n, `${lesson.id}:production`);
          if (!practice) n = loseHeart(n);
          return n;
        });
      }
    }
  }

  function finishLesson(finalMistakes: number) {
    const before = active!;
    let base = questsAfterAnswer(recordAnswer(before, true), 'production', true);
    const out = completeLesson(base, {
      levelId: '',
      mistakes: finalMistakes,
      practice,
      review: false,
      lessonV2Id: lesson.id,
      chunkIds: lesson.chunks.map((c) => c.id),
      title: lesson.title,
    });
    const finalProfile = { ...questsAfterLesson(out.profile, { mistakes: finalMistakes, practice, review: false }), lessonInProgress: null };
    updateActive(() => finalProfile);
    setQuestsDone(newlyCompleted(before, finalProfile));
    setReward(out.reward);
    sounds.complete();
    setPhase('done');
  }

  async function dictateProduction() {
    setListeningMic(true);
    try {
      const { promise } = listenOnce();
      const alts = await promise;
      if (alts[0]) setProductionText((t) => (t ? `${t} ${alts[0]}` : alts[0]));
    } catch {
      // microfone sem rede/permissão: digitar continua valendo
    } finally {
      setListeningMic(false);
    }
  }

  const header = (
    <header className="flex items-center gap-4 py-4 landscape:py-1">
      <button
        onClick={() => {
          stopSpeaking();
          onExit();
        }}
        className="flex min-h-11 min-w-11 items-center justify-center text-slate-400 hover:text-slate-600"
        aria-label="Sair da lição"
      >
        <X className="size-7" />
      </button>
      <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="Progresso da lição" aria-valuenow={stepNow} aria-valuemax={totalSteps}>
        <div className="h-full rounded-full bg-emerald-500 transition-all duration-500" style={{ width: `${(stepNow / totalSteps) * 100}%` }} />
      </div>
      <button
        onClick={() => setMutedSetting(!muted)}
        aria-label={muted ? 'Ligar o som' : 'Desligar o som'}
        aria-pressed={muted}
        className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border-2 border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
      >
        {muted ? <VolumeX className="size-5" /> : <Volume2 className="size-5" />}
      </button>
      {practice ? (
        <span className="rounded-lg bg-sky-100 px-2 py-1 text-xs font-extrabold uppercase text-sky-600">Treino</span>
      ) : (
        <span className="flex items-center gap-1 font-extrabold text-rose-500" aria-label={`${active.hearts} corações`}>
          <Heart className="size-6" fill="currentColor" /> {active.hearts}
        </span>
      )}
    </header>
  );

  if (phase === 'done' && reward) {
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4">
        {header}
        <main className="flex flex-1 flex-col items-center justify-center gap-5 py-8 text-center">
          <div className="animate-pop text-8xl">{mistakes === 0 ? '🏆' : '🎉'}</div>
          <h1 className="text-3xl font-extrabold text-amber-500">{practice ? 'Treino concluído!' : 'Lição concluída!'}</h1>
          <p className="font-bold text-slate-600">{lesson.title}</p>
          <div className="grid w-full grid-cols-3 gap-3">
            <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-4">
              <p className="text-[11px] font-extrabold uppercase leading-tight text-amber-600">XP ganho</p>
              <p className="text-3xl font-extrabold text-amber-500">+{reward.xp}</p>
            </div>
            <div className="rounded-2xl border-2 border-rose-300 bg-rose-50 p-4">
              <p className="text-[11px] font-extrabold uppercase leading-tight text-rose-500">Corações</p>
              <p className="text-3xl font-extrabold text-rose-500">❤️ {active.hearts}</p>
            </div>
            <div className="rounded-2xl border-2 border-orange-400 bg-orange-50 p-4">
              <p className="text-[11px] font-extrabold uppercase leading-tight text-orange-600">Sequência</p>
              <p className="text-3xl font-extrabold text-orange-500">🔥 {reward.streak}</p>
            </div>
          </div>
          <div className="book-page w-full rounded-2xl border-2 border-slate-200 bg-white p-4 text-left">
            <p className="mb-2 font-extrabold">Blocos que você aprendeu</p>
            <ul className="space-y-1">
              {lesson.chunks.map((c) => (
                <li key={c.id} className="reading-text font-bold text-brand-700">
                  {c.text}{' '}
                  <ChunkTranslation
                    id={c.id}
                    pt={c.pt}
                    mode={readingMode}
                    revealed={revealedChunks.has(c.id)}
                    onReveal={() => setRevealedChunks((prev) => new Set(prev).add(c.id))}
                    prefix="— "
                  />
                </li>
              ))}
            </ul>
          </div>
          {mistakes === 0 && !practice && <p className="font-bold text-emerald-600">Sem erros! Bônus de perfeição 💎</p>}
          {questsDone.length > 0 && (
            <div className="w-full animate-pop rounded-2xl border-2 border-amber-400 bg-amber-50 p-4">
              <p className="mb-1 font-extrabold text-amber-700">🎁 Missão concluída!</p>
              {questsDone.map((q) => (
                <p key={q.id} className="font-bold">
                  {q.icon} {q.label}
                </p>
              ))}
              <p className="mt-1 text-sm text-amber-700">Abra o baú na trilha para pegar o prêmio.</p>
            </div>
          )}
          {reward.newBadges.length > 0 && (
            <div className="w-full rounded-2xl border-2 border-brand-500 bg-brand-50 p-4">
              <p className="mb-2 font-extrabold text-brand-700">Nova conquista!</p>
              {reward.newBadges.map((b) => (
                <p key={b} className="text-lg font-bold">
                  {BADGES[b]?.icon} {BADGES[b]?.label}
                </p>
              ))}
            </div>
          )}
          <Button onClick={onExit} className="min-h-14 w-full">
            Continuar
          </Button>
        </main>
      </div>
    );
  }

  if (phase === 'outOfHearts') {
    return (
      <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4">
        {header}
        <main className="flex flex-1 flex-col items-center justify-center gap-5 text-center">
          <div className="text-7xl">💔</div>
          <h1 className="text-3xl font-extrabold">Acabaram os corações</h1>
          <p className="max-w-sm text-slate-500">
            Sem problemas! Eles voltam com o tempo (1 a cada 30 min), ou faça uma <b>revisão</b> ou um{' '}
            <b>treino</b> para recuperar um coração agora. Seu progresso nesta lição ficou salvo.
          </p>
          <Button onClick={onExit} className="min-h-14">
            Voltar para a trilha
          </Button>
        </main>
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4">
      {header}
      <main className="flex-1 py-4 landscape:py-1">
        {phase === 'intro' && (
          <div className="space-y-5">
            <p className="text-sm font-extrabold uppercase tracking-wide text-brand-600">
              {lesson.theme} · Etapa {lesson.stage}
            </p>
            <h1 className="text-3xl font-extrabold">{lesson.title}</h1>
            <p className="text-lg text-slate-600">
              Primeiro você <b>ouve a historinha</b> sem texto. Depois pratica, recebe uma dica e produz a sua frase.
            </p>
            <div className="book-page rounded-3xl border-2 border-slate-200 bg-white p-5">
              <p className="mb-3 font-extrabold">Você vai aprender 3 blocos prontos:</p>
              <ul className="space-y-2">
                {lesson.chunks.map((c) => (
                  <li key={c.id}>
                    <span className="reading-text rounded-full border border-brand-500/30 bg-brand-50 px-3 py-1 font-extrabold text-brand-700">{c.text}</span>{' '}
                    <ChunkTranslation
                      id={c.id}
                      pt={c.pt}
                      mode={readingMode}
                      revealed={revealedChunks.has(c.id)}
                      onReveal={() => setRevealedChunks((prev) => new Set(prev).add(c.id))}
                    />
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-sm text-slate-500">
                {practice
                  ? 'Treino: não gasta corações e recupera 1.'
                  : `Você tem ❤️ ${heartsAtStart.current} — errar não trava: a pergunta volta no fim para você acertar.`}
              </p>
            </div>
          </div>
        )}

        {phase === 'listen' && (
          <div className="space-y-5 landscape:space-y-2">
            <p className="text-sm font-extrabold uppercase tracking-wide text-brand-600">Etapa 1 · Ouça a historinha</p>
            <h2 className="text-2xl font-extrabold landscape:text-xl">{lesson.title}</h2>
            {!showTranscript ? (
              <div className="rounded-3xl border-2 border-slate-200 bg-white p-6 text-center landscape:flex landscape:items-center landscape:gap-5 landscape:p-3 landscape:text-left">
                <button
                  onClick={() => playDialogue(false)}
                  aria-label="Ouvir a historinha"
                  className="mx-auto flex size-24 items-center justify-center rounded-full border-b-4 border-brand-700 bg-brand-600 text-white hover:bg-brand-500 landscape:size-16"
                >
                  <Volume2 className="size-11" />
                </button>
                <p className="mt-4 text-slate-500">
                  {muted
                    ? 'O som está desligado. Toque em "Ver o texto" para ler a historinha.'
                    : 'Toque para ouvir. Sem texto por enquanto — só o ouvido!'}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-3 landscape:mt-0 landscape:justify-start">
                  <button
                    onClick={() => playDialogue(true)}
                    className="flex min-h-12 items-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-4 font-extrabold hover:bg-slate-50"
                  >
                    <Snail className="size-5" /> Ouvir devagar
                  </button>
                  <button
                    onClick={() => {
                      stopSpeaking();
                      setShowTranscript(true);
                    }}
                    className="min-h-12 rounded-2xl border-2 border-slate-200 bg-white px-4 font-extrabold hover:bg-slate-50"
                  >
                    {heardDialogue || muted ? 'Ver o texto' : 'Revelar o texto'}
                  </button>
                </div>
                {playingLine !== null && <p className="mt-3 font-bold text-brand-600" aria-live="polite">Ouvindo… fala {playingLine + 1} de {lesson.dialogue.length}</p>}
              </div>
            ) : (
              <div className="book-page space-y-3">
                {lesson.dialogue.map((line, i) => {
                  const showPt =
                    readingMode === 'bilingual' ||
                    readingMode === 'listen-read' ||
                    (readingMode === 'hidden-translation' && revealedLines.has(i));
                  const highlight = readingMode === 'listen-read' && playingLine === i;
                  return (
                    <div
                      key={i}
                      aria-current={highlight ? 'true' : undefined}
                      className={`w-full max-w-[92%] rounded-3xl border-2 p-4 transition ${
                        line.speaker === 'b' ? 'ml-auto border-brand-500/30 bg-brand-50' : 'border-slate-200 bg-white'
                      } ${highlight ? 'border-brand-500 bg-brand-100 ring-4 ring-brand-500/40' : playingLine === i ? 'ring-4 ring-brand-500/30' : ''}`}
                    >
                      <button
                        onClick={() => speak(line.en, ttsRate, line.speaker === 'a' ? 1.15 : 0.85)}
                        aria-label={`Ouvir a fala de ${line.name}: ${line.en}`}
                        className="block w-full text-left"
                      >
                        <span className="mb-1 block text-xs font-extrabold uppercase tracking-wide text-slate-400">{line.name}</span>
                        <span className="reading-text block text-lg font-bold">{line.en}</span>
                      </button>
                      {showPt && <span className="reading-text mt-1 block text-slate-500">{line.pt}</span>}
                      {readingMode === 'hidden-translation' && !revealedLines.has(i) && (
                        <button
                          onClick={() => setRevealedLines((prev) => new Set(prev).add(i))}
                          aria-label={`Revelar a tradução da fala de ${line.name}`}
                          className="mt-2 flex min-h-11 items-center gap-2 rounded-xl border-2 border-dashed border-slate-300 px-3 font-bold text-slate-500 hover:bg-slate-50"
                        >
                          <Eye className="size-5" /> Toque para ver a tradução
                        </button>
                      )}
                    </div>
                  );
                })}
                <div className="flex flex-wrap gap-3 pt-1">
                  <button
                    onClick={() => playDialogue(false)}
                    className="flex min-h-12 items-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-4 font-extrabold hover:bg-slate-50"
                  >
                    <Volume2 className="size-5" /> {readingMode === 'listen-read' ? 'Ouvir acompanhando' : 'Ouvir de novo'}
                  </button>
                  <button
                    onClick={() => playDialogue(true)}
                    className="flex min-h-12 items-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-4 font-extrabold hover:bg-slate-50"
                  >
                    <Snail className="size-5" /> Devagar
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {phase === 'exercise' && exercise && (
          <div key={`${idx}-${queue[idx]}`}>
            <p className="mb-4 text-sm font-bold text-slate-400">
              Etapa 2 · Prática guiada {Math.min(idx + 1, queue.length)}/{queue.length}
              {idx >= lesson.exercises.length ? ' · revisão do erro' : ''}
            </p>
            <ExerciseV2View exercise={exercise} ttsRate={ttsRate} locked={!!feedback} onReady={onReady} />
          </div>
        )}

        {phase === 'tip' && (
          <div className="space-y-5">
            <p className="text-sm font-extrabold uppercase tracking-wide text-amber-600">Etapa 3 · Micro-dica</p>
            <div className="book-page rounded-3xl border-2 border-amber-300 bg-amber-50 p-6">
              <div className="mb-2 text-5xl">💡</div>
              <h2 className="mb-2 text-2xl font-extrabold text-amber-800">{lesson.tip.title}</h2>
              <p className="reading-text text-lg leading-relaxed text-amber-900">{lesson.tip.body}</p>
            </div>
          </div>
        )}

        {phase === 'production' && (
          <div className="space-y-5">
            <p className="text-sm font-extrabold uppercase tracking-wide text-brand-600">Etapa 4 · Sua vez de produzir</p>
            <h2 className="text-2xl font-extrabold">{lesson.production.promptPt}</h2>
            <textarea
              value={productionText}
              onChange={(e) => setProductionText(e.target.value)}
              rows={3}
              placeholder="Escreva em inglês…"
              aria-label="Sua produção em inglês"
              autoCapitalize="off"
              spellCheck={false}
              className="w-full rounded-2xl border-2 border-slate-200 bg-white p-4 text-lg outline-none focus:border-brand-500"
            />
            {canRecognize() && (
              <button
                onClick={dictateProduction}
                disabled={listeningMic}
                className="flex min-h-12 items-center gap-2 rounded-2xl border-2 border-slate-200 bg-white px-4 font-extrabold hover:bg-slate-50 disabled:opacity-50"
              >
                <Mic className="size-5" /> {listeningMic ? 'Ouvindo…' : 'Falar em vez de digitar'}
              </button>
            )}
            <p className="text-sm text-slate-500">O microfone precisa de internet; digitar vale o mesmo.</p>
            {productionResult && (
              <div className="rounded-3xl border-2 border-slate-200 bg-white p-5" aria-live="polite">
                <p className="mb-3 font-extrabold">
                  {productionResult.every((r) => r.done) ? 'Perfeito, você usou tudo!' : 'Quase lá! Faltou:'}
                </p>
                <ul className="space-y-2">
                  {productionResult.map((r) => (
                    <li key={r.id} className="flex items-start gap-2 font-bold">
                      <span aria-hidden>{r.done ? '✅' : '⬜'}</span>
                      <span className={r.done ? 'text-emerald-700' : 'text-slate-600'}>{r.labelPt}</span>
                    </li>
                  ))}
                </ul>
                <p className="reading-text mt-4 rounded-2xl bg-slate-50 p-3 text-slate-600">
                  <b>Exemplo:</b> {lesson.production.exampleEn}
                  <button
                    onClick={() => speak(lesson.production.exampleEn, ttsRate)}
                    aria-label="Ouvir o exemplo"
                    className="ml-2 inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-sky-100 text-sky-600 hover:bg-sky-200"
                  >
                    <Volume2 className="size-5" />
                  </button>
                </p>
              </div>
            )}
          </div>
        )}
      </main>

      <footer
        className={`sticky bottom-0 -mx-4 border-t-2 px-4 py-4 ${
          feedback
            ? feedback.correct
              ? 'animate-slide-up border-emerald-200 bg-emerald-100'
              : 'animate-slide-up border-rose-200 bg-rose-100'
            : 'border-slate-200 bg-slate-50'
        }`}
      >
        {phase === 'intro' && (
          <Button onClick={() => setPhase('listen')} className="min-h-14 w-full">
            Começar ouvindo
          </Button>
        )}
        {phase === 'listen' && (
          <Button
            onClick={() => {
              stopSpeaking();
              setPhase('exercise');
            }}
            disabled={!showTranscript && !heardDialogue && !muted}
            className="min-h-14 w-full"
          >
            {showTranscript || heardDialogue || muted ? 'Vamos praticar' : 'Ouça a historinha primeiro'}
          </Button>
        )}
        {phase === 'exercise' &&
          (feedback ? (
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className={feedback.correct ? 'text-emerald-700' : 'text-rose-700'} aria-live="polite">
                <p className="flex items-center gap-2 text-xl font-extrabold">
                  {feedback.correct ? <CheckCircle2 className="size-7" /> : <XCircle className="size-7" />}
                  {feedback.correct ? 'Muito bem!' : 'Resposta certa:'}
                </p>
                {!feedback.correct && (
                  <p className="mt-1 flex items-center gap-2 font-bold">
                    {answerText}
                    {spokenText && (
                      <button
                        onClick={() => speak(spokenText, ttsRate)}
                        aria-label="Ouvir a resposta certa"
                        className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-xl bg-white/60 hover:bg-white"
                      >
                        <Volume2 className="size-5" />
                      </button>
                    )}
                  </p>
                )}
                {!feedback.correct && <p className="text-sm">Essa volta no final da lição e também na sua revisão.</p>}
              </div>
              <Button variant={feedback.correct ? 'success' : 'danger'} onClick={nextExercise} className="min-h-14 sm:min-w-40">
                Continuar
              </Button>
            </div>
          ) : (
            <Button variant="success" onClick={checkExercise} disabled={!checker} className="min-h-14 w-full sm:ml-auto sm:w-auto sm:min-w-40">
              Verificar
            </Button>
          ))}
        {phase === 'tip' && (
          <Button onClick={() => setPhase('production')} className="min-h-14 w-full">
            Entendi, minha vez
          </Button>
        )}
        {phase === 'production' && (
          <div className="flex flex-col gap-3 sm:flex-row">
            {productionResult && !productionResult.every((r) => r.done) && productionAttempts >= 2 && (
              <Button
                variant="secondary"
                onClick={() => finishLesson(mistakes)}
                className="min-h-14 flex-1"
              >
                Continuar mesmo assim
              </Button>
            )}
            <Button
              variant="success"
              onClick={checkProductionNow}
              disabled={!productionText.trim()}
              className="min-h-14 flex-1"
            >
              {productionResult ? 'Verificar de novo' : 'Verificar'}
            </Button>
          </div>
        )}
      </footer>
    </div>
  );
}


/** Tradução de um chunk conforme o modo de leitura escolhido. */
function ChunkTranslation({
  id,
  pt,
  mode,
  revealed,
  onReveal,
  prefix = '',
}: {
  id: string;
  pt: string;
  mode: string;
  revealed: boolean;
  onReveal: () => void;
  prefix?: string;
}) {
  if (mode === 'english') return null;
  if (mode === 'hidden-translation' && !revealed) {
    return (
      <button
        onClick={onReveal}
        aria-label={`Revelar a tradução de ${id}`}
        className="inline-flex min-h-11 items-center gap-1 rounded-lg px-2 font-bold text-slate-500 underline decoration-dashed hover:bg-slate-50"
      >
        <Eye className="size-4" /> tradução
      </button>
    );
  }
  return (
    <span className="font-normal text-slate-500">
      {prefix}
      {pt}
    </span>
  );
}
