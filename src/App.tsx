import { useEffect, useState } from 'react';
import { Map, Trophy, User, Volume2, VolumeX, X } from 'lucide-react';
import type { LessonV2 } from './types';
import { useStore } from './store/AppStore';
import { StatsBar } from './components/StatsBar';
import { Avatar } from './components/Avatar';
import { ProfilesPage } from './pages/ProfilesPage';
import { PathPage } from './pages/PathPage';
import { LessonPage } from './pages/LessonPage';
import { LessonV2Page } from './pages/LessonV2Page';
import { SessionPage } from './pages/SessionPage';
import { LeaderboardPage } from './pages/LeaderboardPage';
import { ProfilePage } from './pages/ProfilePage';
import { APP_VERSION } from './lib/version';
import { fontPx, resolveReduceMotion, resolveTheme } from './lib/prefs';

type Tab = 'path' | 'ranking' | 'profile';
type Screen =
  | { kind: 'lesson'; lesson: LessonV2; practice: boolean }
  | { kind: 'bank'; levelId: string; practice: boolean }
  | { kind: 'session'; mode: 'review' | 'training' }
  | null;


const TABS: Array<{ id: Tab; label: string; icon: typeof Map }> = [
  { id: 'path', label: 'Trilha', icon: Map },
  { id: 'ranking', label: 'Ranking', icon: Trophy },
  { id: 'profile', label: 'Perfil', icon: User },
];

