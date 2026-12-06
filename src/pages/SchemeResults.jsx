import { useMemo, useState } from 'react';
import { ArrowLeft, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import SchemeCard from '../components/SchemeCard';
import { useApp } from '../context/AppContext';
import { ELIGIBILITY_STATUS, evaluateAllSchemes } from '../services/eligibilityEngine';
import { getAllSchemes } from '../services/schemeService';

export default function SchemeResults() {
  const { language, t, answers } = useApp();
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState(
    answers.assistanceType && answers.assistanceType !== 'all'
      ? answers.assistanceType
      : 'all'
  );
  const [sortBy, setSortBy] = useState('eligibility');
  const [showNonMatching, setShowNonMatching] = useState(false);

  const schemes = getAllSchemes();

  const evaluated = useMemo(
    () => evaluateAllSchemes(schemes, answers),
    [schemes, answers]
  );

  const filtered = useMemo(() => {
    let list = evaluated.filter((item) => {
      if (!showNonMatching && item.status === ELIGIBILITY_STATUS.NOT_MATCHING) {
        return false;
      }
      const matchesCat =
        categoryFilter === 'all' || item.scheme.category === categoryFilter;
      const q = search.toLowerCase();
      const matchesSearch =
        !q ||
        item.scheme.name.en.toLowerCase().includes(q) ||
        item.scheme.name.kn.toLowerCase().includes(q) ||
        item.scheme.shortDescription[language].toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });

    if (sortBy === 'name') {
      list = [...list].sort((a, b) =>
        a.scheme.name[language].localeCompare(b.scheme.name[language])
      );
    }
    return list;
  }, [evaluated, categoryFilter, search, sortBy, language, showNonMatching]);

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 sm:text-3xl">
            {t.results.title}
          </h1>
          <p className="mt-1 text-base text-slate-600">{t.results.subtitle}</p>
        </div>
        <Link
          to="/eligibility"
          className="inline-flex items-center gap-2 self-start rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.results.editAnswers}</span>
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="mt-6 grid gap-3 rounded-2xl border border-slate-200 bg-slate-50 p-4 sm:grid-cols-3">
        <div className="relative">
          <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t.results.searchPlaceholder}
            className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-9 pr-3 text-sm focus:border-emerald-600 focus:outline-none"
          />
        </div>

        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-emerald-600 focus:outline-none"
        >
          <option value="all">{t.results.filterAll}</option>
          {Object.entries(t.categories).map(([key, label]) => (
            <option key={key} value={key}>
              {label}
            </option>
          ))}
        </select>

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-sm focus:border-blue-800 focus:outline-none"
        >
          <option value="eligibility">
            {t.results.sortBy}: {t.results.sortEligibility}
          </option>
          <option value="name">
            {t.results.sortBy}: {t.results.sortName}
          </option>
        </select>
      </div>

      <div className="mt-3 flex items-center justify-end">
        <label className="inline-flex cursor-pointer items-center gap-2 text-sm text-slate-700">
          <input
            type="checkbox"
            checked={showNonMatching}
            onChange={(e) => setShowNonMatching(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-green-700 focus:ring-green-600"
          />
          <span>{t.results.showAllToggle}</span>
        </label>
      </div>

      {/* Results Grid */}
      {filtered.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-10 text-center">
          <p className="text-base text-slate-600">{t.results.noResults}</p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setCategoryFilter('all');
            }}
            className="mt-4 rounded-xl bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700"
          >
            {t.results.clearFilters}
          </button>
        </div>
      ) : (
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {filtered.map((item) => (
            <SchemeCard
              key={item.scheme.id}
              scheme={item.scheme}
              evaluation={item}
            />
          ))}
        </div>
      )}
    </div>
  );
}

