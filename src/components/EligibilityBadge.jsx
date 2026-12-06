import { AlertCircle, CheckCircle2, HelpCircle, XCircle } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { ELIGIBILITY_STATUS } from '../services/eligibilityEngine';

export default function EligibilityBadge({ status }) {
  const { t } = useApp();

  const config = {
    [ELIGIBILITY_STATUS.LIKELY_ELIGIBLE]: {
      label: t.eligibility.likely_eligible,
      classes: 'bg-emerald-50 text-emerald-800 border-emerald-200',
      Icon: CheckCircle2,
      iconClass: 'text-emerald-600',
    },
    [ELIGIBILITY_STATUS.POTENTIALLY_ELIGIBLE]: {
      label: t.eligibility.potentially_eligible,
      classes: 'bg-amber-50 text-amber-800 border-amber-200',
      Icon: AlertCircle,
      iconClass: 'text-amber-600',
    },
    [ELIGIBILITY_STATUS.NEEDS_VERIFICATION]: {
      label: t.eligibility.needs_verification,
      classes: 'bg-slate-100 text-slate-800 border-slate-300',
      Icon: HelpCircle,
      iconClass: 'text-slate-600',
    },
    [ELIGIBILITY_STATUS.NOT_MATCHING]: {
      label: t.eligibility.not_matching,
      classes: 'bg-slate-50 text-slate-600 border-slate-200',
      Icon: XCircle,
      iconClass: 'text-slate-500',
    },
  };

  const current = config[status] || config[ELIGIBILITY_STATUS.NEEDS_VERIFICATION];
  const Icon = current.Icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-semibold sm:text-sm ${current.classes}`}
    >
      <Icon className={`h-4 w-4 shrink-0 ${current.iconClass}`} />
      <span>{current.label}</span>
    </span>
  );
}

