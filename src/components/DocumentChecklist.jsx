import { AlertCircle, CheckCircle2, HelpCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function DocumentChecklist({ documents, userDocuments = [] }) {
  const { language, t } = useApp();
  const hasUnknown = userDocuments.includes('unknown_docs');

  return (
    <ul className="space-y-3">
      {documents.map((doc) => {
        const isAvailable = !hasUnknown && userDocuments.includes(doc.id);
        const isConditional = doc.type === 'conditional';

        let badgeClass = 'bg-amber-50 text-amber-800 border-amber-200';
        let badgeText = t.details.docNeeded;
        let Icon = AlertCircle;
        let iconColor = 'text-amber-600';

        if (isAvailable) {
          badgeClass = 'bg-emerald-50 text-emerald-800 border-emerald-200';
          badgeText = t.details.docAvailable;
          Icon = CheckCircle2;
          iconColor = 'text-emerald-600';
        } else if (isConditional) {
          badgeClass = 'bg-slate-100 text-slate-700 border-slate-200';
          badgeText = t.details.docConditional;
          Icon = HelpCircle;
          iconColor = 'text-slate-500';
        }

        return (
          <li
            key={doc.id}
            className="flex flex-col justify-between gap-2 rounded-xl border border-slate-200 bg-white p-3.5 sm:flex-row sm:items-center"
          >
            <div className="flex items-center gap-3">
              <Icon className={`h-5 w-5 shrink-0 ${iconColor}`} />
              <span className="text-base font-medium text-slate-800">
                {doc.name[language]}
              </span>
            </div>
            <span
              className={`inline-block self-start rounded-lg border px-2.5 py-1 text-xs font-semibold sm:self-auto ${badgeClass}`}
            >
              {badgeText}
            </span>
          </li>
        );
      })}
    </ul>
  );
}

