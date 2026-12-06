import FarmerQuestionnaire from '../components/FarmerQuestionnaire';
import { useApp } from '../context/AppContext';

export default function Eligibility() {
  const { t } = useApp();

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-8 text-center">
        <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
          {t.questionnaire.title}
        </h1>
        <p className="mt-2 text-base text-slate-600">
          {t.questionnaire.subtitle}
        </p>
      </div>

      <FarmerQuestionnaire />
    </div>
  );
}

