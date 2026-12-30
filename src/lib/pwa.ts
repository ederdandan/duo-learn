import { useEffect, useState } from 'react';

// Instalação do app (PWA): registra o service worker e guarda o convite
// "Adicionar à tela inicial" que o navegador oferece.

interface InstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

let deferred: InstallPromptEvent | null = null;
let registration: ServiceWorkerRegistration | null = null;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

export function setupPwa() {
  // O evento pode chegar antes do React montar, então ouvimos desde o início.
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferred = e as InstallPromptEvent;
    notify();
  });
  window.addEventListener('appinstalled', () => {
    deferred = null;
    notify();
  });
  if (import.meta.env.PROD && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js')
        .then((reg) => {
          registration = reg;
        })
        .catch(() => {
          // sem service worker o app continua funcionando, só não fica offline
        });
    });
  }
}

export const isStandalone = () =>
  window.matchMedia?.('(display-mode: standalone)').matches ||
  (navigator as Navigator & { standalone?: boolean }).standalone === true;

export const isIos = () => /iphone|ipad|ipod/i.test(navigator.userAgent);

/** Estado da instalação: 'installed' | 'available' (botão) | 'ios' (instruções) | 'unavailable'. */
export function useInstall() {
  const [, force] = useState(0);
  useEffect(() => {
    const l = () => force((n) => n + 1);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);

  const status = isStandalone() ? 'installed' : deferred ? 'available' : isIos() ? 'ios' : 'unavailable';

  async function install() {
    if (!deferred) return false;
    await deferred.prompt();
    const { outcome } = await deferred.userChoice;
    deferred = null;
    notify();
    return outcome === 'accepted';
  }

  return { status, install } as const;
}

/** Botão "buscar atualização": pede ao SW para conferir versão nova e recarrega se houver. */
export async function checkForUpdate(): Promise<'updated' | 'current' | 'unavailable'> {
  if (!('serviceWorker' in navigator)) return 'unavailable';
  try {
    const reg = registration ?? (await navigator.serviceWorker.getRegistration());
    if (!reg) return 'unavailable';
    const before = reg.active;
    await reg.update();
    if (reg.installing || reg.waiting || (reg.active && reg.active !== before)) {
      // Nova versão assumindo: recarrega uma vez para não misturar velha/nova.
      window.location.reload();
      return 'updated';
    }
    return 'current';
  } catch {
    return 'unavailable';
  }
}
