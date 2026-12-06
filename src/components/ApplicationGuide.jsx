import { Building2, CheckSquare } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function ApplicationGuide({ steps, offlineLocations }) {
  const { language, t } = useApp();

  return (
    <div className="space-y-6">
      <div>
        <h3 className="flex items-center gap-2 text-lg font-bold text-slate-900">
          <CheckSquare className="h-5 w-5 text-emerald-600" />
          <span>{t.details.howToApplyTitle}</span>
        </h3>
        <ol className="mt-4 space-y-3">
          {steps[language].map((step, idx) => (
            <li
              key={idx}
              className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-slate-50/70 p-4"
            >
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-emerald-600 text-sm font-bold text-white">
                {idx + 1}
              </span>
              <p className="text-base leading-relaxed text-slate-800">{step}</p>
            </li>
          ))}
        </ol>
      </div>

      {offlineLocations && offlineLocations[language]?.length > 0 && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50/50 p-4">
          <h4 className="flex items-center gap-2 text-base font-bold text-emerald-900">
            <Building2 className="h-5 w-5 text-emerald-700" />
            <span>{t.details.offlineCentres}</span>
          </h4>
          <ul className="mt-2.5 flex flex-wrap gap-2">
            {offlineLocations[language].map((loc, idx) => (
              <li
                key={idx}
                className="rounded-lg border border-emerald-200 bg-white px-3 py-1.5 text-sm font-medium text-emerald-900"
              >
                {loc}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

