import { useEffect, useState, type ReactNode } from 'react';
import { Check, ChevronRight, Minus, Plus, X } from 'lucide-react';
import { useStore } from '../store/AppStore';
import {
  ACCENT_OPTIONS,
  FONT_STEPS,
  MOTION_OPTIONS,
  READING_OPTIONS,
  THEME_OPTIONS,
  VOICE_RATE_OPTIONS,
  voiceRateLabel,
} from '../lib/prefs';
import { isStandalone } from '../lib/pwa';
import type { Prefs } from '../types';

// Ajustes em seções (padrão da família de apps do Eder): cada linha mostra
// o valor atual e abre uma folha com uma escolha por vez. Preferências são
// por perfil — cada pessoa da família tem as suas no mesmo aparelho.

type Sheet = 'theme' | 'accent' | 'reading' | 'voice' | 'motion' | null;

export function SettingsPanel() {
  const { active, state, updatePrefs, setMutedSetting, updateActive } = useStore();
  const [sheet, setSheet] = useState<Sheet>(null);
  const [online, setOnline] = useState(() => navigator.onLine);
  const prefs: Prefs = active?.prefs ?? state.settings.prefs;

  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);

  if (!active) return null;

  const themeLabel = THEME_OPTIONS.find((o) => o.id === prefs.theme)?.label;
  const accentLabel = ACCENT_OPTIONS.find((o) => o.id === prefs.accent)?.label;
  const readingLabel = READING_OPTIONS.find((o) => o.id === prefs.readingMode)?.label;
  const motionLabel = MOTION_OPTIONS.find((o) => o.id === prefs.motion)?.label;

  return (
    <div className="space-y-6">
      <Section title="🎨 Aparência" hint="Vale para este perfil, neste aparelho.">
        <Row label="Tema" value={themeLabel} onClick={() => setSheet('theme')} />
        <Row
          label="Cor de destaque"
          value={accentLabel}
          swatch={ACCENT_OPTIONS.find((o) => o.id === prefs.accent)?.swatch}
          onClick={() => setSheet('accent')}
        />
        <div className="flex min-h-14 items-center justify-between gap-3 py-2">
          <div className="min-w-0">
            <p className="font-extrabold">Tamanho da fonte</p>
            <p className="text-sm text-slate-500">{FONT_STEPS[prefs.fontStep].label}</p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={() => updatePrefs({ fontStep: prefs.fontStep - 1 })}
              disabled={prefs.fontStep <= 0}
              aria-label="Diminuir a fonte"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border-2 border-slate-200 bg-white font-extrabold hover:bg-slate-50 disabled:opacity-40"
            >
              <Minus className="size-5" />
              <span className="text-sm">A</span>
            </button>
            <span aria-hidden className="font-extrabold" style={{ fontSize: `${0.8 + prefs.fontStep * 0.15}rem` }}>
              A
            </span>
            <button
              onClick={() => updatePrefs({ fontStep: prefs.fontStep + 1 })}
              disabled={prefs.fontStep >= FONT_STEPS.length - 1}
              aria-label="Aumentar a fonte"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border-2 border-slate-200 bg-white font-extrabold hover:bg-slate-50 disabled:opacity-40"
            >
              <span className="text-lg">A</span>
              <Plus className="size-5" />
            </button>
          </div>
        </div>
        <Toggle
          label="Contraste reforçado"
          hint="Textos e bordas mais fortes, para enxergar melhor"
          value={prefs.highContrast}
          onChange={(v) => updatePrefs({ highContrast: v })}
        />
        <Row label="Animações" value={motionLabel} onClick={() => setSheet('motion')} last />
      </Section>

      <Section title="📖 Leitura e voz" hint="Como a historinha e os textos aparecem para você.">
        <Row label="Modo de leitura" value={readingLabel} onClick={() => setSheet('reading')} />
        <Row label="Velocidade da voz" value={voiceRateLabel(prefs.voiceRate)} onClick={() => setSheet('voice')} />
        <Toggle
          label="Tocar a historinha sozinha"
          hint="Ao entrar na lição, o diálogo começa sem tocar no botão"
          value={prefs.autoplayDialogue}
          onChange={(v) => updatePrefs({ autoplayDialogue: v })}
        />
        <Toggle
          label="Som ligado"
          hint="Voz da historinha e dos exercícios (vale para o aparelho)"
          value={!state.settings.muted}
          onChange={(v) => setMutedSetting(!v)}
        />
        <Toggle
          label="Efeitos de acerto e erro"
          hint="Os sonzinhos ao verificar a resposta"
          value={prefs.soundEffects}
          onChange={(v) => updatePrefs({ soundEffects: v })}
          last
        />
      </Section>

      <Section title="📱 Aparelho" hint="Tudo fica salvo só aqui, sem cadastro.">
        <InfoRow
          label="Conexão"
          value={online ? 'Com internet' : 'Sem internet — o app continua funcionando'}
        />
        <InfoRow label="Modo de uso" value={isStandalone() ? 'App instalado' : 'No navegador'} />
        <div className="flex min-h-14 items-center justify-between gap-3 py-2">
          <div>
            <p className="font-extrabold">Tutorial</p>
            <p className="text-sm text-slate-500">Rever o cartão “Como funciona” na trilha</p>
          </div>
          <button
            onClick={() => updateActive((p) => ({ ...p, tutorialSeen: false }))}
            className="min-h-11 shrink-0 rounded-xl border-2 border-slate-200 bg-white px-4 font-extrabold hover:bg-slate-50"
          >
            Rever
          </button>
        </div>
      </Section>

      {sheet && (
        <div className="fixed inset-0 z-30 flex items-end justify-center bg-black/50 sm:items-center" role="dialog" aria-modal="true">
          <div className="animate-slide-up max-h-[85dvh] w-full max-w-lg overflow-y-auto rounded-t-3xl bg-white p-5 sm:rounded-3xl">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="text-lg font-extrabold">
                {sheet === 'theme' && 'Tema'}
                {sheet === 'accent' && 'Cor de destaque'}
                {sheet === 'reading' && 'Modo de leitura'}
                {sheet === 'voice' && 'Velocidade da voz'}
                {sheet === 'motion' && 'Animações'}
              </h3>
              <button
                onClick={() => setSheet(null)}
                aria-label="Fechar"
                className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border-2 border-slate-200 hover:bg-slate-50"
              >
                <X className="size-5" />
              </button>
            </div>
            <div className="space-y-2">
              {sheet === 'theme' &&
                THEME_OPTIONS.map((o) => (
                  <Option
                    key={o.id}
                    label={o.label}
                    hint={o.hint}
                    selected={prefs.theme === o.id}
                    onClick={() => {
                      updatePrefs({ theme: o.id });
                      setSheet(null);
                    }}
                  />
                ))}
              {sheet === 'accent' &&
                ACCENT_OPTIONS.map((o) => (
                  <Option
                    key={o.id}
                    label={o.label}
                    swatch={o.swatch}
                    selected={prefs.accent === o.id}
                    onClick={() => {
                      updatePrefs({ accent: o.id });
                      setSheet(null);
                    }}
                  />
                ))}
              {sheet === 'reading' &&
                READING_OPTIONS.map((o) => (
                  <Option
                    key={o.id}
                    label={o.label}
                    hint={o.hint}
                    selected={prefs.readingMode === o.id}
                    onClick={() => {
                      updatePrefs({ readingMode: o.id });
                      setSheet(null);
                    }}
                  />
                ))}
              {sheet === 'voice' &&
                VOICE_RATE_OPTIONS.map((o) => (
                  <Option
                    key={o.value}
                    label={o.label}
                    selected={prefs.voiceRate === o.value}
                    onClick={() => {
                      updatePrefs({ voiceRate: o.value });
                      setSheet(null);
                    }}
                  />
                ))}
              {sheet === 'motion' &&
                MOTION_OPTIONS.map((o) => (
                  <Option
                    key={o.id}
                    label={o.label}
                    hint={o.hint}
                    selected={prefs.motion === o.id}
                    onClick={() => {
                      updatePrefs({ motion: o.id });
                      setSheet(null);
                    }}
                  />
                ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Section({ title, hint, children }: { title: string; hint: string; children: ReactNode }) {
  return (
    <section className="rounded-3xl border-2 border-slate-200 bg-white p-5">
      <h2 className="mb-1 text-lg font-extrabold">{title}</h2>
      <p className="mb-2 text-sm text-slate-500">{hint}</p>
      <div className="divide-y divide-slate-100">{children}</div>
    </section>
  );
}

function Row({
  label,
  value,
  swatch,
  onClick,
  last = false,
}: {
  label: string;
  value?: string;
  swatch?: string;
  onClick: () => void;
  last?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex min-h-14 w-full items-center justify-between gap-3 py-2 text-left ${last ? '' : ''}`}
      aria-label={`${label}: ${value ?? ''}. Toque para mudar`}
    >
      <span className="min-w-0 font-extrabold">{label}</span>
      <span className="flex min-w-0 items-center justify-end gap-2 text-right font-bold text-slate-500">
        {swatch && (
          <span aria-hidden className="inline-block size-5 rounded-full border-2 border-white shadow" style={{ background: swatch }} />
        )}
        {value}
        <ChevronRight className="size-5" />
      </span>
    </button>
  );
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex min-h-14 items-center justify-between gap-3 py-2">
      <span className="min-w-0 font-extrabold">{label}</span>
      <span className="min-w-0 text-right font-bold text-slate-500">{value}</span>
    </div>
  );
}

function Toggle({
  label,
  hint,
  value,
  onChange,
  last = false,
}: {
  label: string;
  hint: string;
  value: boolean;
  onChange: (v: boolean) => void;
  last?: boolean;
}) {
  return (
    <div className={`flex min-h-14 items-center justify-between gap-3 py-2 ${last ? '' : ''}`}>
      <div className="min-w-0">
        <p className="font-extrabold">{label}</p>
        <p className="text-sm text-slate-500">{hint}</p>
      </div>
      <button
        role="switch"
        aria-checked={value}
        aria-label={label}
        onClick={() => onChange(!value)}
        className={`relative h-9 w-16 shrink-0 rounded-full border-2 transition ${
          value ? 'border-brand-700 bg-brand-600' : 'border-slate-300 bg-slate-200'
        }`}
      >
        <span
          aria-hidden
          className={`absolute top-0.5 size-7 rounded-full bg-white shadow transition-all ${value ? 'left-8' : 'left-0.5'}`}
        />
      </button>
    </div>
  );
}

function Option({
  label,
  hint,
  swatch,
  selected,
  onClick,
}: {
  label: string;
  hint?: string;
  swatch?: string;
  selected: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-pressed={selected}
      className={`flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 p-3 text-left transition ${
        selected ? 'border-brand-500 bg-brand-50' : 'border-slate-200 hover:bg-slate-50'
      }`}
    >
      {swatch && (
        <span aria-hidden className="inline-block size-7 shrink-0 rounded-full border-2 border-white shadow" style={{ background: swatch }} />
      )}
      <span className="min-w-0 flex-1">
        <span className="block font-extrabold">{label}</span>
        {hint && <span className="block text-sm text-slate-500">{hint}</span>}
      </span>
      {selected && <Check className="size-6 shrink-0 text-brand-600" aria-hidden />}
    </button>
  );
}
