import {
  AlertTriangle,
  ArrowLeft,
  BookOpenCheck,
  CheckCircle2,
  ExternalLink,
  HelpCircle,
  Info,
  XCircle,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import ApplicationGuide from '../components/ApplicationGuide';
import DocumentChecklist from '../components/DocumentChecklist';
import EligibilityBadge from '../components/EligibilityBadge';
import { useApp } from '../context/AppContext';
import { evaluateScheme } from '../services/eligibilityEngine';
import { getSchemeById } from '../services/schemeService';

const GLOSSARY_TERMS = [
  {
    term: 'FRUITS ID',
    en: 'A unique farmer identification number used by Karnataka’s agriculture-related government services.',
    kn: 'ಕರ್ನಾಟಕದ ಕೃಷಿ ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಸೇವೆಗಳಿಗೆ ಬಳಸುವ ವಿಶಿಷ್ಟ ರೈತ ಗುರುತಿನ ಸಂಖ್ಯೆ.',
  },
  {
    term: 'RTC / Pahani',
    en: 'Record of Rights, Tenancy and Crops — the official land ownership and crop record in Karnataka.',
    kn: 'ಹಕ್ಕು, ಗುತ್ತಿಗೆ ಮತ್ತು ಬೆಳೆಗಳ ದಾಖಲೆ — ಕರ್ನಾಟಕದಲ್ಲಿ ಭೂ ಮಾಲೀಕತ್ವ ಮತ್ತು ಬೆಳೆ ವಿವರ ತೋರಿಸುವ ಅಧಿಕೃತ ದಾಖಲೆ.',
  },
  {
    term: 'eKYC',
    en: 'Electronic Aadhaar verification (via OTP or fingerprint) to confirm your identity.',
    kn: 'ನಿಮ್ಮ ಗುರುತನ್ನು ದೃಢೀಕರಿಸಲು ಆಧಾರ್ ಮೂಲಕ ಮಾಡುವ ಎಲೆಕ್ಟ್ರಾನಿಕ್ ಪರಿಶೀಲನೆ (OTP ಅಥವಾ ಬೆರಳಚ್ಚು).',
  },
  {
    term: 'DBT',
    en: 'Direct Benefit Transfer — government subsidy or support money sent straight to your bank account.',
    kn: 'ನೇರ ನಗದು ವರ್ಗಾವಣೆ — ಸರ್ಕಾರಿ ಸಹಾಯಧನವನ್ನು ನೇರವಾಗಿ ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಜಮಾ ಮಾಡುವ ವಿಧಾನ.',
  },
  {
    term: 'Aadhaar & NPCI Bank Linking',
    en: 'Connecting your Aadhaar number to your bank account in the NPCI mapper so DBT payments do not fail.',
    kn: 'DBT ಹಣ ಸರಿಯಾಗಿ ಬರಲು ನಿಮ್ಮ ಆಧಾರ್ ಸಂಖ್ಯೆಯನ್ನು ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ (NPCI) ಲಿಂಕ್ ಮಾಡುವುದು.',
  },
  {
    term: 'Landholding Records',
    en: 'Official revenue documents showing how much agricultural land you own or cultivate.',
    kn: 'ನೀವು ಎಷ್ಟು ಕೃಷಿ ಭೂಮಿಯನ್ನು ಹೊಂದಿದ್ದೀರಿ ಅಥವಾ ಸಾಗುವಳಿ ಮಾಡುತ್ತಿದ್ದೀರಿ ಎಂದು ತೋರಿಸುವ ಕಂದಾಯ ದಾಖಲೆಗಳು.',
  },
];

export default function SchemeDetails() {
  const { id } = useParams();
  const { language, t, answers } = useApp();
  const scheme = getSchemeById(id);

  if (!scheme) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 text-center">
        <p className="text-lg text-slate-700">{t.common.error}</p>
        <Link
          to="/schemes"
          className="mt-4 inline-block rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white"
        >
          {t.details.backToResults}
        </Link>
      </div>
    );
  }

  const hasAnswers =
    answers.assistanceType ||
    answers.landOwnership ||
    answers.landSize ||
    (answers.documents && answers.documents.length > 0);

  const evaluation = hasAnswers ? evaluateScheme(scheme, answers) : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-10">
      <Link
        to={hasAnswers ? '/results' : '/schemes'}
        className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>{t.details.backToResults}</span>
      </Link>

      {/* Header */}
      <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="rounded-md bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
            {t.categories[scheme.category] || scheme.category}
          </span>
          {evaluation && <EligibilityBadge status={evaluation.status} />}
        </div>
        <h1 className="mt-3 text-2xl font-extrabold text-slate-900 sm:text-3xl">
          {scheme.name[language]}
        </h1>
        <p className="mt-2 text-sm font-medium text-slate-500">
          {scheme.department[language]}
        </p>
      </div>

      <div className="mt-6 space-y-6">
        {/* A. What You Get */}
        <section className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-6">
          <h2 className="text-lg font-bold text-emerald-950">
            {t.details.whatYouGet}
          </h2>
          <p className="mt-2 text-base leading-relaxed text-slate-800">
            {scheme.benefits[language]}
          </p>
        </section>

        {/* B. Why You May Qualify */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">
            {t.details.whyQualify}
          </h2>

          {evaluation && (
            <ul className="mt-4 space-y-2.5">
              {evaluation.conditionChecks.map((check, idx) => {
                const Icon =
                  check.status === 'met'
                    ? CheckCircle2
                    : check.status === 'unmet'
                    ? XCircle
                    : HelpCircle;
                const color =
                  check.status === 'met'
                    ? 'text-emerald-600'
                    : check.status === 'unmet'
                    ? 'text-slate-500'
                    : 'text-amber-600';
                return (
                  <li key={idx} className="flex items-start gap-2.5 text-base text-slate-800">
                    <Icon className={`mt-1 h-5 w-5 shrink-0 ${color}`} />
                    <span>{check.text[language]}</span>
                  </li>
                );
              })}
            </ul>
          )}

          <ul className="mt-4 list-disc space-y-2 pl-5 text-base text-slate-700">
            {scheme.eligibilityConditionsText[language].map((cond, idx) => (
              <li key={idx}>{cond}</li>
            ))}
          </ul>

          {scheme.exclusions?.[language]?.length > 0 && (
            <div className="mt-5 rounded-xl bg-slate-50 p-4">
              <h3 className="text-sm font-bold text-slate-800">
                {t.details.exclusions}
              </h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
                {scheme.exclusions[language].map((ex, idx) => (
                  <li key={idx}>{ex}</li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* C. Documents Required */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-lg font-bold text-slate-900">
            {t.details.docsRequired}
          </h2>
          <DocumentChecklist
            documents={scheme.documents}
            userDocuments={answers.documents}
          />
        </section>

        {/* D. How to Apply – Step by Step */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <ApplicationGuide
            steps={scheme.applicationSteps}
            offlineLocations={scheme.offlineLocations}
          />
        </section>

        {/* E. Explain Difficult Terms */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <BookOpenCheck className="h-5 w-5 text-emerald-600" />
            <span>{t.details.explainTerms}</span>
          </h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            {GLOSSARY_TERMS.map((item) => (
              <div
                key={item.term}
                className="rounded-xl border border-slate-200 bg-slate-50 p-4"
              >
                <h3 className="text-sm font-bold text-emerald-900">{item.term}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {item[language]}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* F. Common Mistakes to Avoid */}
        <section className="rounded-2xl border border-amber-200 bg-amber-50/50 p-6">
          <h2 className="flex items-center gap-2 text-lg font-bold text-amber-950">
            <AlertTriangle className="h-5 w-5 text-amber-600" />
            <span>{t.details.commonMistakes}</span>
          </h2>
          <ul className="mt-3 list-disc space-y-2 pl-5 text-base text-amber-950">
            {scheme.commonMistakes[language].map((m, idx) => (
              <li key={idx}>{m}</li>
            ))}
          </ul>
        </section>

        {/* G. Official Information */}
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="flex items-center gap-2 text-lg font-bold text-slate-900">
            <Info className="h-5 w-5 text-emerald-600" />
            <span>{t.details.officialInfo}</span>
          </h2>
          <dl className="mt-4 space-y-3 text-sm sm:text-base">
            <div>
              <dt className="font-semibold text-slate-700">{t.details.department}</dt>
              <dd className="text-slate-600">{scheme.department[language]}</dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-700">{t.details.officialPortal}</dt>
              <dd>
                <a
                  href={scheme.officialPortal}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 break-all font-medium text-emerald-700 hover:underline"
                >
                  <span>{scheme.officialPortal}</span>
                  <ExternalLink className="h-4 w-4" />
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-semibold text-slate-700">{t.details.lastVerified}</dt>
              <dd className="text-slate-600">{scheme.lastVerified}</dd>
            </div>
            <div>
              <dd className="text-slate-600">{scheme.contactInfo[language]}</dd>
            </div>
          </dl>
        </section>
      </div>
    </div>
  );
}

