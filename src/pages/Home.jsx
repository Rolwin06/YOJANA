import { CheckCircle2, ClipboardList, FileText, GraduationCap, Sprout, Users } from 'lucide-react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import { useApp } from '../context/AppContext';

export default function Home() {
  const { t, setAnswers } = useApp();

  const categories = [
    {
      id: 'student',
      Icon: GraduationCap,
      title: t.home.studentTitle,
      desc: t.home.studentDesc,
      color: 'bg-blue-50 text-[#000080] border-blue-200',
    },
    {
      id: 'farmer',
      Icon: Sprout,
      title: t.home.farmerTitle,
      desc: t.home.farmerDesc,
      color: 'bg-green-50 text-[#138808] border-green-200',
    },
    {
      id: 'citizen',
      Icon: Users,
      title: t.home.citizenTitle,
      desc: t.home.citizenDesc,
      color: 'bg-orange-50 text-orange-800 border-orange-200',
    },
  ];

  const steps = [
    { Icon: ClipboardList, title: t.home.step1Title, desc: t.home.step1Desc },
    { Icon: CheckCircle2, title: t.home.step2Title, desc: t.home.step2Desc },
    { Icon: FileText, title: t.home.step3Title, desc: t.home.step3Desc },
    { Icon: Sprout, title: t.home.step4Title, desc: t.home.step4Desc },
  ];

  return (
    <div>
      <HeroSection />

      {/* Beneficiary Categories */}
      <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-6 sm:grid-cols-3">
          {categories.map(({ id, Icon, title, desc, color }) => (
            <Link
              key={id}
              to="/eligibility"
              onClick={() => setAnswers((prev) => ({ ...prev, beneficiaryType: id }))}
              className="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:border-[#138808] hover:shadow-md"
            >
              <div className={`inline-flex h-12 w-12 items-center justify-center rounded-xl border ${color}`}>
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-xl font-bold text-slate-900 group-hover:text-[#000080]">
                {title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-slate-600">{desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section className="border-t border-slate-100 bg-slate-50/70 px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center text-2xl font-bold text-[#000080] sm:text-3xl">
            {t.home.howItWorksTitle}
          </h2>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map(({ Icon, title, desc }, idx) => (
              <div
                key={idx}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-[#138808]">
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-slate-900">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
