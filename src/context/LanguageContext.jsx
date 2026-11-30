import { createContext, useContext, useState } from 'react';

const LanguageContext = createContext({ lang: 'en', toggleLang: () => { }, t: (en) => en });

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState('en');

  const toggleLang = () => setLang((prev) => (prev === 'en' ? 'mr' : 'en'));
  const t = (en, mr) => (lang === 'mr' && mr ? mr : en);

  return (
    <LanguageContext.Provider value={{ lang, toggleLang, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  return useContext(LanguageContext);
}

