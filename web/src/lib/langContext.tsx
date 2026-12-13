import React, { createContext, useContext } from 'react';

export type CourseLang = 'th' | 'en';

const LangContext = createContext<CourseLang>('th');

export const LanguageProvider: React.FC<{ lang: CourseLang; children: React.ReactNode }> = ({
  lang,
  children,
}) => <LangContext.Provider value={lang}>{children}</LangContext.Provider>;

export function useLang(): CourseLang {
  return useContext(LangContext);
}
