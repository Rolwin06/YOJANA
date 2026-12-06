import { createContext, useContext, useState } from 'react';
import translations from '../data/translations.json';

const AppContext = createContext(null);

const INITIAL_ANSWERS = {
  beneficiaryType: '',
  state: '',
  // Student
  educationLevel: '',
  incomeRange: '',
  socialCategory: '',
  // Farmer
  assistanceType: '',
  landOwnership: '',
  landSize: '',
  // Citizen
  ageGroup: '',
  residence: '',
  gender: '',
  // Shared
  documents: [],
};

export function AppProvider({ children }) {
  const [language, setLanguage] = useState(
    () => localStorage.getItem('yojana_lang') || 'en'
  );
  const [answers, setAnswers] = useState(INITIAL_ANSWERS);

  const toggleLanguage = () => {
    setLanguage((prev) => {
      const next = prev === 'en' ? 'kn' : 'en';
      localStorage.setItem('yojana_lang', next);
      return next;
    });
  };

  const resetAnswers = () => {
    setAnswers(INITIAL_ANSWERS);
  };

  const t = translations[language] || translations.en;

  return (
    <AppContext.Provider
      value={{
        language,
        setLanguage,
        toggleLanguage,
        t,
        answers,
        setAnswers,
        resetAnswers,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) {
    throw new Error('useApp must be used inside AppProvider');
  }
  return ctx;
}
