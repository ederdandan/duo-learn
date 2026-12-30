import { useState } from 'react';
import { Plus, Upload } from 'lucide-react';
import type { AgeGroup, CefrLevel } from '../types';
import { useStore } from '../store/AppStore';
import { AGE_GROUPS, LEVELS, newProfile } from '../lib/rules';
import { lessonsFor } from '../data/v2';
import { PLACEMENT_ITEMS, placementResult } from '../lib/placement';
import { Avatar } from '../components/Avatar';
import { InstallCard } from '../components/InstallCard';
import { Button } from '../components/Button';
import { ImportButton } from '../components/BackupControls';
import { APP_VERSION } from '../lib/version';

const AVATARS = ['🦁', '🐼', '🦊', '🐯', '🐸', '🐙', '🦄', '🐢', '👵', '👴', '👩', '👨', '👧', '👦', '🧑‍🦳', '🐶'];

export function ProfilesPage() {
  const { state, selectProfile } = useStore();
  const [creating, setCreating] = useState(state.profiles.length === 0);

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col items-center px-4 py-10">
      <div className="mb-2 text-6xl" aria-hidden>🏡</div>
      <h1 className="text-center text-3xl font-extrabold text-brand-700">Duo Learn</h1>
      <p className="mb-2 text-center text-slate-500">Inglês em família: cada um no seu ritmo, todos juntos.</p>
      <p className="mb-8 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-400">
        versão {APP_VERSION} · sem cadastro, sem anúncios, funciona offline
      </p>

      {creating ? (
        <CreateProfile onDone={() => setCreating(false)} canCancel={state.profiles.length > 0} />
      ) : (
        <>
          <h2 className="mb-4 text-xl font-extrabold">Quem vai estudar agora?</h2>
          <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-3">
            {state.profiles.map((p) => (
              <button
                key={p.id}
                onClick={() => selectProfile(p.id)}
                aria-label={`Estudar como ${p.name}, trilha ${AGE_GROUPS[p.ageGroup].label}, ${p.xp} XP`}
                className="flex min-h-32 flex-col items-center justify-center gap-1 rounded-3xl border-2 border-b-4 border-slate-200 bg-white p-5 transition hover:border-brand-500 hover:bg-brand-50"
              >
                <Avatar profile={p} size="lg" />
                <span className="text-lg font-extrabold">{p.name}</span>
                <span className="text-xs font-bold uppercase text-slate-400">
                  {AGE_GROUPS[p.ageGroup].label} · {p.level} · {p.xp} XP
                </span>
              </button>
            ))}
            <button
              onClick={() => setCreating(true)}
              className="flex min-h-32 flex-col items-center justify-center gap-2 rounded-3xl border-2 border-dashed border-slate-300 p-5 text-slate-400 transition hover:border-brand-500 hover:text-brand-600"
            >
              <Plus className="size-10" />
              <span className="font-extrabold">Novo perfil</span>
            </button>
          </div>
        </>
      )}

      <div className="mt-8 w-full">
        <InstallCard compact />
      </div>
      <div className="mt-6 flex items-center gap-2 text-sm text-slate-400">
        <Upload className="size-4" />
        Trocando de aparelho? <ImportButton className="min-h-11 font-bold text-brand-600 underline" />
      </div>
    </div>
  );
}

type Step = 'name' | 'track' | 'level' | 'placement' | 'placementDone';

