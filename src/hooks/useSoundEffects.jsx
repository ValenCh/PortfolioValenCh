import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';

// Sonido de clic de la v2: un micro-tono cálido generado con Web Audio
// (sin archivos de audio). La preferencia de silencio se guarda en el navegador.
const SoundContext = createContext(null);
const STORAGE_KEY = 'vch-portfolio-muted';

export function SoundProvider({ children }) {
  const audioCtxRef = useRef(null);
  // El prerender asume sonido activo; la preferencia guardada se aplica al montar.
  const [muted, setMuted] = useState(false);

  useEffect(() => {
    try {
      // Sincroniza con localStorage una sola vez al montar.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      if (window.localStorage.getItem(STORAGE_KEY) === '1') setMuted(true);
    } catch {
      /* localStorage no disponible */
    }
  }, []);

  const ensureContext = useCallback(() => {
    if (!audioCtxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return null;
      audioCtxRef.current = new AudioCtx();
    }
    if (audioCtxRef.current.state === 'suspended') audioCtxRef.current.resume();
    return audioCtxRef.current;
  }, []);

  /* Onda senoidal que cae de 300 Hz a 80 Hz en 25 ms, con ganancia exponencial. */
  const playClick = useCallback(() => {
    if (muted) return;
    const ctx = ensureContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const duration = 0.025;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(300, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + duration);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.22, now + 0.004);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + duration + 0.01);
  }, [ensureContext, muted]);

  const toggleMuted = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? '1' : '0');
      } catch {
        /* noop */
      }
      return next;
    });
  }, []);

  const value = useMemo(() => ({ playClick, muted, toggleMuted }), [playClick, muted, toggleMuted]);
  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSoundEffects() {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error('useSoundEffects debe usarse dentro de un <SoundProvider>');
  return ctx;
}
