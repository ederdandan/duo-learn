import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { AppState, Prefs, UserProfile } from '../types';
import { KEY_V2, loadState, mergeStates, parseState, saveState } from './storage';
import { refreshProfile } from '../lib/rules';
import { ensureQuests } from '../lib/quests';
import { initSpeechVoices, setMuted, setPreferredVoice, setVoiceRateMultiplier } from '../lib/speech';
import { setSoundEffects } from '../lib/sounds';

interface Store {
  state: AppState;
  active: UserProfile | null;
  /** Aviso de abertura (migração/dado corrompido preservado). */
  loadWarning: string | null;
  /** Erro ao salvar (mostrado na tela, nunca engolido). */
  saveError: string | null;
  dismissWarnings: () => void;
  setState: (fn: (s: AppState) => AppState) => void;
  addProfile: (p: UserProfile) => void;
  removeProfile: (id: string) => void;
  selectProfile: (id: string | null) => void;
  updateActive: (fn: (p: UserProfile) => UserProfile) => void;
  setMutedSetting: (muted: boolean) => void;
  /** Atualiza preferências do perfil ativo e o espelho do aparelho. */
  updatePrefs: (patch: Partial<Prefs>) => void;
}

const Ctx = createContext<Store | null>(null);

const refreshAll = (s: AppState): AppState => ({
  ...s,
  profiles: s.profiles.map((p) => ensureQuests(refreshProfile(p))),
});

const stamp = (p: UserProfile): UserProfile => ({ ...p, updatedAt: Date.now() });

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [initial] = useState(loadState);
  const [state, setRaw] = useState<AppState>(() => refreshAll(initial.state));
  const [loadWarning, setLoadWarning] = useState<string | null>(initial.warning);
  const [saveError, setSaveError] = useState<string | null>(null);
  const lastSaved = useRef<string>('');

  useEffect(() => {
    setMuted(state.settings.muted);
  }, [state.settings.muted]);

  // Voz/efeitos seguem as preferências do perfil ativo (ou o espelho).
  const activePrefs =
    state.profiles.find((p) => p.id === state.activeProfileId)?.prefs ?? state.settings.prefs;
  useEffect(() => {
    initSpeechVoices(); // lista de vozes carrega cedo, antes da primeira lição
  }, []);

  useEffect(() => {
    setVoiceRateMultiplier(activePrefs.voiceRate);
    setPreferredVoice(activePrefs.voiceURI ?? null);
    setSoundEffects(activePrefs.soundEffects);
  }, [activePrefs.voiceRate, activePrefs.voiceURI, activePrefs.soundEffects]);

  useEffect(() => {
    const serialized = JSON.stringify(state);
    if (serialized === lastSaved.current) return;
    lastSaved.current = serialized;
    setSaveError(saveState(state));
  }, [state]);

  // Duas abas (ou app instalado + navegador): merge por perfil/mais recente,
  // em vez de uma apagar a outra.
  useEffect(() => {
    function onStorage(e: StorageEvent) {
      if (e.key !== KEY_V2 || !e.newValue || e.newValue === lastSaved.current) return;
      try {
        const incoming = parseState(JSON.parse(e.newValue));
        setRaw((s) => refreshAll(mergeStates(s, incoming)));
      } catch {
        // outra aba gravou algo ilegível: mantém o estado atual, não sobrescreve
      }
    }
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
  }, []);

  // Recarga de corações / reset semanal mesmo com o app aberto — sem
  // sobrescrever progresso de outra aba (só refresca perfis locais e o
  // merge do evento storage resolve o resto).
  useEffect(() => {
    const t = setInterval(() => setRaw((s) => refreshAll(s)), 30_000);
    return () => clearInterval(t);
  }, []);

  const setState = useCallback((fn: (s: AppState) => AppState) => setRaw(fn), []);

  const store = useMemo<Store>(() => {
    const active = state.profiles.find((p) => p.id === state.activeProfileId) ?? null;
    return {
      state,
      active,
      loadWarning,
      saveError,
      dismissWarnings: () => {
        setLoadWarning(null);
        setSaveError(null);
      },
      setState,
      addProfile: (p) =>
        setRaw((s) => ({ ...s, profiles: [...s.profiles, ensureQuests(stamp(p))], activeProfileId: p.id })),
      removeProfile: (id) =>
        setRaw((s) => ({
          ...s,
          profiles: s.profiles.filter((p) => p.id !== id),
          activeProfileId: s.activeProfileId === id ? null : s.activeProfileId,
        })),
      selectProfile: (id) => setRaw((s) => refreshAll({ ...s, activeProfileId: id })),
      updateActive: (fn) =>
        setRaw((s) => ({
          ...s,
          profiles: s.profiles.map((p) => (p.id === s.activeProfileId ? ensureQuests(stamp(fn(p))) : p)),
        })),
      setMutedSetting: (muted) =>
        setRaw((s) => ({ ...s, settings: { ...s.settings, muted, prefsUpdatedAt: Date.now() } })),
      updatePrefs: (patch) =>
        setRaw((s) => {
          const now = Date.now();
          const profiles = s.profiles.map((p) =>
            p.id === s.activeProfileId ? stamp({ ...p, prefs: { ...p.prefs, ...patch } }) : p,
          );
          const active = profiles.find((p) => p.id === s.activeProfileId);
          return {
            ...s,
            profiles,
            settings: {
              ...s.settings,
              prefs: active ? active.prefs : { ...s.settings.prefs, ...patch },
              prefsUpdatedAt: now,
            },
          };
        }),
    };
  }, [state, setState, loadWarning, saveError]);

  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore precisa estar dentro de <AppStoreProvider>');
  return s;
}
