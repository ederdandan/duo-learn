import { useCallback, useMemo, useState } from 'react';
import { CheckCircle2, Volume2, X, XCircle } from 'lucide-react';
import type { Exercise, ExerciseV2 as ExerciseV2Type, LessonV2 } from '../types';
import { findExercise } from '../data/curriculum';
import { chunksById, findLessonV2 } from '../data/v2';
import { useStore } from '../store/AppStore';
import {
  AGE_GROUPS,
  REVIEW_SESSION_SIZE,
  completeLesson,
  gradeReview,
  recordAnswer,
  reviewQueue,
  trainingCountToday,
  trainingXpFor,
  type LessonReward,
} from '../lib/rules';
import { generateTraining } from '../lib/generator';
import { sounds } from '../lib/sounds';
import { newlyCompleted, questsAfterAnswer, questsAfterLesson, type Quest } from '../lib/quests';
import { speak, stopSpeaking } from '../lib/speech';
import { checkProduction } from '../lib/validation';
import { Button } from '../components/Button';
import { ExerciseV2View, answerTextOf, spokenTextOf } from '../components/ExerciseV2';
import { correctAnswer, spokenAnswer } from '../components/exercises/shared';
import { MultipleChoice } from '../components/exercises/MultipleChoice';
import { FillBlank } from '../components/exercises/FillBlank';
import { WordBank } from '../components/exercises/WordBank';
import { Speaking } from '../components/exercises/Speaking';
import { Listening } from '../components/exercises/Listening';
import { MatchPairs } from '../components/exercises/MatchPairs';
import { ListenChoose } from '../components/exercises/ListenChoose';
import { Translate } from '../components/exercises/Translate';

type Item =
  | { id: string; kind: 'old'; exercise: Exercise }
  | { id: string; kind: 'v2'; exercise: ExerciseV2Type }
  | { id: string; kind: 'production'; lesson: LessonV2 };

interface Props {
  mode: 'review' | 'training';
  onExit: () => void;
}

function resolveReviewItem(id: string): Item | null {
  const old = findExercise(id);
  if (old) return { id, kind: 'old', exercise: old };
  const m = id.match(/^(.*):(ex(\d+)|production)$/);
  if (m) {
    const lesson = findLessonV2(m[1]);
    if (!lesson) return null;
    if (m[2] === 'production') return { id, kind: 'production', lesson };
    const exercise = lesson.exercises[Number(m[3])];
    if (exercise) return { id, kind: 'v2', exercise };
  }
  return null;
}

