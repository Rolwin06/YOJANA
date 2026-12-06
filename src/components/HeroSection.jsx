import { ArrowRight, BookOpen, ShieldAlert } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function HeroSection() {
  const { t } = useApp();

  return (
    <section className="bg-gradient-to-b from-orange-50/50 via-white to-green-50/30 px-4 py-10 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-[#000080] sm:text-5xl">
          {t.home.headline}
        </h1>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            to="/eligibility"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF9933] px-7 py-4 text-lg font-bold text-slate-950 shadow-sm transition hover:bg-orange-500 active:scale-[0.99] sm:w-auto"
          >
            <span>{t.home.ctaCheck}</span>
            <ArrowRight className="h-5 w-5" />
          </Link>

          <Link
            to="/schemes"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl border-2 border-[#138808] bg-white px-7 py-4 text-lg font-bold text-[#138808] transition hover:bg-green-50 active:scale-[0.99] sm:w-auto"
          >
            <BookOpen className="h-5 w-5" />
            <span>{t.home.ctaBrowse}</span>
          </Link>
        </div>

        <div className="mx-auto mt-8 flex max-w-2xl items-start gap-3 rounded-xl border border-amber-200 bg-amber-50/80 p-4 text-left text-sm text-amber-900">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" />
          <p>{t.home.disclaimer}</p>
        </div>
      </div>
    </section>
  );
}
