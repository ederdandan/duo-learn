import { Check, Dumbbell, Lock, Play, RotateCcw, Sparkles, X } from 'lucide-react';
import type { LessonV2 } from '../types';
import { trackLevels } from '../data/curriculum';
import { currentLesson, isLessonUnlocked, lessonsFor, levelsWithContent } from '../data/v2';
import { useStore } from '../store/AppStore';
import { AGE_GROUPS, LEVELS, reviewQueue, trainingCountToday, trainingXpFor } from '../lib/rules';
import { DailyPanel } from '../components/DailyPanel';
import { QuestsPanel } from '../components/QuestsPanel';

interface Props {
  onStartLesson: (lesson: LessonV2, practice: boolean) => void;
  onStartBank: (levelId: string, practice: boolean) => void;
  onReview: () => void;
  onTraining: () => void;
}

export function PathPage({ onStartLesson, onStartBank, onReview, onTraining }: Props) {
  const { active, updateActive } = useStore();
  if (!active) return null;
  const lessons = lessonsFor(active.ageGroup);
  const current = currentLesson(active.ageGroup, active.completedLessons);
  const doneCount = lessons.filter((l) => active.completedLessons.includes(l.id)).length;
  const noHearts = active.hearts <= 0;
  const due = reviewQueue(active).due.length;
  const bankLevels = trackLevels(active.ageGroup);
  const trainingXp = trainingXpFor(trainingCountToday(active));
  const stages = [...new Set(lessons.map((l) => l.stage))].sort((a, b) => a - b);

  return (
    <div className="space-y-5 pb-8">
      {active.notice && (
        <div className="relative rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 pr-14 text-amber-800">
          <p className="font-extrabold">💛 Que bom te ver</p>
          <p className="text-sm">{active.notice}</p>
          <button
            onClick={() => updateActive((p) => ({ ...p, notice: null }))}
            className="absolute right-2 top-2 flex min-h-11 min-w-11 items-center justify-center text-amber-500 hover:text-amber-700"
            aria-label="Fechar aviso"
          >
            <X className="size-5" />
          </button>
        </div>
      )}

      {/* Lição atual visível sem rolar */}
      {current ? (
        <section className="rounded-3xl border-2 border-b-4 border-brand-500 bg-brand-50 p-5" aria-label="Lição atual">
          <p className="text-sm font-extrabold uppercase tracking-wide text-brand-600">
            {AGE_GROUPS[active.ageGroup].emoji} Trilha {AGE_GROUPS[active.ageGroup].label} · {LEVELS[active.level].label} · Lição {current.order} de {lessons.length}
          </p>
          <h1 className="mt-1 text-3xl font-extrabold">{current.title}</h1>
          <p className="mt-1 text-slate-600">
            {current.theme} · blocos: {current.chunks.map((c) => c.text).join(' · ')}
          </p>
          {noHearts ? (
            <p className="mt-4 rounded-2xl bg-rose-50 p-3 font-bold text-rose-700">
              💔 Sem corações por enquanto. Faça a revisão ou um treino para recuperar 1 — ou espere a recarga (1 a cada 30 min).
            </p>
          ) : (
            <button
              onClick={() => onStartLesson(current, false)}
              className="mt-4 flex min-h-16 w-full items-center justify-center gap-2 rounded-2xl border-2 border-b-4 border-brand-700 bg-brand-600 px-5 text-xl font-extrabold uppercase tracking-wide text-white transition hover:bg-brand-500"
            >
              <Play className="size-7" fill="currentColor" /> {doneCount === 0 && current.order === 1 ? 'Começar a 1ª lição' : 'Continuar a lição'}
            </button>
          )}
          <div className="mt-4 h-3 overflow-hidden rounded-full bg-white" role="progressbar" aria-label="Progresso da trilha" aria-valuenow={doneCount} aria-valuemax={lessons.length}>
            <div className="h-full rounded-full bg-emerald-500 transition-all" style={{ width: `${lessons.length ? (doneCount / lessons.length) * 100 : 0}%` }} />
          </div>
          <p className="mt-1 text-sm font-bold text-slate-500">
            {doneCount}/{lessons.length} lições concluídas
          </p>
        </section>
      ) : (
        <section className="rounded-3xl border-2 border-b-4 border-emerald-500 bg-emerald-50 p-5 text-center" aria-label="Trilha concluída">
          <div className="text-6xl" aria-hidden>👑</div>
          <h1 className="mt-2 text-3xl font-extrabold text-emerald-700">Trilha concluída!</h1>
          <p className="mt-1 text-slate-600">
            Você terminou as {lessons.length} lições do A1. Continue com a revisão espaçada e o treino sob demanda
            enquanto o próximo nível é preparado.
          </p>
        </section>
      )}

      {active.level !== 'A1' && !levelsWithContent(active.ageGroup).includes(active.level) && (
        <p className="rounded-2xl border-2 border-slate-200 bg-white p-4 text-slate-600">
          Seu nível declarado é <b>{LEVELS[active.level].label}</b>. O conteúdo {active.level} ainda está{' '}
          <b>em breve</b> — por enquanto você joga o A1, que reforça a base sem travar. Nada aqui é botão morto:
          quando o {active.level} sair, ele aparece nesta trilha.
        </p>
      )}

      {/* Revisão + treino sob demanda */}
      <div className="grid gap-3 sm:grid-cols-2">
        <button
          onClick={onReview}
          className="min-h-24 rounded-3xl border-2 border-b-4 border-sky-500 bg-sky-50 p-4 text-left transition hover:bg-sky-100"
          aria-label={due > 0 ? `Revisar ${due} itens vencidos` : 'Revisão de erros, nada vencido agora'}
        >
          <span className="flex items-center gap-2 text-lg font-extrabold text-sky-700">
            <RotateCcw className="size-6" /> Revisão de erros
          </span>
          <span className="mt-1 block text-sm text-sky-700/80">
            {due > 0 ? `${due} ${due === 1 ? 'item vencido' : 'itens vencidos'} para revisar agora. Recupera 1 ❤️.` : 'Nada vencido agora. Erros voltam aqui na hora certa.'}
          </span>
        </button>
        <button
          onClick={onTraining}
          className="min-h-24 rounded-3xl border-2 border-b-4 border-violet-500 bg-violet-50 p-4 text-left transition hover:bg-violet-100"
          aria-label={`Treino sob demanda com os blocos aprendidos, vale ${trainingXp} XP hoje`}
        >
          <span className="flex items-center gap-2 text-lg font-extrabold text-violet-700">
            <Sparkles className="size-6" /> Treino sob demanda
          </span>
          <span className="mt-1 block text-sm text-violet-700/80">
            {active.learnedChunks.length === 0
              ? 'Libera depois da 1ª lição: recombina os blocos aprendidos.'
              : `Exercícios novos com seus ${active.learnedChunks.length} blocos. Hoje vale +${trainingXp} XP (diminui a cada treino).`}
          </span>
        </button>
      </div>

      <details className="rounded-3xl border-2 border-slate-200 bg-white p-4">
        <summary className="min-h-11 cursor-pointer py-2 font-extrabold">🎯 Meta do dia e missões</summary>
        <div className="mt-3 space-y-4">
          <DailyPanel profile={active} onReview={onReview} />
          <QuestsPanel />
        </div>
      </details>

      {/* Lista de lições por etapa */}
      {stages.map((stage) => (
        <section key={stage} aria-label={`Etapa ${stage}`}>
          <h2 className="mb-3 text-xl font-extrabold">Etapa {stage}</h2>
          <ol className="space-y-3">
            {lessons
              .filter((l) => l.stage === stage)
              .map((lesson) => {
                const done = active.completedLessons.includes(lesson.id);
                const unlocked = isLessonUnlocked(lesson, active.completedLessons, active.unlockedThrough);
                const isCurrent = current?.id === lesson.id;
                const playable = unlocked && (done || !noHearts);
                return (
                  <li key={lesson.id}>
                    <button
                      disabled={!playable}
                      onClick={() => onStartLesson(lesson, done)}
                      aria-label={
                        done
                          ? `Treinar de novo: ${lesson.title}`
                          : unlocked
                            ? `${isCurrent ? 'Lição atual' : 'Jogar'}: ${lesson.title}`
                            : `Bloqueada: ${lesson.title}. Termine a anterior para liberar.`
                      }
                      className={`flex min-h-20 w-full items-center gap-4 rounded-3xl border-2 border-b-4 p-4 text-left transition ${
                        isCurrent
                          ? 'border-brand-500 bg-brand-50 ring-4 ring-brand-500/20'
                          : done
                            ? 'border-emerald-300 bg-emerald-50 hover:bg-emerald-100'
                            : unlocked
                              ? 'border-slate-200 bg-white hover:bg-slate-50'
                              : 'border-slate-200 bg-slate-100 text-slate-400'
                      } ${!playable ? 'cursor-not-allowed' : ''}`}
                    >
                      <span
                        className={`flex size-14 shrink-0 items-center justify-center rounded-full text-2xl ${
                          done ? 'bg-emerald-500 text-white' : unlocked ? 'bg-brand-600 text-white' : 'bg-slate-300 text-slate-500'
                        }`}
                        aria-hidden
                      >
                        {done ? <Check className="size-7" strokeWidth={3} /> : unlocked ? lesson.order : <Lock className="size-6" />}
                      </span>
                      <span className="flex-1">
                        <span className="block text-lg font-extrabold">{lesson.title}</span>
                        <span className="block text-sm text-slate-500">
                          {lesson.theme} · {lesson.chunks.map((c) => c.text).join(' · ')}
                        </span>
                      </span>
                      {done && (
                        <span className="flex items-center gap-1 font-extrabold text-emerald-600">
                          <Dumbbell className="size-5" /> Treinar
                        </span>
                      )}
                      {isCurrent && !done && <span className="font-extrabold uppercase text-brand-600">Atual</span>}
                    </button>
                  </li>
                );
              })}
          </ol>
        </section>
      ))}

      {/* Banco de revisão da v1: 360 perguntas, acessível, nada apagado */}
      {bankLevels.length > 0 && (
        <details className="rounded-3xl border-2 border-slate-200 bg-white p-4">
          <summary className="min-h-11 cursor-pointer py-2 font-extrabold">
            📚 Banco de perguntas ({bankLevels.reduce((n, l) => n + l.exercises.length, 0)} perguntas da versão anterior)
          </summary>
          <p className="mt-2 text-sm text-slate-500">
            As perguntas antigas continuam aqui como treino livre. Erros entram na revisão espaçada.
          </p>
          <ol className="mt-3 grid gap-2 sm:grid-cols-2">
            {bankLevels.map((level) => {
              const done = active.completedLevels.includes(level.id);
              return (
                <li key={level.id}>
                  <button
                    onClick={() => onStartBank(level.id, true)}
                    aria-label={`Treinar no banco: ${level.title}`}
                    className="flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 border-slate-200 bg-white px-4 py-2 text-left font-bold transition hover:bg-slate-50"
                  >
                    <span className="text-2xl" aria-hidden>{level.icon}</span>
                    <span className="flex-1">
                      {level.title}
                      <span className="block text-xs font-normal text-slate-400">{level.description}</span>
                    </span>
                    {done && <Check className="size-5 text-emerald-500" aria-label="Já concluída" />}
                  </button>
                </li>
              );
            })}
          </ol>
        </details>
      )}
    </div>
  );
}
