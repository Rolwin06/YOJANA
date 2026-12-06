import { useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import SchemeCard from '../components/SchemeCard';
import { useApp } from '../context/AppContext';
import states from '../data/states.json';
import { getAllSchemes } from '../services/schemeService';

export default function AllSchemes() {
  const { language, t } = useApp();
  const [search, setSearch] = useState('');
  const [beneficiaryFilter, setBeneficiaryFilter] = useState('all');
  const [levelFilter, setLevelFilter] = useState('all');
  const [stateFilter, setStateFilter] = useState('all');

  const schemes = getAllSchemes();

  const filtered = useMemo(() => {
    return schemes.filter((scheme) => {
      const matchesBeneficiary =
        beneficiaryFilter === 'all' || scheme.beneficiaryCategory === beneficiaryFilter;
      const matchesLevel =
        levelFilter === 'all' || scheme.level === levelFilter;
      const matchesState =
        stateFilter === 'all' ||
        (scheme.applicableStates &&
          (scheme.applicableStates.includes('all_india') ||
            scheme.applicableStates.includes(stateFilter)));

      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        scheme.name.en.toLowerCase().includes(q) ||
        scheme.name.kn.toLowerCase().includes(q) ||
        scheme.shortDescription[language].toLowerCase().includes(q) ||
        scheme.department[language].toLowerCase().includes(q);

      return matchesBeneficiary && matchesLevel && matchesState && matchesSearch;
    });
  }, [schemes, beneficiaryFilter, levelFilter, stateFilter, search, language]);

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div>
        <h1 className="text-2xl font-bold text-[#000080] sm:text-3xl">
          {t.explore.title}
        </h1>
        <p className="mt-1 text-base text-slate-600">{t.explore.subtitle}</p>
      </div>

      <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.results.searchPlaceholder}
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-[#000080] focus:outline-none"
          />
        </div>

        <select
          value={beneficiaryFilter}
          onChange={(e) => setBeneficiaryFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#000080] focus:outline-none"
        >
          <option value="all">{t.explore.beneficiaryAll}</option>
          <option value="student">{t.categories.student}</option>
          <option value="farmer">{t.categories.farmer}</option>
          <option value="citizen">{t.categories.citizen}</option>
        </select>

        <select
          value={levelFilter}
          onChange={(e) => setLevelFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#000080] focus:outline-none"
        >
          <option value="all">{t.explore.levelAll}</option>
          <option value="central">{t.explore.levelCentral}</option>
          <option value="state">{t.explore.levelState}</option>
        </select>

        <select
          value={stateFilter}
          onChange={(e) => setStateFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-[#000080] focus:outline-none"
        >
          <option value="all">{t.explore.stateAll}</option>
          {states
            .filter((s) => s.id !== 'all_india')
            .map((s) => (
              <option key={s.id} value={s.id}>
                {s[language]}
              </option>
            ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base text-slate-600">{t.results.noResults}</p>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filtered.map((scheme) => (
            <SchemeCard key={scheme.id} scheme={scheme} />
          ))}
        </div>
      )}
    </div>
  );
}
