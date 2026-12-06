import { useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, RotateCcw, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import states from '../data/states.json';

export default function FarmerQuestionnaire() {
  const { language, t, answers, setAnswers, resetAnswers } = useApp();
  const [stepIdx, setStepIdx] = useState(0);
  const [stateQuery, setStateQuery] = useState('');
  const navigate = useNavigate();

  const steps = useMemo(() => {
    const base = ['beneficiary', 'state'];
    if (answers.beneficiaryType === 'student') {
      return [...base, 'stu_edu', 'stu_income', 'stu_cat', 'docs', 'summary'];
    }
    if (answers.beneficiaryType === 'farmer') {
      return [...base, 'farm_assist', 'farm_land', 'farm_size', 'docs', 'summary'];
    }
    if (answers.beneficiaryType === 'citizen') {
      return [...base, 'cit_age', 'cit_res', 'cit_income', 'cit_gender', 'docs', 'summary'];
    }
    return [...base, 'docs', 'summary'];
  }, [answers.beneficiaryType]);

  const currentStep = steps[stepIdx] || 'beneficiary';
  const totalQuestionSteps = steps.length - 1;

  const goNext = () => setStepIdx((i) => Math.min(steps.length - 1, i + 1));
  const goBack = () => setStepIdx((i) => Math.max(0, i - 1));

  const handleSingleSelect = (field, value) => {
    setAnswers((prev) => ({ ...prev, [field]: value }));
    goNext();
  };

  const handleDocToggle = (docId) => {
    setAnswers((prev) => {
      const current = prev.documents || [];
      if (docId === 'unknown_docs') {
        return {
          ...prev,
          documents: current.includes('unknown_docs') ? [] : ['unknown_docs'],
        };
      }
      const withoutUnknown = current.filter((d) => d !== 'unknown_docs');
      if (withoutUnknown.includes(docId)) {
        return { ...prev, documents: withoutUnknown.filter((d) => d !== docId) };
      }
      return { ...prev, documents: [...withoutUnknown, docId] };
    });
  };

  const handleRestart = () => {
    resetAnswers();
    setStateQuery('');
    setStepIdx(0);
  };

  const filteredStates = states.filter(
    (s) =>
      s.en.toLowerCase().includes(stateQuery.toLowerCase()) ||
      s.kn.includes(stateQuery)
  );

  const selectedStateObj = states.find((s) => s.id === answers.state);

  const optionBtnClass = (isSelected) =>
    `flex w-full items-center justify-between rounded-xl border-2 px-5 py-4 text-left text-base font-medium transition sm:text-lg ${
      isSelected
        ? 'border-[#138808] bg-green-50 text-green-950'
        : 'border-slate-200 bg-white text-slate-800 hover:border-orange-400 hover:bg-orange-50/40'
    }`;

  return (
    <div className="mx-auto max-w-2xl rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
      <div className="mb-6 flex items-center justify-between">
        <span className="text-sm font-semibold text-[#000080]">
          {currentStep !== 'summary'
            ? t.questionnaire.questionOf
                .replace('{current}', stepIdx + 1)
                .replace('{total}', totalQuestionSteps)
            : t.questionnaire.summaryTitle}
        </span>
        <button
          type="button"
          onClick={handleRestart}
          className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-slate-600 transition hover:bg-slate-100"
        >
          <RotateCcw className="h-4 w-4" />
          <span>{t.questionnaire.restart}</span>
        </button>
      </div>

      <div className="mb-8 h-2 w-full overflow-hidden rounded-full bg-slate-100">
        <div
          className="h-full rounded-full bg-[#138808] transition-all duration-300"
          style={{ width: `${Math.min(((stepIdx + 1) / steps.length) * 100, 100)}%` }}
        />
      </div>

      {currentStep === 'beneficiary' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.q0.question}
          </h2>
          <div className="space-y-3 pt-2">
            {Object.entries(t.questionnaire.q0.options).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSingleSelect('beneficiaryType', key)}
                className={optionBtnClass(answers.beneficiaryType === key)}
              >
                <span>{label}</span>
                {answers.beneficiaryType === key && <Check className="h-5 w-5 text-[#138808]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 'state' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.stateQ.question}
          </h2>
          <p className="text-sm text-slate-600">{t.questionnaire.stateQ.hint}</p>
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 h-5 w-5 text-slate-400" />
            <input
              type="text"
              value={stateQuery}
              onChange={(e) => setStateQuery(e.target.value)}
              placeholder={t.questionnaire.searchState}
              className="w-full rounded-xl border-2 border-slate-200 py-3 pl-11 pr-4 text-base focus:border-[#000080] focus:outline-none"
            />
          </div>
          <div className="max-h-64 space-y-1.5 overflow-y-auto rounded-xl border border-slate-200 p-2">
            {filteredStates.length === 0 ? (
              <p className="p-4 text-center text-sm text-slate-500">
                {t.questionnaire.noStateFound}
              </p>
            ) : (
              filteredStates.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleSingleSelect('state', s.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-4 py-2.5 text-left text-base transition ${
                    answers.state === s.id
                      ? 'bg-green-50 font-semibold text-green-900'
                      : 'text-slate-800 hover:bg-slate-50'
                  }`}
                >
                  <span>{s[language]}</span>
                  {answers.state === s.id && <Check className="h-5 w-5 text-[#138808]" />}
                </button>
              ))
            )}
          </div>
        </div>
      )}

      {currentStep === 'stu_edu' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.student.eduQuestion}
          </h2>
          <div className="space-y-3 pt-2">
            {Object.entries(t.questionnaire.student.eduOptions).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSingleSelect('educationLevel', key)}
                className={optionBtnClass(answers.educationLevel === key)}
              >
                <span>{label}</span>
                {answers.educationLevel === key && <Check className="h-5 w-5 text-[#138808]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 'stu_income' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.student.incomeQuestion}
          </h2>
          <div className="space-y-3 pt-2">
            {Object.entries(t.questionnaire.student.incomeOptions).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSingleSelect('incomeRange', key)}
                className={optionBtnClass(answers.incomeRange === key)}
              >
                <span>{label}</span>
                {answers.incomeRange === key && <Check className="h-5 w-5 text-[#138808]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 'stu_cat' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.student.catQuestion}
          </h2>
          <div className="space-y-3 pt-2">
            {Object.entries(t.questionnaire.student.catOptions).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSingleSelect('socialCategory', key)}
                className={optionBtnClass(answers.socialCategory === key)}
              >
                <span>{label}</span>
                {answers.socialCategory === key && <Check className="h-5 w-5 text-[#138808]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 'farm_assist' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.farmer.assistQuestion}
          </h2>
          <div className="space-y-3 pt-2">
            {Object.entries(t.questionnaire.farmer.assistOptions).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSingleSelect('assistanceType', key)}
                className={optionBtnClass(answers.assistanceType === key)}
              >
                <span>{label}</span>
                {answers.assistanceType === key && <Check className="h-5 w-5 text-[#138808]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 'farm_land' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.farmer.landQuestion}
          </h2>
          <div className="space-y-3 pt-2">
            {Object.entries(t.questionnaire.farmer.landOptions).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSingleSelect('landOwnership', key)}
                className={optionBtnClass(answers.landOwnership === key)}
              >
                <span>{label}</span>
                {answers.landOwnership === key && <Check className="h-5 w-5 text-[#138808]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 'farm_size' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.farmer.sizeQuestion}
          </h2>
          <div className="space-y-3 pt-2">
            {Object.entries(t.questionnaire.farmer.sizeOptions).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSingleSelect('landSize', key)}
                className={optionBtnClass(answers.landSize === key)}
              >
                <span>{label}</span>
                {answers.landSize === key && <Check className="h-5 w-5 text-[#138808]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 'cit_age' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.citizen.ageQuestion}
          </h2>
          <div className="space-y-3 pt-2">
            {Object.entries(t.questionnaire.citizen.ageOptions).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSingleSelect('ageGroup', key)}
                className={optionBtnClass(answers.ageGroup === key)}
              >
                <span>{label}</span>
                {answers.ageGroup === key && <Check className="h-5 w-5 text-[#138808]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 'cit_res' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.citizen.residenceQuestion}
          </h2>
          <div className="space-y-3 pt-2">
            {Object.entries(t.questionnaire.citizen.residenceOptions).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSingleSelect('residence', key)}
                className={optionBtnClass(answers.residence === key)}
              >
                <span>{label}</span>
                {answers.residence === key && <Check className="h-5 w-5 text-[#138808]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 'cit_income' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.citizen.incomeQuestion}
          </h2>
          <div className="space-y-3 pt-2">
            {Object.entries(t.questionnaire.citizen.incomeOptions).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSingleSelect('incomeRange', key)}
                className={optionBtnClass(answers.incomeRange === key)}
              >
                <span>{label}</span>
                {answers.incomeRange === key && <Check className="h-5 w-5 text-[#138808]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 'cit_gender' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.citizen.genderQuestion}
          </h2>
          <div className="space-y-3 pt-2">
            {Object.entries(t.questionnaire.citizen.genderOptions).map(([key, label]) => (
              <button
                key={key}
                type="button"
                onClick={() => handleSingleSelect('gender', key)}
                className={optionBtnClass(answers.gender === key)}
              >
                <span>{label}</span>
                {answers.gender === key && <Check className="h-5 w-5 text-[#138808]" />}
              </button>
            ))}
          </div>
        </div>
      )}

      {currentStep === 'docs' && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold text-[#000080] sm:text-2xl">
            {t.questionnaire.docs.question}
          </h2>
          <p className="text-sm text-slate-600">{t.questionnaire.docs.hint}</p>
          <div className="space-y-2.5 pt-2">
            {Object.entries(t.questionnaire.docs.options).map(([key, label]) => {
              const selected = (answers.documents || []).includes(key);
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => handleDocToggle(key)}
                  className={optionBtnClass(selected)}
                >
                  <span>{label}</span>
                  <span
                    className={`flex h-6 w-6 items-center justify-center rounded-md border ${
                      selected
                        ? 'border-[#138808] bg-[#138808] text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {selected && <Check className="h-4 w-4" />}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {currentStep === 'summary' && (
        <div className="space-y-5">
          <p className="text-base text-slate-600">{t.questionnaire.summarySubtitle}</p>

          <div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-slate-50">
            <div className="p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                {t.questionnaire.q0.question}
              </p>
              <p className="mt-1 text-base font-medium text-slate-900">
                {answers.beneficiaryType
                  ? t.questionnaire.q0.options[answers.beneficiaryType]
                  : t.questionnaire.notSelected}
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                {t.questionnaire.stateQ.question}
              </p>
              <p className="mt-1 text-base font-medium text-slate-900">
                {selectedStateObj ? selectedStateObj[language] : t.questionnaire.notSelected}
              </p>
            </div>
            <div className="p-4">
              <p className="text-xs font-semibold uppercase text-slate-500">
                {t.questionnaire.docs.question}
              </p>
              <p className="mt-1 text-base font-medium text-slate-900">
                {answers.documents?.length > 0
                  ? answers.documents.map((id) => t.questionnaire.docs.options[id]).join(', ')
                  : t.questionnaire.notSelected}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('/results')}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#FF9933] px-6 py-4 text-lg font-bold text-slate-950 shadow-sm transition hover:bg-orange-500"
          >
            <span>{t.questionnaire.findSchemes}</span>
            <ArrowRight className="h-5 w-5" />
          </button>
        </div>
      )}

      <div className="mt-8 flex items-center justify-between border-t border-slate-100 pt-5">
        <button
          type="button"
          onClick={goBack}
          disabled={stepIdx === 0}
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700 transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.questionnaire.back}</span>
        </button>

        {currentStep !== 'summary' && (
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={goNext}
              className="rounded-xl px-4 py-2.5 text-sm font-semibold text-slate-600 transition hover:bg-slate-100"
            >
              {t.questionnaire.skip}
            </button>
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#138808] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-green-800"
            >
              <span>{t.questionnaire.next}</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
