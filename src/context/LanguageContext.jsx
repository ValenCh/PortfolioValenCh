import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { t as translate } from '../data/t';

const LanguageContext = createContext(null);
const STORAGE_KEY = 'vch-portfolio-lang';

function readStoredLanguage() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === 'es' || stored === 'en') return stored;
  } catch {
    /* localStorage no disponible */
  }
  return null;
}

/**
 * El HTML se prerenderiza en español. El idioma guardado se aplica después
 * de hidratar (en un efecto) para que el primer render del cliente coincida
 * con el del servidor.
 */
export function LanguageProvider({ children, initial = 'es' }) {
  const [language, setLanguageState] = useState(initial);

  useEffect(() => {
    const stored = readStoredLanguage();
    // Sincroniza con una fuente externa (localStorage) una sola vez al montar.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (stored && stored !== initial) setLanguageState(stored);
  }, [initial]);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const setLanguage = useCallback((lang) => {
    const next = lang === 'en' ? 'en' : 'es';
    setLanguageState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* noop */
    }
  }, []);

  const value = useMemo(
    () => ({
      language,
      setLanguage,
      toggleLanguage: () => setLanguage(language === 'es' ? 'en' : 'es'),
      t: (v) => translate(v, language),
    }),
    [language, setLanguage],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage debe usarse dentro de un <LanguageProvider>');
  return ctx;
}
