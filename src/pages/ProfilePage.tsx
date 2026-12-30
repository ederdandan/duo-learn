import { LogOut, Snowflake, Trash2 } from 'lucide-react';
import { useState } from 'react';
import type { AgeGroup, CefrLevel } from '../types';
import { useStore } from '../store/AppStore';
import { lessonsFor, levelsWithContent } from '../data/v2';
import { APP_VERSION } from '../lib/version';
import { checkForUpdate } from '../lib/pwa';
import type { HistoryEntry } from '../types';
import {
  AGE_GROUPS,
  BADGES,
  LEVELS,
  MAX_STREAK_FREEZES,
  STREAK_FREEZE_COST,
  buyStreakFreeze,
  DAILY_GOAL_OPTIONS,
  dailyGoal,
  maxHearts,
  setMaxHearts,
} from '../lib/rules';
import { Button } from '../components/Button';
import { HeartsPicker } from '../components/HeartsPicker';
import { Avatar } from '../components/Avatar';
import { PhotoPicker } from '../components/PhotoPicker';
import { InstallCard } from '../components/InstallCard';
import { ExportButton, ImportButton } from '../components/BackupControls';
import { SettingsPanel } from '../components/SettingsPanel';

export function ProfilePage() {
  const { active, updateActive, selectProfile, removeProfile } = useStore();
  if (!active) return null;

  const canBuy = active.xp >= STREAK_FREEZE_COST && active.streakFreezes < MAX_STREAK_FREEZES;
  const lessons = lessonsFor(active.ageGroup);
  const progress = lessons.length
    ? Math.round((lessons.filter((l) => active.completedLessons.includes(l.id)).length / lessons.length) * 100)
    : 0;
  const [nameDraft, setNameDraft] = useState(active.name);
  const [updateMsg, setUpdateMsg] = useState<string | null>(null);
  const totalAnswers = active.answers.correct + active.answers.wrong;
  const accuracy = totalAnswers ? Math.round((active.answers.correct / totalAnswers) * 100) : 0;

  function remove() {
    if (confirm(`Apagar o perfil de ${active!.name}? O progresso será perdido.`)) removeProfile(active!.id);
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Avatar profile={active} size="xl" />
        <div className="min-w-0 flex-1">
          <h1 className="text-2xl font-extrabold">{active.name}</h1>
          <p className="mb-2 text-slate-500">
            {AGE_GROUPS[active.ageGroup].emoji} Trilha {AGE_GROUPS[active.ageGroup].label} · {LEVELS[active.level].label}
            {active.guest ? ' · visitante' : ''}
          </p>
          <form
            className="mb-2 flex flex-col gap-2 sm:flex-row"
            onSubmit={(e) => {
              e.preventDefault();
              if (nameDraft.trim()) updateActive((p) => ({ ...p, name: nameDraft.trim(), guest: false }));
            }}
          >
            <input
              value={nameDraft}
              onChange={(e) => setNameDraft(e.target.value)}
              maxLength={20}
              aria-label="Seu nome"
              className="min-h-11 w-full min-w-0 flex-1 rounded-xl border-2 border-slate-200 px-3 font-bold outline-none focus:border-brand-500"
            />
            <Button type="submit" variant="secondary" className="min-h-11">
              Salvar nome
            </Button>
          </form>
          <PhotoPicker photo={active.photo} onChange={(photo) => updateActive((p) => ({ ...p, photo }))} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Stat label="XP total" value={active.xp} icon="⚡" />
        <Stat label="Sequência" value={active.streak} icon="🔥" />
        <Stat label="Esta semana" value={active.weeklyXp} icon="📅" />
        <Stat label="Trilha" value={`${progress}%`} icon="🗺️" />
        <Stat label="Respostas certas" value={active.answers.correct} icon="✅" />
        <Stat label="Respostas erradas" value={active.answers.wrong} icon="❌" />
        <Stat label="Taxa de acerto" value={`${accuracy}%`} icon="🎯" />
        <Stat label="Lições feitas" value={active.history.filter((h) => h.kind === 'lesson').length} icon="📚" />
        <Stat label="Metas batidas" value={active.goalDays} icon="🎯" />
        <Stat label="Para revisar" value={Object.keys(active.reviews).length} icon="🔁" />
        <Stat label="Erros fixados" value={active.mastered} icon="🧠" />
      </div>

      <SettingsPanel />

      <section className="rounded-3xl border-2 border-slate-200 bg-white p-5">
        <h2 className="mb-1 text-lg font-extrabold">🎯 Meta diária</h2>
        <p className="mb-3 text-sm text-slate-500">Quanto XP você quer ganhar por dia. Uma lição dá 20 XP.</p>
        <div className="grid grid-cols-4 gap-2">
          {DAILY_GOAL_OPTIONS.map((g, i) => (
            <button
              key={g}
              onClick={() => updateActive((p) => ({ ...p, dailyGoal: g }))}
              className={`min-h-14 rounded-2xl border-2 border-b-4 p-2 text-center transition ${
                dailyGoal(active) === g ? 'border-emerald-400 bg-emerald-50 text-emerald-700' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <span className="block text-xl font-extrabold">{g} XP</span>
              <span className="text-xs font-bold text-slate-500">{['Leve', 'Regular', 'Sério', 'Intenso'][i]}</span>
            </button>
          ))}
        </div>
      </section>

      <section className="rounded-3xl border-2 border-slate-200 bg-white p-5">
        <h2 className="mb-1 text-lg font-extrabold">❤️ Erros permitidos</h2>
        <p className="mb-3 text-sm text-slate-500">
          Quantos erros você pode cometer antes de pausar as lições novas. Cada erro gasta um coração, e eles voltam
          com o tempo (1 a cada 30 min). Aumentar o limite não enche na hora. Hoje: <b>{maxHearts(active)}</b>.
        </p>
        <HeartsPicker value={maxHearts(active)} onChange={(v) => updateActive((p) => setMaxHearts(p, v))} />
      </section>

      <section>
        <h2 className="mb-3 text-lg font-extrabold">Conquistas</h2>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-4">
          {Object.entries(BADGES).map(([id, b]) => {
            const has = active.badges.includes(id);
            return (
              <div
                key={id}
                title={b.description}
                className={`rounded-2xl border-2 p-3 text-center ${has ? 'border-amber-300 bg-amber-50' : 'border-slate-200 opacity-40 grayscale'}`}
              >
                <div className="text-3xl">{b.icon}</div>
                <p className="text-xs font-extrabold">{b.label}</p>
              </div>
            );
          })}
        </div>
      </section>

      <InstallCard />

      <History entries={active.history} />

      <section className="rounded-3xl border-2 border-slate-200 bg-white p-5">
        <h2 className="mb-1 flex items-center gap-2 text-lg font-extrabold">
          <Snowflake className="size-5 text-sky-500" /> Bloqueio de sequência
        </h2>
        <p className="mb-3 text-sm text-slate-500">
          Protege sua sequência se você ficar um dia sem estudar. Você tem {active.streakFreezes}/{MAX_STREAK_FREEZES}.
        </p>
        <Button
          variant="secondary"
          disabled={!canBuy}
          onClick={() => updateActive((p) => buyStreakFreeze(p) ?? p)}
        >
          Comprar por {STREAK_FREEZE_COST} XP
        </Button>
      </section>

      <section className="rounded-3xl border-2 border-slate-200 bg-white p-5">
        <h2 className="mb-1 text-lg font-extrabold">Trilha e nível</h2>
        <p className="mb-3 text-sm text-slate-500">
          Trilha é a faixa etária (temas e tom); nível é a complexidade. O progresso fica salvo se você trocar.
        </p>
        <div className="flex flex-wrap gap-2">
          {(Object.keys(AGE_GROUPS) as AgeGroup[]).map((g) => (
            <button
              key={g}
              onClick={() => updateActive((p) => ({ ...p, ageGroup: g }))}
              className={`min-h-11 rounded-xl border-2 px-3 py-2 font-bold ${
                active.ageGroup === g ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-200'
              }`}
            >
              {AGE_GROUPS[g].emoji} {AGE_GROUPS[g].label}
            </button>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {(Object.keys(LEVELS) as CefrLevel[]).map((l) => (
            <button
              key={l}
              onClick={() => updateActive((p) => ({ ...p, level: l }))}
              aria-pressed={active.level === l}
              className={`min-h-11 rounded-xl border-2 px-3 py-2 font-bold ${
                active.level === l ? 'border-brand-500 bg-brand-50 text-brand-700' : 'border-slate-200'
              }`}
            >
              {LEVELS[l].label}
              {!levelsWithContent(active.ageGroup).includes(l) ? ' (em breve)' : ''}
            </button>
          ))}
        </div>
        {active.level !== 'A1' && !levelsWithContent(active.ageGroup).includes(active.level) && (
          <p className="mt-2 text-sm text-slate-500">
            O conteúdo {active.level} ainda está em breve — você segue no A1 enquanto isso.
          </p>
        )}
      </section>

      <section className="rounded-3xl border-2 border-slate-200 bg-white p-5">
        <h2 className="mb-1 text-lg font-extrabold">Backup da família</h2>
        <p className="mb-3 text-sm text-slate-500">
          Os dados ficam só neste navegador. Exporte um arquivo para guardar ou levar para outro aparelho.
        </p>
        <div className="flex flex-wrap gap-4 font-bold text-brand-600">
          <ExportButton className="min-h-11 underline" />
          <ImportButton className="min-h-11 underline" />
        </div>
        <p className="mt-2 text-sm text-slate-500">
          Importar junta os perfis sem apagar progresso mais novo — e mostra o que entrou.
        </p>
      </section>

      <section className="rounded-3xl border-2 border-slate-200 bg-white p-5">
        <h2 className="mb-1 text-lg font-extrabold">Sobre o app</h2>
        <p className="mb-3 text-sm text-slate-500">
          Duo Learn versão <b>{APP_VERSION}</b> · sem cadastro, sem anúncios, sem rastreadores. Seu progresso fica
          só neste aparelho; se ligar o lembrete, a Central de Avisos guarda só a inscrição do aparelho,
          o horário escolhido e o fuso — nada do seu progresso. O microfone precisa de internet; digitar vale o mesmo.
        </p>
        <Button
          variant="secondary"
          className="min-h-12"
          onClick={async () => {
            setUpdateMsg('Procurando atualização…');
            const r = await checkForUpdate();
            setUpdateMsg(
              r === 'current'
                ? 'Você já está na versão mais nova. ✔'
                : r === 'updated'
                  ? 'Atualização encontrada! Recarregando…'
                  : 'Não deu para conferir agora (sem internet ou sem app instalado). Tente de novo depois.',
            );
          }}
        >
          Buscar atualização
        </Button>
        {updateMsg && <p className="mt-2 text-sm font-bold text-slate-600" aria-live="polite">{updateMsg}</p>}
      </section>

      <div className="flex flex-wrap gap-3">
        <Button variant="secondary" onClick={() => selectProfile(null)}>
          <LogOut className="size-5" /> Trocar de perfil
        </Button>
        <Button variant="ghost" onClick={remove} className="text-rose-500">
          <Trash2 className="size-5" /> Apagar perfil
        </Button>
      </div>
    </div>
  );
}

const KIND = {
  lesson: { icon: '📘', label: 'Lição' },
  practice: { icon: '💪', label: 'Treino' },
  review: { icon: '🔁', label: 'Revisão' },
  reset: { icon: '⏰', label: 'Pausa' },
  training: { icon: '✨', label: 'Treino sob demanda' },
} as const;

function History({ entries }: { entries: HistoryEntry[] }) {
  return (
    <section className="rounded-3xl border-2 border-slate-200 bg-white p-5">
      <h2 className="mb-3 text-lg font-extrabold">📜 Histórico</h2>
      {entries.length === 0 ? (
        <p className="text-sm text-slate-500">Nenhuma lição ainda. Que tal começar agora?</p>
      ) : (
        <ul className="max-h-80 divide-y divide-slate-100 overflow-y-auto">
          {entries.map((h, i) => (
            <li key={`${h.at}-${i}`} className="flex items-center gap-3 py-2">
              <span className="text-2xl">{KIND[h.kind].icon}</span>
              <div className="flex-1">
                <p className="font-bold">
                  {KIND[h.kind].label}: {h.title}
                </p>
                <p className="text-xs text-slate-400">
                  {new Date(h.at).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}
                  {h.mistakes !== undefined && ` · ${h.mistakes === 0 ? 'sem erros' : `${h.mistakes} erro(s)`}`}
                </p>
              </div>
              {h.xp > 0 && <span className="font-extrabold text-amber-500">+{h.xp} XP</span>}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

function Stat({ label, value, icon }: { label: string; value: number | string; icon: string }) {
  return (
    <div className="rounded-2xl border-2 border-slate-200 bg-white p-3">
      <p className="text-2xl font-extrabold">
        {icon} {value}
      </p>
      <p className="text-xs font-bold uppercase text-slate-400">{label}</p>
    </div>
  );
}