export default function App() {
  const { active, state, loadWarning, saveError, dismissWarnings, setMutedSetting, updateActive } = useStore();
  const [tab, setTab] = useState<Tab>('path');
  const [screen, setScreen] = useState<Screen>(null);
  const muted = state.settings.muted;
  // Preferências do perfil ativo; sem perfil, o espelho do aparelho.
  const prefs = active?.prefs ?? state.settings.prefs;
  const [systemDark, setSystemDark] = useState(
    () => window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false,
  );
  const [systemReduce, setSystemReduce] = useState(
    () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false,
  );

  // "Seguir o aparelho": reage à troca do sistema sem recarregar.
  useEffect(() => {
    const dark = window.matchMedia('(prefers-color-scheme: dark)');
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onDark = (e: MediaQueryListEvent) => setSystemDark(e.matches);
    const onMotion = (e: MediaQueryListEvent) => setSystemReduce(e.matches);
    dark.addEventListener('change', onDark);
    motion.addEventListener('change', onMotion);
    return () => {
      dark.removeEventListener('change', onDark);
      motion.removeEventListener('change', onMotion);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    const theme = resolveTheme(prefs.theme, systemDark);
    root.dataset.theme = theme;
    root.dataset.accent = prefs.accent;
    root.dataset.contrast = prefs.highContrast ? 'high' : 'normal';
    root.dataset.motion = resolveReduceMotion(prefs.motion, systemReduce) ? 'reduce' : 'full';
    root.style.fontSize = `${fontPx(active?.ageGroup ?? null, prefs.fontStep)}px`;
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#0b1220' : theme === 'book' ? '#f6ecd9' : '#7c3aed');
  }, [prefs, systemDark, systemReduce, active?.ageGroup]);

  useEffect(() => {
    setTab('path');
    setScreen(null);
  }, [active?.id]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [tab, screen]);

  // Clique no lembrete push abre em ./#estudar: cai na trilha (lição do dia),
  // mesmo se o app já estava aberto noutra aba/tela.
  useEffect(() => {
    const irEstudar = () => {
      if (window.location.hash === '#estudar') {
        setTab('path');
        setScreen(null);
      }
    };
    irEstudar();
    window.addEventListener('hashchange', irEstudar);
    return () => window.removeEventListener('hashchange', irEstudar);
  }, []);

  const warnings = (
    <>
      {loadWarning && (
        <div className="mx-auto mt-3 flex w-full max-w-5xl items-start gap-3 rounded-2xl border-2 border-amber-300 bg-amber-50 p-4 text-amber-800" role="status">
          <p className="flex-1 font-bold">{loadWarning}</p>
          <button onClick={dismissWarnings} aria-label="Fechar aviso" className="flex min-h-11 min-w-11 items-center justify-center">
            <X className="size-5" />
          </button>
        </div>
      )}
      {saveError && (
        <div className="mx-auto mt-3 flex w-full max-w-5xl items-start gap-3 rounded-2xl border-2 border-rose-300 bg-rose-50 p-4 text-rose-800" role="alert">
          <p className="flex-1 font-bold">{saveError}</p>
          <button onClick={dismissWarnings} aria-label="Fechar aviso de salvamento" className="flex min-h-11 min-w-11 items-center justify-center">
            <X className="size-5" />
          </button>
        </div>
      )}
    </>
  );

  const muteButton = (
    <button
      onClick={() => setMutedSetting(!muted)}
      aria-label={muted ? 'Ligar o som' : 'Desligar o som'}
      aria-pressed={muted}
      className="flex min-h-11 min-w-11 items-center justify-center rounded-xl border-2 border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
    >
      {muted ? <VolumeX className="size-6" /> : <Volume2 className="size-6" />}
    </button>
  );

  if (!active) {
    return (
      <div className="px-4">
        <div className="mx-auto flex w-full max-w-5xl justify-end pt-3">{muteButton}</div>
        {warnings}
        <ProfilesPage />
      </div>
    );
  }

  if (screen?.kind === 'lesson') {
    return (
      <div className="px-4">
        {warnings}
        <LessonV2Page lesson={screen.lesson} practice={screen.practice} onExit={() => setScreen(null)} />
      </div>
    );
  }
  if (screen?.kind === 'bank') {
    return (
      <div className="px-4">
        {warnings}
        <LessonPage levelId={screen.levelId} practice={screen.practice} onExit={() => setScreen(null)} />
      </div>
    );
  }
  if (screen?.kind === 'session') {
    return (
      <div className="px-4">
        {warnings}
        <SessionPage mode={screen.mode} onExit={() => setScreen(null)} />
      </div>
    );
  }

  return (
    <div className="mx-auto flex min-h-dvh w-full max-w-5xl flex-col lg:px-6">
      <header className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b-2 border-slate-200 bg-slate-50/95 px-4 py-3 backdrop-blur">
        <span className="flex items-center gap-2 font-extrabold">
          <Avatar profile={active} size="sm" />
          <span className="hidden sm:inline">{active.name}</span>
          <span className="hidden rounded-full border border-slate-200 bg-white px-2 py-0.5 text-xs font-bold text-slate-400 md:inline">
            v{APP_VERSION}
          </span>
        </span>
        <div className="flex items-center gap-2">
          <StatsBar profile={active} />
          {muteButton}
        </div>
      </header>

      <div className="px-4">{warnings}</div>

      {!active.tutorialSeen && (
        <section className="mx-4 mt-4 rounded-3xl border-2 border-brand-500/40 bg-brand-50 p-5" aria-label="Como funciona">
          <h2 className="mb-2 text-xl font-extrabold text-brand-700">Como funciona 👇</h2>
          <ol className="list-inside list-decimal space-y-1 text-slate-700">
            <li><b>Ouça a historinha</b> primeiro, sem texto.</li>
            <li><b>Pratique</b> com 5 exercícios — errar não trava, a pergunta volta no fim.</li>
            <li><b>Produza</b> sua frase no final usando os blocos aprendidos.</li>
            <li>❤️ Corações são os erros permitidos; voltam com o tempo e com revisão/treino.</li>
            <li>🎯 Meta e missões do dia rendem baús. Tudo fica salvo neste aparelho.</li>
          </ol>
          <button
            onClick={() => updateActive((p) => ({ ...p, tutorialSeen: true }))}
            className="mt-4 min-h-12 rounded-2xl border-2 border-b-4 border-brand-700 bg-brand-600 px-5 font-extrabold uppercase tracking-wide text-white hover:bg-brand-500"
          >
            Entendi, vamos jogar
          </button>
        </section>
      )}

      <main className="flex-1 px-4 py-5 lg:px-0">
        {tab === 'path' && (
          <PathPage
            onStartLesson={(lesson, practice) => setScreen({ kind: 'lesson', lesson, practice })}
            onStartBank={(levelId, practice) => setScreen({ kind: 'bank', levelId, practice })}
            onReview={() => setScreen({ kind: 'session', mode: 'review' })}
            onTraining={() => setScreen({ kind: 'session', mode: 'training' })}
          />
        )}
        {tab === 'ranking' && <LeaderboardPage />}
        {tab === 'profile' && <ProfilePage />}
      </main>

      <nav className="sticky bottom-0 grid grid-cols-3 border-t-2 border-slate-200 bg-white" aria-label="Navegação principal">
        {TABS.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id)}
            aria-current={tab === id ? 'page' : undefined}
            className={`flex min-h-14 flex-col items-center justify-center gap-1 py-2 text-xs font-extrabold uppercase ${
              tab === id ? 'text-brand-600' : 'text-slate-400 hover:text-slate-600'
            }`}
          >
            <Icon className="size-6" />
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
