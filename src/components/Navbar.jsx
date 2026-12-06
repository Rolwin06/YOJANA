import { useState } from 'react';
import { Menu, Sprout, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import LanguageToggle from './LanguageToggle';

export default function Navbar() {
  const { t } = useApp();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = (path) =>
    `rounded-lg px-3 py-2 text-sm font-medium transition ${
      location.pathname === path
        ? 'bg-blue-50 text-[#000080] font-semibold border border-blue-200'
        : 'text-slate-700 hover:bg-orange-50 hover:text-orange-700'
    }`;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="flex h-1.5 w-full">
        <div className="flex-1 bg-[#FF9933]" />
        <div className="flex-1 bg-white" />
        <div className="flex-1 bg-[#138808]" />
      </div>

      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#138808] text-white shadow-sm">
            <Sprout className="h-6 w-6" />
          </div>
          <span className="text-lg font-bold tracking-tight text-[#000080]">
            {t.appName}
          </span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          <Link to="/" className={linkClass('/')}>
            {t.nav.home}
          </Link>
          <Link to="/schemes" className={linkClass('/schemes')}>
            {t.nav.explore}
          </Link>
          <Link to="/eligibility" className={linkClass('/eligibility')}>
            {t.nav.checkEligibility}
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <LanguageToggle />
          <Link
            to="/eligibility"
            className="hidden rounded-lg bg-[#FF9933] px-4 py-2 text-sm font-bold text-slate-950 transition hover:bg-orange-500 sm:inline-flex"
          >
            {t.nav.getStarted}
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-label="Toggle menu"
            className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-100 bg-white px-4 py-3 md:hidden">
          <div className="flex flex-col space-y-1">
            <Link to="/" onClick={() => setMenuOpen(false)} className={linkClass('/')}>
              {t.nav.home}
            </Link>
            <Link to="/schemes" onClick={() => setMenuOpen(false)} className={linkClass('/schemes')}>
              {t.nav.explore}
            </Link>
            <Link to="/eligibility" onClick={() => setMenuOpen(false)} className={linkClass('/eligibility')}>
              {t.nav.checkEligibility}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
