import React, {useEffect, useState} from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  FileText,
  LayoutGrid,
  X,
} from 'lucide-react';
import {
  ASSESSMENT_AXES,
  ASSESSMENT_CRITERIA,
  QUIZ_META,
  RATING_SCALE,
} from '../data/quizData';
import type {CandidateInfo, PastoralPlan2027, RatingValue} from '../types/quiz';

interface QuizViewProps {
  candidate: CandidateInfo;
  ratings: Record<number, RatingValue>;
  plan2027: PastoralPlan2027;
  elapsedSeconds: number;
  onSelectRating: (criterionId: number, value: RatingValue) => void;
  onChangePlan2027: (field: keyof PastoralPlan2027, value: string) => void;
  onSubmitQuiz: () => void;
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export const QuizView: React.FC<QuizViewProps> = ({
  candidate,
  ratings,
  plan2027,
  elapsedSeconds,
  onSelectRating,
  onChangePlan2027,
  onSubmitQuiz,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showIncompleteWarning, setShowIncompleteWarning] = useState(false);
  const [isMobileMapOpen, setIsMobileMapOpen] = useState(false);

  const totalCriteria = ASSESSMENT_CRITERIA.length;
  const planStepIndex = totalCriteria;
  const isPlanStep = currentIndex === planStepIndex;
  const currentCriterion = !isPlanStep ? ASSESSMENT_CRITERIA[currentIndex] : null;

  const unratedCriteria = ASSESSMENT_CRITERIA.filter((c) => ratings[c.id] === undefined);
  const ratedCount = totalCriteria - unratedCriteria.length;
  const isAllCriteriaRated = unratedCriteria.length === 0;

  const hasTestimony = plan2027.testimonyAnswer.trim().length > 0;
  const hasHandicaps =
    plan2027.handicap1.trim().length > 0 || plan2027.handicap2.trim().length > 0;
  const hasResolutions =
    plan2027.resolution1.trim().length > 0 ||
    plan2027.resolution2.trim().length > 0 ||
    plan2027.resolution3.trim().length > 0;
  const isPlanStarted = hasTestimony && hasHandicaps && hasResolutions;
  const isFullyComplete = isAllCriteriaRated && isPlanStarted;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (currentCriterion) {
        if (e.key === '0') onSelectRating(currentCriterion.id, 0);
        else if (e.key === '1') onSelectRating(currentCriterion.id, 1);
        else if (e.key === '2') onSelectRating(currentCriterion.id, 2);
        else if (e.key === '3') onSelectRating(currentCriterion.id, 3);
        else if (e.key === '4') onSelectRating(currentCriterion.id, 4);
      }
      if (e.key === 'ArrowRight' && currentIndex < planStepIndex) {
        setCurrentIndex((prev) => prev + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, currentCriterion, onSelectRating, planStepIndex]);

  const goToStep = (nextIndex: number) => {
    setCurrentIndex(nextIndex);
    setIsMobileMapOpen(false);
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      window.scrollTo({top: 0, behavior: 'smooth'});
    }
  };

  const handleFinishClick = () => {
    setIsMobileMapOpen(false);
    if (!isFullyComplete) {
      setShowIncompleteWarning(true);
      return;
    }
    onSubmitQuiz();
  };

  const jumpToFirstMissing = () => {
    if (unratedCriteria.length > 0) {
      const idx = ASSESSMENT_CRITERIA.findIndex((c) => c.id === unratedCriteria[0].id);
      if (idx !== -1) goToStep(idx);
    } else {
      goToStep(planStepIndex);
    }
    setShowIncompleteWarning(false);
  };

  const completedSteps = ratedCount + (isPlanStarted ? 1 : 0);
  const progressPercent = Math.round((completedSteps / (totalCriteria + 1)) * 100);

