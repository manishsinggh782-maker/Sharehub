'use client';

import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import {
  isSupportedLang,
  UI_COPY,
  type SupportedLang,
  type UiCopy,
} from '@/lib/i18n';

interface LanguageContextValue {
  lang: SupportedLang;
  setLang: (next: SupportedLang) => void;
  t: UiCopy;
}

const STORAGE_KEY = 'sharetara_lang';

const LanguageContext = createContext<LanguageContextValue>({
  lang: 'en',
  setLang: () => {},
  t: UI_COPY.en,
});

export function LanguageProvider({
  children,
  initialLang = 'en',
}: {
  children: React.ReactNode;
  initialLang?: SupportedLang;
}) {
  const pathname = usePathname();
  const [lang, setLangState] = useState<SupportedLang>(initialLang);

  useEffect(() => {
    Promise.resolve().then(() => {
      try {
        const pathSeg = (pathname || window.location.pathname).split('/')[1]?.toLowerCase();
        if (isSupportedLang(pathSeg)) {
          setLangState(pathSeg);
          localStorage.setItem(STORAGE_KEY, pathSeg);
          document.documentElement.lang = pathSeg;
          return;
        }

        const params = new URLSearchParams(window.location.search);
        const queryLang = params.get('lang')?.toLowerCase();
        if (isSupportedLang(queryLang)) {
          setLangState(queryLang);
          localStorage.setItem(STORAGE_KEY, queryLang);
          document.documentElement.lang = queryLang;
          return;
        }

        const stored = localStorage.getItem(STORAGE_KEY)?.toLowerCase();
        if (isSupportedLang(stored) && pathname === '/') {
          setLangState(stored);
          document.documentElement.lang = stored;
          return;
        }

        setLangState(initialLang);
        document.documentElement.lang = initialLang;
      } catch {
        document.documentElement.lang = initialLang;
      }
    });
  }, [initialLang, pathname]);

  const setLang = useCallback((next: SupportedLang) => {
    setLangState(next);
    try {
      localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.lang = next;
    } catch {
      // Ignore storage failures
    }
  }, []);

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: UI_COPY[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