/** Revisão espaçada (banco de 360 + itens v2) e treino sob demanda. */
export function SessionPage({ mode, onExit }: Props) {
  const { active, updateActive } = useStore();
  const [seed] = useState(() => `${active?.id}-${Date.now()}`);
  const [queue, setQueue] = useState<Item[]>(() => {
    if (!active) return [];
    if (mode === 'review') {
      return reviewQueue(active)
        .due.slice(0, REVIEW_SESSION_SIZE)
        .map(resolveReviewItem)
        .filter((i): i is Item => !!i);
    }
    return generateTraining(chunksById(active.learnedChunks), seed).map((exercise, i) => ({
      id: `training-${i}`,
      kind: 'v2' as const,
      exercise,
    }));
  });
  const [idx, setIdx] = useState(0);
  const [mistakes, setMistakes] = useState(0);
  const [checker, setChecker] = useState<(() => boolean) | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [spokenText, setSpokenText] = useState('');
  const [feedback, setFeedback] = useState<{ correct: boolean } | null>(null);
  const [reward, setReward] = useState<LessonReward | null>(null);
  const [questsDone, setQuestsDone] = useState<Quest[]>([]);
  const [graded, setGraded] = useState<Set<string>>(() => new Set());
  const [productionText, setProductionText] = useState('');
  const total = useMemo(() => queue.length, []); // eslint-disable-line react-hooks/exhaustive-deps

  const onReadyV2 = useCallback((fn: (() => boolean) | null, answer: string, spoken: string) => {
    setChecker(() => fn);
    setAnswerText(answer);
    setSpokenText(spoken);
  }, []);
  const onReadyOld = useCallback((fn: (() => boolean) | null) => setChecker(() => fn), []);

  if (!active) return null;
  const ttsRate = AGE_GROUPS[active.ageGroup].ttsRate;
  const item = queue[idx];
  const isReview = mode === 'review';
  const trainingXp = trainingXpFor(trainingCountToday(active));

  if (queue.length === 0) {
    return (
      <Screen onExit={onExit}>
        <div className="text-7xl">{isReview ? '🎉' : '🌱'}</div>
        <h1 className="text-3xl font-extrabold">{isReview ? 'Nada para revisar agora' : 'Treino libera depois da 1ª lição'}</h1>
        <p className="max-w-sm text-slate-500">
          {isReview
            ? 'Os itens que você errar aparecem aqui na hora certa (revisão espaçada).'
            : 'O treino sob demanda recombina os blocos que você já aprendeu. Termine a primeira lição e volte aqui.'}
        </p>
        <Button onClick={onExit} className="min-h-14">
          Voltar
        </Button>
      </Screen>
    );
  }

  function check() {
    if (!checker || !item) return;
    const correct = checker();
    setFeedback({ correct });
    if (correct) sounds.correct();
    else sounds.wrong();
    const spoken = item.kind === 'old' ? spokenAnswer(item.exercise) : item.kind === 'v2' ? spokenTextOf(item.exercise) : item.lesson.production.exampleEn;
    if (spoken) speak(spoken, ttsRate); // áudio só depois de responder
    setAnswerText(item.kind === 'old' ? correctAnswer(item.exercise) : item.kind === 'v2' ? answerTextOf(item.exercise) : item.lesson.production.exampleEn);
    setSpokenText(spoken);
    const nextQueue = correct ? queue : [...queue, item];
    const nextMistakes = mistakes + (correct ? 0 : 1);
    setQueue(nextQueue);
    setMistakes(nextMistakes);
    const type = item.kind === 'production' ? 'production' : item.exercise.type;
    const firstTry = isReview && !graded.has(item.id);
    if (firstTry) setGraded((g) => new Set(g).add(item.id));

    if (correct && idx + 1 >= nextQueue.length) {
      const before = active!;
      let base = questsAfterAnswer(recordAnswer(before, true), type as never, true);
      if (firstTry) base = gradeReview(base, item.id, true);
      const out = completeLesson(base, {
        levelId: '',
        mistakes: nextMistakes,
        practice: false,
        review: isReview,
        training: !isReview,
        title: isReview ? 'Revisão de erros' : 'Treino sob demanda',
      });
      const finalProfile = questsAfterLesson(out.profile, {
        mistakes: nextMistakes,
        practice: false,
        review: isReview,
        training: !isReview,
      });
      updateActive(() => finalProfile);
      setQuestsDone(newlyCompleted(before, finalProfile));
      setReward(out.reward);
      return;
    }
    updateActive((p) => {
      let n = questsAfterAnswer(recordAnswer(p, correct), type as never, correct);
      if (firstTry) n = gradeReview(n, item.id, correct);
      return n;
    });
  }

  function next() {
    setFeedback(null);
    setChecker(null);
    setProductionText('');
    stopSpeaking();
    if (reward) {
      sounds.complete();
      return;
    }
    setIdx((i) => i + 1);
  }

  if (reward && !feedback) {
    return (
      <Screen onExit={onExit}>
        <div className="animate-pop text-8xl">{mistakes === 0 ? '🏆' : '🎉'}</div>
        <h1 className="text-3xl font-extrabold text-amber-500">{isReview ? 'Revisão concluída!' : 'Treino concluído!'}</h1>
        <div className="grid w-full grid-cols-2 gap-3">
          <div className="rounded-2xl border-2 border-amber-400 bg-amber-50 p-4">
            <p className="text-xs font-extrabold uppercase text-amber-600">XP ganho</p>
            <p className="text-3xl font-extrabold text-amber-500">+{reward.xp}</p>
          </div>
          <div className="rounded-2xl border-2 border-orange-400 bg-orange-50 p-4">
            <p className="text-xs font-extrabold uppercase text-orange-600">Sequência</p>
            <p className="text-3xl font-extrabold text-orange-500">🔥 {reward.streak}</p>
          </div>
        </div>
        {!isReview && trainingXpFor(trainingCountToday(active)) === 0 && (
          <p className="text-sm text-slate-500">O XP de treino de hoje acabou (retorno decrescente). Amanhã volta — lição nova sempre dá XP cheio.</p>
        )}
        <p className="font-bold text-rose-500">+1 ❤️ recuperado</p>
        {questsDone.length > 0 && (
          <div className="w-full animate-pop rounded-2xl border-2 border-amber-400 bg-amber-50 p-4">
            <p className="mb-1 font-extrabold text-amber-700">🎁 Missão concluída!</p>
            {questsDone.map((q) => (
              <p key={q.id} className="font-bold">
                {q.icon} {q.label}
              </p>
            ))}
          </div>
        )}
        <Button onClick={onExit} className="min-h-14 w-full">
          Continuar
        </Button>
      </Screen>
    );
  }

  const oldProps = { ageGroup: active.ageGroup, ttsRate, locked: !!feedback, onReady: onReadyOld };

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-2xl flex-col px-4">
      <header className="flex items-center gap-4 py-4">
        <button onClick={onExit} aria-label="Sair" className="flex min-h-11 min-w-11 items-center justify-center text-slate-400 hover:text-slate-600">
          <X className="size-7" />
        </button>
        <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="Progresso" aria-valuenow={Math.min(idx, total)} aria-valuemax={total}>
          <div className="h-full rounded-full bg-emerald-500 transition-all duration-500" style={{ width: `${Math.min(100, (idx / Math.max(1, total)) * 100)}%` }} />
        </div>
        <span className="rounded-lg bg-sky-100 px-2 py-1 text-xs font-extrabold uppercase text-sky-600">
          {isReview ? 'Revisão' : `Treino · +${trainingXp} XP`}
        </span>
      </header>

      <main key={`${idx}-${item?.id}`} className="flex-1 py-4">
        {item?.kind === 'v2' && (
          <ExerciseV2View exercise={item.exercise} ttsRate={ttsRate} locked={!!feedback} onReady={onReadyV2} />
        )}
        {item?.kind === 'production' && (
          <div className="space-y-5">
            <p className="text-sm font-extrabold uppercase tracking-wide text-brand-600">Produção guiada · {item.lesson.title}</p>
            <h2 className="text-2xl font-extrabold">{item.lesson.production.promptPt}</h2>
            <textarea
              value={productionText}
              onChange={(e) => {
                const text = e.target.value;
                setProductionText(text);
                const lesson = item.lesson;
                onReadyV2(
                  text.trim()
                    ? () => checkProduction(text, lesson.production.checklist).every((r) => r.done)
                    : null,
                  lesson.production.exampleEn,
                  lesson.production.exampleEn,
                );
              }}
              disabled={!!feedback}
              rows={3}
              placeholder="Escreva em inglês…"
              aria-label="Sua produção em inglês"
              autoCapitalize="off"
              spellCheck={false}
              className="w-full rounded-2xl border-2 border-slate-200 bg-white p-4 text-lg outline-none focus:border-brand-500"
            />
            <ul className="space-y-1 text-slate-500">
              {item.lesson.production.checklist.map((c) => (
                <li key={c.id}>⬜ {c.labelPt}</li>
              ))}
            </ul>
          </div>
        )}
        {item?.kind === 'old' && item.exercise.type === 'multiple-choice' && <MultipleChoice exercise={item.exercise} {...oldProps} />}
        {item?.kind === 'old' && item.exercise.type === 'fill-blank' && <FillBlank exercise={item.exercise} {...oldProps} />}
        {item?.kind === 'old' && item.exercise.type === 'word-bank' && <WordBank exercise={item.exercise} {...oldProps} />}
        {item?.kind === 'old' && item.exercise.type === 'speaking' && <Speaking exercise={item.exercise} {...oldProps} />}
        {item?.kind === 'old' && item.exercise.type === 'listening' && <Listening exercise={item.exercise} {...oldProps} />}
        {item?.kind === 'old' && item.exercise.type === 'match-pairs' && <MatchPairs exercise={item.exercise} {...oldProps} />}
        {item?.kind === 'old' && item.exercise.type === 'listen-choose' && <ListenChoose exercise={item.exercise} {...oldProps} />}
        {item?.kind === 'old' && item.exercise.type === 'translate' && <Translate exercise={item.exercise} {...oldProps} />}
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
        {feedback ? (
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
              {!feedback.correct && <p className="text-sm">Essa volta no final {isReview ? 'da revisão' : 'do treino'}.</p>}
            </div>
            <Button variant={feedback.correct ? 'success' : 'danger'} onClick={next} className="min-h-14 sm:min-w-40">
              Continuar
            </Button>
          </div>
        ) : (
          <Button variant="success" onClick={check} disabled={!checker} className="min-h-14 w-full sm:ml-auto sm:w-auto sm:min-w-40">
            Verificar
          </Button>
        )}
      </footer>
    </div>
  );
}

function Screen({ children }: { children: React.ReactNode; onExit?: () => void }) {
  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-md flex-col items-center justify-center gap-5 px-4 text-center">
      {children}
    </div>
  );
}