  const renderNavigatorGrid = () => (
    <>
      <div className="mt-2.5 space-y-3">
        {ASSESSMENT_AXES.map((axe) => (
          <div key={axe.id}>
            <p className="text-[11px] font-semibold text-[#5D338D]">{axe.shortTitle}</p>
            <div className="mt-1 grid grid-cols-5 gap-1.5">
              {axe.criterionIds.map((cId) => {
                const idx = cId - 1;
                const isCurrent = idx === currentIndex;
                const score = ratings[cId];
                const isRated = score !== undefined;
                return (
                  <button
                    key={cId}
                    type="button"
                    onClick={() => goToStep(idx)}
                    aria-label={`Critère C${cId}${isRated ? ` (noté ${score} sur 4)` : ' (à noter)'}`}
                    className={`flex h-10 items-center justify-center rounded-md border font-mono text-[11px] font-medium tabular-nums transition-colors lg:h-9 ${
                      isCurrent
                        ? 'border-[#5D338D] bg-[#5D338D] text-[#FFA10A]'
                        : isRated
                          ? 'border-[#047857]/30 bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]'
                          : 'border-[#E5E0EE] bg-[#FAF9FC] text-[#5E546E] hover:border-[#C5B9D9]'
                    }`}
                  >
                    {isRated ? `C${cId}:${score}` : `C${cId}`}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-4 text-[11px] font-semibold text-[#5E546E]">Étape finale</p>
      <button
        type="button"
        onClick={() => goToStep(planStepIndex)}
        className={`mt-1.5 flex min-h-[42px] w-full items-center justify-between rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
          isPlanStep
            ? 'border-[#5D338D] bg-[#5D338D] text-white'
            : isPlanStarted
              ? 'border-[#047857]/30 bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]'
              : 'border-[#E5E0EE] bg-[#FAF9FC] text-[#3B314C] hover:border-[#C5B9D9]'
        }`}
      >
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Témoignage &amp; Plan 2027</span>
        </span>
        <span className="font-mono text-[11px]">
          {isPlanStarted ? 'Complet' : 'À remplir'}
        </span>
      </button>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#5E546E]">
        <span>Courant : Violet</span>
        <span aria-hidden="true">·</span>
        <span>Noté : Vert</span>
        <span aria-hidden="true">·</span>
        <span>À faire : Neutre</span>
      </div>
    </>
  );

  return (
    <div className="mx-auto max-w-6xl px-4 pt-4 pb-24 sm:px-6 sm:pt-6 lg:px-8 lg:py-8">
      {/* Top Workspace Progress Header */}
      <div className="mb-4 rounded-xl border border-[#E5E0EE] bg-white p-3.5 sm:mb-6 sm:p-4 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5E546E]">
            {currentCriterion ? (
              <div className="flex flex-col gap-0.5 sm:flex-row sm:items-center sm:gap-2">
                <span className="font-mono font-bold text-[#5D338D] uppercase">
                  {currentCriterion.axeTitle}
                </span>
                <span className="hidden sm:inline" aria-hidden="true">
                  ·
                </span>
                <span className="text-[11px] font-medium text-[#B45309] sm:text-xs">
                  {currentCriterion.handicapRef}
                </span>
              </div>
            ) : (
              <>
                <span className="font-mono font-bold text-[#B45309] uppercase">Étape finale</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#1B1329]">
                  Réflexion Ouverte &amp; Plan d’Action Pastoral 2027
                </span>
              </>
            )}
          </div>

          <div className="flex w-full items-center justify-between gap-3 pt-1 text-xs text-[#5E546E] sm:w-auto sm:justify-end sm:pt-0">
            <div className="flex items-center gap-3">
              <span className="font-mono tabular-nums">
                Critères : <strong className="text-[#1B1329]">{ratedCount}/{totalCriteria}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">
                Temps : <strong className="text-[#1B1329]">{formatTimer(elapsedSeconds)}</strong>
              </span>
            </div>

            <button
              type="button"
              onClick={() => setIsMobileMapOpen(true)}
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[#D4CCE0] bg-[#FAF9FC] px-2.5 py-1 text-xs font-semibold text-[#5D338D] hover:bg-[#F3EFF8] lg:hidden whitespace-nowrap shrink-0"
            >
              <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Sommaire</span>
            </button>
          </div>
        </div>

        <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[#ECE8F4]">
          <div
            className="h-full origin-left bg-gradient-to-r from-[#5D338D] to-[#FFA10A] transition-transform duration-200 ease-out"
            style={{transform: `scaleX(${progressPercent / 100})`}}
          />
        </div>
      </div>

      {/* Main 2-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12">
        {/* Left/Center Stage */}
        <div className="lg:col-span-8">
          <div className="rounded-xl border border-[#E5E0EE] bg-white p-5 sm:p-8">
            {currentCriterion ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E546E]">
                  <span className="font-mono font-semibold text-[#5D338D] tabular-nums">
                    Critère {currentCriterion.code} sur {totalCriteria}
                  </span>
                  <span className="font-mono tabular-nums">Notation honnête : 0 à 4 pts</span>
                </div>

                <h2 className="mt-3.5 font-sans text-lg font-bold leading-snug text-[#1B1329] sm:mt-4 sm:text-xl">
                  {currentCriterion.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#3B314C] sm:text-base">
                  {currentCriterion.description}
                </p>

                <div
                  className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3"
                  role="radiogroup"
                  aria-label={`Note sur 4 pour le critère ${currentCriterion.code}`}
                >
                  {RATING_SCALE.map((scaleItem) => {
                    const isSelected = ratings[currentCriterion.id] === scaleItem.value;
                    return (
                      <button
                        key={scaleItem.value}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => {
                          onSelectRating(currentCriterion.id, scaleItem.value);
                          setShowIncompleteWarning(false);
                        }}
                        className={`flex min-h-[54px] w-full items-center gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:ring-2 focus-visible:ring-[#5D338D] focus-visible:outline-none sm:gap-4 sm:p-4 ${
                          isSelected
                            ? 'border-[#5D338D] bg-[#5D338D]/[0.06] text-[#1B1329]'
                            : 'border-[#E5E0EE] bg-white text-[#3B314C] hover:border-[#C5B9D9] hover:bg-[#FAF9FC]'
                        }`}
                      >
                        <span
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-md border font-mono text-sm font-bold transition-colors ${
                            isSelected
                              ? 'border-[#5D338D] bg-[#5D338D] text-[#FFA10A]'
                              : 'border-[#D4CCE0] bg-[#FAF9FC] text-[#5D338D]'
                          }`}
                        >
                          {scaleItem.value}
                        </span>
                        <div className="min-w-0 flex-1">
                          <div className="text-sm font-semibold text-[#1B1329] sm:text-[15px]">
                            {scaleItem.label}
                          </div>
                          <div className="text-xs text-[#5E546E]">{scaleItem.descriptor}</div>
                        </div>
                        {isSelected && (
                          <Check className="h-4 w-4 shrink-0 text-[#5D338D]" aria-hidden="true" />
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E546E]">
                  <span className="font-mono font-semibold text-[#5D338D]">
                    Réflexion &amp; Projection 2027
                  </span>
                  <span className="font-mono">Inclus intégralement dans le PDF</span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-3xl">
                  Témoignage &amp; Plan d’Action Pastoral 2027
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[#5E546E]">
                  Formulez devant Dieu votre regard sur votre témoignage actuel et vos engagements concrets pour l’année 2027.
                </p>

                <div className="mt-5 space-y-5 sm:mt-6 sm:space-y-6">
                  {/* Question de Réflexion Ouverte */}
                  <div className="rounded-xl border border-[#E5E0EE] bg-[#FAF9FC] p-4 sm:p-5">
                    <div className="text-xs font-semibold text-[#B45309]">
                      Question de Réflexion Ouverte (Témoignage &amp; Impact)
                    </div>
                    <label
                      htmlFor="testimonyAnswer"
                      className="mt-1.5 block text-sm font-semibold leading-relaxed text-[#1B1329] sm:text-[15px]"
                    >
                      {QUIZ_META.openQuestionPrompt}
                    </label>
                    <textarea
                      id="testimonyAnswer"
                      rows={4}
                      value={plan2027.testimonyAnswer}
                      onFocus={(e) => {
                        e.currentTarget.scrollIntoView({behavior: 'smooth', block: 'center'});
                      }}
                      onChange={(e) => {
                        onChangePlan2027('testimonyAnswer', e.target.value);
                        setShowIncompleteWarning(false);
                      }}
                      placeholder="Exprimez sincèrement ce que les brebis, les collègues et les responsables témoignent de votre vie et de votre service..."
                      className="mt-3 w-full rounded-lg border border-[#D4CCE0] bg-white px-3.5 py-2.5 text-base leading-relaxed text-[#1B1329] placeholder:text-[#8B809E] focus:border-[#5D338D] focus:ring-2 focus:ring-[#5D338D]/15 focus:outline-none sm:text-sm"
                    />
                  </div>

                  {/* 1. Mes 2 handicaps majeurs */}
                  <div className="rounded-xl border border-[#E5E0EE] bg-[#FAF9FC] p-4 sm:p-5">
                    <div className="text-xs font-semibold text-[#5D338D] uppercase">
                      1. Mes 2 handicaps majeurs identifiés en cette fin d’année
                    </div>
                    <div className="mt-3 space-y-3">
                      <input
                        type="text"
                        aria-label="Premier handicap majeur identifié"
                        value={plan2027.handicap1}
                        onFocus={(e) => {
                          e.currentTarget.scrollIntoView({behavior: 'smooth', block: 'center'});
                        }}
                        onChange={(e) => {
                          onChangePlan2027('handicap1', e.target.value);
                          setShowIncompleteWarning(false);
                        }}
                        placeholder="Handicap majeur 1..."
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CCE0] bg-white px-3.5 py-2 text-base text-[#1B1329] placeholder:text-[#8B809E] focus:border-[#5D338D] focus:ring-2 focus:ring-[#5D338D]/15 focus:outline-none sm:text-sm"
                      />
                      <input
                        type="text"
                        aria-label="Deuxième handicap majeur identifié"
                        value={plan2027.handicap2}
                        onFocus={(e) => {
                          e.currentTarget.scrollIntoView({behavior: 'smooth', block: 'center'});
                        }}
                        onChange={(e) => {
                          onChangePlan2027('handicap2', e.target.value);
                          setShowIncompleteWarning(false);
                        }}
                        placeholder="Handicap majeur 2..."
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CCE0] bg-white px-3.5 py-2 text-base text-[#1B1329] placeholder:text-[#8B809E] focus:border-[#5D338D] focus:ring-2 focus:ring-[#5D338D]/15 focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* 2. Mes 3 résolutions concrètes pour 2027 */}
                  <div className="rounded-xl border border-[#E5E0EE] bg-[#FAF9FC] p-4 sm:p-5">
                    <div className="text-xs font-semibold text-[#5D338D] uppercase">
                      2. Mes 3 résolutions concrètes devant Dieu pour 2027
                    </div>
                    <div className="mt-3 space-y-3">
                      <input
                        type="text"
                        aria-label="Première résolution concrète pour 2027"
                        value={plan2027.resolution1}
                        onFocus={(e) => {
                          e.currentTarget.scrollIntoView({behavior: 'smooth', block: 'center'});
                        }}
                        onChange={(e) => {
                          onChangePlan2027('resolution1', e.target.value);
                          setShowIncompleteWarning(false);
                        }}
                        placeholder="1. Résolution concrète..."
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CCE0] bg-white px-3.5 py-2 text-base text-[#1B1329] placeholder:text-[#8B809E] focus:border-[#5D338D] focus:ring-2 focus:ring-[#5D338D]/15 focus:outline-none sm:text-sm"
                      />
                      <input
                        type="text"
                        aria-label="Deuxième résolution concrète pour 2027"
                        value={plan2027.resolution2}
                        onFocus={(e) => {
                          e.currentTarget.scrollIntoView({behavior: 'smooth', block: 'center'});
                        }}
                        onChange={(e) => {
                          onChangePlan2027('resolution2', e.target.value);
                          setShowIncompleteWarning(false);
                        }}
                        placeholder="2. Résolution concrète..."
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CCE0] bg-white px-3.5 py-2 text-base text-[#1B1329] placeholder:text-[#8B809E] focus:border-[#5D338D] focus:ring-2 focus:ring-[#5D338D]/15 focus:outline-none sm:text-sm"
                      />
                      <input
                        type="text"
                        aria-label="Troisième résolution concrète pour 2027"
                        value={plan2027.resolution3}
                        onFocus={(e) => {
                          e.currentTarget.scrollIntoView({behavior: 'smooth', block: 'center'});
                        }}
                        onChange={(e) => {
                          onChangePlan2027('resolution3', e.target.value);
                          setShowIncompleteWarning(false);
                        }}
                        placeholder="3. Résolution concrète..."
                        className="min-h-[44px] w-full rounded-lg border border-[#D4CCE0] bg-white px-3.5 py-2 text-base text-[#1B1329] placeholder:text-[#8B809E] focus:border-[#5D338D] focus:ring-2 focus:ring-[#5D338D]/15 focus:outline-none sm:text-sm"
                      />
                    </div>
                  </div>

                  {/* 3. Engagement de redevabilité & suivi pastoral */}
                  <div className="rounded-xl border border-[#E5E0EE] bg-[#FAF9FC] p-4 sm:p-5">
                    <div className="text-xs font-semibold text-[#5D338D] uppercase">
                      3. Engagement de redevabilité &amp; suivi pastoral
                    </div>
                    <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="mentorName"
                          className="block text-xs font-medium text-[#3B314C]"
                        >
                          Père / Mentor de suivi
                        </label>
                        <input
                          id="mentorName"
                          type="text"
                          value={plan2027.mentorName}
                          onFocus={(e) => {
                            e.currentTarget.scrollIntoView({behavior: 'smooth', block: 'center'});
                          }}
                          onChange={(e) => onChangePlan2027('mentorName', e.target.value)}
                          placeholder="Ex. : Ps Paul..."
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4CCE0] bg-white px-3.5 py-2 text-base text-[#1B1329] placeholder:text-[#8B809E] focus:border-[#5D338D] focus:ring-2 focus:ring-[#5D338D]/15 focus:outline-none sm:text-sm"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="reevaluationDate"
                          className="block text-xs font-medium text-[#3B314C]"
                        >
                          Date de réévaluation
                        </label>
                        <input
                          id="reevaluationDate"
                          type="text"
                          value={plan2027.reevaluationDate}
                          onFocus={(e) => {
                            e.currentTarget.scrollIntoView({behavior: 'smooth', block: 'center'});
                          }}
                          onChange={(e) => onChangePlan2027('reevaluationDate', e.target.value)}
                          placeholder="Ex. : Mars 2027"
                          className="mt-1 min-h-[44px] w-full rounded-lg border border-[#D4CCE0] bg-white px-3.5 py-2 text-base text-[#1B1329] placeholder:text-[#8B809E] focus:border-[#5D338D] focus:ring-2 focus:ring-[#5D338D]/15 focus:outline-none sm:text-sm"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </>
            )}

            {showIncompleteWarning && !isFullyComplete && (
              <div
                role="alert"
                className="mt-6 flex flex-col justify-between gap-3 rounded-lg border border-[#FFA10A]/60 bg-[#FFF8EB] p-4 sm:flex-row sm:items-center"
              >
                <div className="flex items-start gap-2.5 text-xs text-[#7C3A00]">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                  <div className="space-y-0.5">
                    {!isAllCriteriaRated && (
                      <div>
                        Il reste <strong className="tabular-nums">{unratedCriteria.length}</strong>{' '}
                        critère{unratedCriteria.length > 1 ? 's' : ''} sans note (
                        {unratedCriteria
                          .slice(0, 4)
                          .map((c) => c.code)
                          .join(', ')}
                        {unratedCriteria.length > 4
                          ? ` et ${unratedCriteria.length - 4} autres`
                          : ''}
                        ).
                      </div>
                    )}
                    {!isPlanStarted && (
                      <div>
                        La section Témoignage &amp; Plan d’Action 2027 n’est pas encore complète.
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={jumpToFirstMissing}
                    className="min-h-[38px] rounded-md border border-[#B45309]/40 bg-white px-3 py-1.5 text-xs font-semibold text-[#7C3A00] hover:bg-[#FEF3C7] whitespace-nowrap shrink-0"
                  >
                    {unratedCriteria.length > 0
                      ? `Aller à ${unratedCriteria[0].code}`
                      : 'Compléter le Plan 2027'}
                  </button>
                  <button
                    type="button"
                    onClick={onSubmitQuiz}
                    className="min-h-[38px] rounded-md bg-[#FFA10A] px-3 py-1.5 text-xs font-bold text-[#1B1329] hover:bg-[#E88B00] whitespace-nowrap shrink-0"
                  >
                    Valider quand même
                  </button>
                </div>
              </div>
            )}

            {/* Desktop Navigation Footer */}
            <div className="mt-8 hidden items-center justify-between gap-3 border-t border-[#E5E0EE] pt-5 lg:flex">
              <button
                type="button"
                onClick={() => goToStep(Math.max(0, currentIndex - 1))}
                disabled={currentIndex === 0}
                className="inline-flex items-center gap-2 rounded-lg border border-[#D4CCE0] bg-white px-4 py-2 text-sm font-medium text-[#3B314C] transition-colors hover:bg-[#FAF9FC] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Précédent</span>
              </button>

              <div className="flex items-center gap-3">
                {currentIndex < totalCriteria - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToStep(currentIndex + 1)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#5D338D] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4A2673] whitespace-nowrap shrink-0"
                  >
                    <span>Critère suivant (C{currentIndex + 2})</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : currentIndex === totalCriteria - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToStep(planStepIndex)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FFA10A] px-5 py-2 text-sm font-bold text-[#1B1329] transition-colors hover:bg-[#E88B00] whitespace-nowrap shrink-0"
                  >
                    <span>Témoignage &amp; Plan 2027</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinishClick}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#047857] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap shrink-0"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Terminer et calculer le bilan</span>
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Desktop Right Sidebar */}
        <aside className="hidden space-y-4 lg:col-span-4 lg:block">
          <div className="rounded-xl border border-[#E5E0EE] bg-white p-5">
            <div className="text-xs font-medium text-[#5E546E]">Berger évalué</div>
            <div className="mt-1 truncate text-base font-semibold text-[#1B1329]">
              {candidate.fullName}
            </div>

            <div className="mt-5 border-t border-[#E5E0EE] pt-4">
              <div className="flex items-center justify-between text-xs font-semibold text-[#1B1329]">
                <span>Navigation par pilier</span>
                <span className="font-mono text-[#5D338D] tabular-nums">{progressPercent} %</span>
              </div>
              {renderNavigatorGrid()}
            </div>

            <button
              type="button"
              onClick={handleFinishClick}
              className={`mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                isFullyComplete
                  ? 'bg-[#047857] text-white hover:bg-[#065F46]'
                  : 'border border-[#D4CCE0] bg-[#FAF9FC] text-[#3B314C] hover:bg-[#F3EFF8]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Terminer l’auto-évaluation</span>
            </button>
          </div>
        </aside>
      </div>

      {/* Mobile Sticky Thumb-Zone Action Bar (< 1024px) */}
      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-[#E5E0EE] bg-white/95 px-4 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] backdrop-blur-xs lg:hidden">
        <div className="mx-auto flex max-w-2xl items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => goToStep(Math.max(0, currentIndex - 1))}
            disabled={currentIndex === 0}
            className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-[#D4CCE0] bg-white px-3.5 py-2 text-xs font-semibold text-[#3B314C] transition-colors hover:bg-[#FAF9FC] disabled:cursor-not-allowed disabled:opacity-40 whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Précédent</span>
          </button>

          {currentIndex < totalCriteria - 1 ? (
            <button
              type="button"
              onClick={() => goToStep(currentIndex + 1)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#5D338D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4A2673] whitespace-nowrap"
            >
              <span>Suivant (C{currentIndex + 2})</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : currentIndex === totalCriteria - 1 ? (
            <button
              type="button"
              onClick={() => goToStep(planStepIndex)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#FFA10A] px-4 py-2 text-sm font-bold text-[#1B1329] transition-colors hover:bg-[#E88B00] whitespace-nowrap"
            >
              <span>Témoignage &amp; Plan 2027</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinishClick}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#047857] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Terminer et calculer</span>
            </button>
          )}
        </div>
      </div>

      {/* Mobile Bottom Sheet Question Navigator */}
      {isMobileMapOpen && (
        <div
          className="fixed inset-0 z-50 flex items-end bg-[#1B1329]/50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Sommaire des critères"
          onClick={() => setIsMobileMapOpen(false)}
        >
          <div
            className="max-h-[85vh] w-full overflow-y-auto rounded-t-2xl bg-white p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#E5E0EE] pb-3">
              <div>
                <div className="text-xs font-medium text-[#5E546E]">Berger : {candidate.fullName}</div>
                <div className="mt-0.5 text-sm font-bold text-[#5D338D]">
                  Navigation ({progressPercent} % complété)
                </div>
              </div>
              <button
                type="button"
                onClick={() => setIsMobileMapOpen(false)}
                aria-label="Fermer le sommaire"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5E0EE] text-[#5E546E] hover:bg-[#FAF9FC]"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-3">{renderNavigatorGrid()}</div>

            <button
              type="button"
              onClick={handleFinishClick}
              className={`mt-5 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold transition-colors whitespace-nowrap ${
                isFullyComplete
                  ? 'bg-[#047857] text-white hover:bg-[#065F46]'
                  : 'border border-[#D4CCE0] bg-[#FAF9FC] text-[#3B314C] hover:bg-[#F3EFF8]'
              }`}
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Terminer l’auto-évaluation</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
