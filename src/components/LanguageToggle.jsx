import { Languages } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function LanguageToggle() {
  const { language, toggleLanguage, t } = useApp();

  return (
    <button
      type="button"
      onClick={toggleLanguage}
      aria-label="Toggle language"
      className="inline-flex items-center gap-2 rounded-lg border border-blue-800 bg-blue-50 px-3.5 py-2 text-sm font-semibold text-[#000080] transition hover:bg-blue-100 active:scale-[0.98]"
    >
      <Languages className="h-4 w-4 text-[#000080]" />
      <span>{language === 'en' ? 'ಕನ್ನಡ' : t.nav.language}</span>
    </button>
  );
}

