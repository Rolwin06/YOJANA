import { ShieldCheck } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function About() {
  const { t } = useApp();

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <h1 className="text-3xl font-extrabold text-[#000080]">{t.nav.about} – {t.appName}</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-700">{t.footer.about}</p>

      <div className="mt-8 rounded-2xl border border-slate-200 bg-slate-50 p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-[#138808]" />
          <div>
            <h2 className="text-lg font-bold text-slate-900">Deterministic Eligibility & Official Sources</h2>
            <p className="mt-2 text-base leading-relaxed text-slate-600">
              {t.home.disclaimer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
