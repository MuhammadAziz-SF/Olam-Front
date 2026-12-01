import { useEffect, type ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import type { Language } from '../types';
import { LanguageContext } from './language-context';

export function LanguageProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const language: Language = new URLSearchParams(location.search).get('lang') === 'uz' ? 'uz' : 'ru';

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  const t = (ru: string, uz: string) => {
    return language === 'ru' ? ru : uz;
  };

  const setLanguage = (lang: Language) => {
    const search = new URLSearchParams(location.search);
    if (lang === 'uz') search.set('lang', 'uz');
    else search.delete('lang');
    navigate({ pathname: location.pathname, search: search.toString(), hash: location.hash });
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}