function CreateProfile({ onDone, canCancel }: { onDone: () => void; canCancel: boolean }) {
  const { addProfile } = useStore();
  const [step, setStep] = useState<Step>('name');
  const [name, setName] = useState('');
  const [guest, setGuest] = useState(false);
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [ageGroup, setAgeGroup] = useState<AgeGroup>('adults');
  const [level, setLevel] = useState<CefrLevel>('A1');
  const [answers, setAnswers] = useState<number[]>([]);
  const [placement, setPlacement] = useState<ReturnType<typeof placementResult> | null>(null);

  function finish(unlockedThrough = 0, placementScore: number | null = null) {
    addProfile(
      newProfile(guest || !name.trim() ? 'Visitante' : name, avatar, ageGroup, 5, null, {
        level,
        guest: guest || !name.trim(),
        unlockedThrough,
        placementScore,
      }),
    );
    onDone();
  }

  function answerPlacement(i: number) {
    const next = [...answers, i];
    setAnswers(next);
    if (next.length >= PLACEMENT_ITEMS.length) {
      const result = placementResult(next, lessonsFor(ageGroup).length);
      setPlacement(result);
      setStep('placementDone');
    }
  }

  return (
    <section className="w-full max-w-xl space-y-6 rounded-3xl border-2 border-slate-200 bg-white p-6" aria-label="Criar perfil">
      {step === 'name' && (
        <>
          <h2 className="text-xl font-extrabold">Como podemos te chamar?</h2>
          <label className="block">
            <span className="mb-1 block font-bold text-slate-600">Nome (pode deixar para depois)</span>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              maxLength={20}
              placeholder="Ex.: Vovó Rosa"
              aria-label="Seu nome"
              className="min-h-14 w-full rounded-2xl border-2 border-slate-200 p-3 text-lg outline-none focus:border-brand-500"
            />
          </label>
          <fieldset>
            <legend className="mb-2 font-bold text-slate-600">Avatar</legend>
            <div className="grid grid-cols-4 gap-2 sm:grid-cols-8">
              {AVATARS.map((a) => (
                <button
                  type="button"
                  key={a}
                  onClick={() => setAvatar(a)}
                  aria-label={`Avatar ${a}`}
                  aria-pressed={avatar === a}
                  className={`min-h-12 rounded-xl text-3xl transition ${avatar === a ? 'bg-brand-100 ring-2 ring-brand-500' : 'hover:bg-slate-100'}`}
                >
                  {a}
                </button>
              ))}
            </div>
          </fieldset>
          <div className="flex flex-col gap-3">
            <Button
              onClick={() => {
                setGuest(false);
                setStep('track');
              }}
              disabled={!name.trim()}
              className="min-h-14 w-full"
            >
              Continuar
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setGuest(true);
                setStep('track');
              }}
              className="min-h-14 w-full"
            >
              Jogar como visitante
            </Button>
            {canCancel && (
              <Button variant="ghost" onClick={onDone} className="min-h-12 w-full">
                Cancelar
              </Button>
            )}
          </div>
        </>
      )}

      {step === 'track' && (
        <>
          <h2 className="text-xl font-extrabold">Qual trilha combina com você?</h2>
          <p className="text-slate-500">A trilha muda os temas, o tom e a velocidade da voz. Dá para trocar depois.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {(Object.keys(AGE_GROUPS) as AgeGroup[]).map((g) => (
              <button
                type="button"
                key={g}
                onClick={() => setAgeGroup(g)}
                aria-pressed={ageGroup === g}
                className={`min-h-24 rounded-2xl border-2 border-b-4 p-4 text-left transition ${
                  ageGroup === g ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="text-3xl" aria-hidden>{AGE_GROUPS[g].emoji}</span>
                <span className="block text-lg font-extrabold">{AGE_GROUPS[g].label}</span>
                <span className="block text-sm text-slate-500">{AGE_GROUPS[g].hint}</span>
              </button>
            ))}
          </div>
          <div className="flex gap-3">
            <Button variant="secondary" onClick={() => setStep('name')} className="min-h-14 flex-1">
              Voltar
            </Button>
            <Button onClick={() => setStep('level')} className="min-h-14 flex-1">
              Continuar
            </Button>
          </div>
        </>
      )}

      {step === 'level' && (
        <>
          <h2 className="text-xl font-extrabold">E o seu nível de inglês?</h2>
          <div className="space-y-3">
            {(Object.keys(LEVELS) as CefrLevel[]).map((l) => (
              <button
                type="button"
                key={l}
                onClick={() => setLevel(l)}
                aria-pressed={level === l}
                className={`min-h-16 w-full rounded-2xl border-2 border-b-4 p-4 text-left transition ${
                  level === l ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:bg-slate-50'
                }`}
              >
                <span className="block font-extrabold">{LEVELS[l].label}</span>
                <span className="block text-sm text-slate-500">
                  {LEVELS[l].hint}
                  {l !== 'A1' ? ' · conteúdo em breve — comece pelo A1 e avance rápido' : ''}
                </span>
              </button>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <Button onClick={() => finish()} className="min-h-14 w-full">
              Começar a jogar
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setAnswers([]);
                setStep('placement');
              }}
              className="min-h-14 w-full"
            >
              Fazer nivelamento rápido (8 perguntas, sem punição)
            </Button>
            <Button variant="ghost" onClick={() => setStep('track')} className="min-h-12 w-full">
              Voltar
            </Button>
          </div>
        </>
      )}

      {step === 'placement' && (
        <>
          <p className="text-sm font-extrabold uppercase tracking-wide text-brand-600">
            Nivelamento {answers.length + 1} de {PLACEMENT_ITEMS.length} · sem coração, sem nota
          </p>
          <h2 className="text-2xl font-extrabold">{PLACEMENT_ITEMS[answers.length].questionPt}</h2>
          <div className="space-y-3">
            {PLACEMENT_ITEMS[answers.length].options.map((o, i) => (
              <button
                key={o}
                onClick={() => answerPlacement(i)}
                aria-label={`Opção: ${o}`}
                className="min-h-14 w-full rounded-2xl border-2 border-b-4 border-slate-200 bg-white px-4 py-3 text-left text-lg font-bold transition hover:bg-slate-50"
              >
                {o}
              </button>
            ))}
          </div>
          <Button variant="ghost" onClick={() => finish()} className="min-h-12 w-full">
            Pular e começar do início
          </Button>
        </>
      )}

      {step === 'placementDone' && placement && (
        <>
          <div className="text-center text-6xl" aria-hidden>🎯</div>
          <h2 className="text-center text-2xl font-extrabold">
            Você acertou {placement.score} de {placement.total}
          </h2>
          <p className="text-center text-slate-600">{placement.messagePt}</p>
          <Button onClick={() => finish(placement.unlockedThrough, placement.score)} className="min-h-14 w-full">
            Começar a jogar
          </Button>
        </>
      )}
    </section>
  );
}
