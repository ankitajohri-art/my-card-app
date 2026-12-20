import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

export type Lang = 'en' | 'da';

const STORAGE_KEY = 'cardOrigLang';

function readSaved(): Lang {
  try {
    const v = window.localStorage.getItem(STORAGE_KEY);
    return v === 'da' ? 'da' : 'en';
  } catch {
    return 'en';
  }
}

interface LangContextValue {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Number formatted for the current locale, e.g. 40,000 / 40.000 */
  num: (n: number) => string;
  /** Amount in Danish kroner, e.g. "40,000 DKK" / "40.000 kr." */
  kr: (n: number) => string;
}

const LangContext = createContext<LangContextValue | null>(null);

export function LangProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readSaved);

  const setLang = useCallback((l: Lang) => {
    try {
      window.localStorage.setItem(STORAGE_KEY, l);
    } catch {
      /* storage unavailable */
    }
    setLangState(l);
  }, []);

  const value = useMemo<LangContextValue>(() => {
    const isDa = lang === 'da';
    const num = (n: number) => n.toLocaleString(isDa ? 'da-DK' : 'en-US');
    const kr = (n: number) => (isDa ? `${num(n)} kr.` : `${num(n)} DKK`);
    return { lang, setLang, num, kr };
  }, [lang, setLang]);

  return <LangContext.Provider value={value}>{children}</LangContext.Provider>;
}

export function useLang() {
  const ctx = useContext(LangContext);
  if (!ctx) throw new Error('useLang must be used inside <LangProvider>');
  return ctx;
}

/** Pick the dictionary for the current language. */
export function useCopy<T>(dict: Record<Lang, T>): T {
  return dict[useLang().lang];
}
