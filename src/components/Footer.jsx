import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

export default function Footer() {
  const { t } = useApp();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-700">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <h3 className="text-lg font-bold text-[#000080]">{t.appName}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              {t.footer.about}
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              {t.footer.resources}
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a
                  href="https://www.myscheme.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#138808] hover:underline"
                >
                  <span>myScheme Portal</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://scholarships.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#138808] hover:underline"
                >
                  <span>National Scholarship Portal (NSP)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
              <li>
                <a
                  href="https://www.india.gov.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 hover:text-[#138808] hover:underline"
                >
                  <span>India.gov.in</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              {t.nav.about}
            </h4>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/schemes" className="hover:text-[#138808] hover:underline">
                  {t.nav.explore}
                </Link>
              </li>
              <li>
                <Link to="/eligibility" className="hover:text-[#138808] hover:underline">
                  {t.nav.checkEligibility}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200 pt-6 text-xs text-slate-500">
          <p>{t.footer.disclaimer}</p>
        </div>
      </div>
    </footer>
  );
}
