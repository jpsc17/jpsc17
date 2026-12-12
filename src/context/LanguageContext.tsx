import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';

export type Language = 'pt' | 'en';

interface LanguageContextValue {
  lang: Language;
  setLang: (next: Language) => void;
  toggleLang: () => void;
}

const STORAGE_KEY = 'portfolio-lang';

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'pt',
  setLang: () => {},
  toggleLang: () => {},
});

function readInitialLanguage(): Language {
  if (typeof window === 'undefined') return 'pt';
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === 'en' || saved === 'pt') {
      return saved;
    }
  } catch {
    // Ignore storage restriction errors
  }
  return 'pt';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  // Inicializa sempre em 'pt' para coincidir com o HTML pré-renderizado antes da hidratação.
  const [lang, setLangState] = useState<Language>('pt');

  useEffect(() => {
    const saved = readInitialLanguage();
    if (saved !== 'pt') {
      setLangState(saved);
    }
  }, []);

  const setLang = (next: Language) => {
    setLangState(next);
    if (typeof window !== 'undefined') {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Ignore storage restriction errors
      }
    }
  };

  const toggleLang = () => {
    setLang(lang === 'pt' ? 'en' : 'pt');
  };

  useEffect(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.lang = lang === 'en' ? 'en' : 'pt-BR';
    document.title =
      lang === 'en'
        ? 'João Paulo Gomes — Full-Stack & Data Developer'
        : 'João Paulo Gomes — Desenvolvedor Full-Stack & Dados';
  }, [lang]);

  return (
    <LanguageContext.Provider value={{ lang, setLang, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
