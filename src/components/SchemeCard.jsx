import { ArrowRight, FileWarning, CheckCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import EligibilityBadge from './EligibilityBadge';

export default function SchemeCard({ scheme, evaluation }) {
  const { language, t } = useApp();

  const missingDocNames = (evaluation?.missingDocs || [])
    .map((docId) => {
      const found = scheme.documents.find((d) => d.id === docId);
      return found ? found.name[language] : docId;
    })
    .filter(Boolean);

  return (
    <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-emerald-300 hover:shadow-md sm:p-6">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
            {t.categories[scheme.category] || scheme.category}
          </span>
          {evaluation && <EligibilityBadge status={evaluation.status} />}
        </div>

        <h3 className="mt-3 text-xl font-bold text-slate-900">
          {scheme.name[language]}
        </h3>

        <p className="mt-2 text-base leading-relaxed text-slate-600">
          {scheme.shortDescription[language]}
        </p>

        {evaluation && (
          <div className="mt-4 rounded-xl bg-slate-50 p-3 text-sm">
            {missingDocNames.length > 0 ? (
              <div className="flex items-start gap-2 text-amber-800">
                <FileWarning className="mt-0.5 h-4 w-4 shrink-0 text-amber-600" />
                <div>
                  <span className="font-semibold">{t.results.missingDocs} </span>
                  <span>{missingDocNames.join(', ')}</span>
                </div>
              </div>
            ) : (
              <div className="flex items-center gap-2 text-emerald-800">
                <CheckCircle className="h-4 w-4 shrink-0 text-emerald-600" />
                <span className="font-medium">{t.results.noMissingDocs}</span>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="mt-5 pt-2">
        <Link
          to={`/schemes/${scheme.id}`}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#138808] px-5 py-3 text-base font-semibold text-white transition hover:bg-green-800 active:scale-[0.99]"
        >
          <span>{t.results.howToApply}</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </div>
  );
}

