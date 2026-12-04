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
import {OPEN_ENDED_QUESTIONS, QUIZ_QUESTIONS} from '../data/quizData';
import type {CandidateInfo, OptionLetter} from '../types/quiz';

interface QuizViewProps {
  candidate: CandidateInfo;
  answers: Record<number, OptionLetter>;
  openAnswers: Record<string, string>;
  elapsedSeconds: number;
  onSelectAnswer: (questionId: number, letter: OptionLetter) => void;
  onChangeOpenAnswer: (questionId: string, value: string) => void;
  onSubmitQuiz: () => void;
}

function formatTimer(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
}

export const QuizView: React.FC<QuizViewProps> = ({
  candidate,
  answers,
  openAnswers,
  elapsedSeconds,
  onSelectAnswer,
  onChangeOpenAnswer,
  onSubmitQuiz,
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showIncompleteWarning, setShowIncompleteWarning] = useState(false);
  const [isMobileMapOpen, setIsMobileMapOpen] = useState(false);

  const totalQuestions = QUIZ_QUESTIONS.length;
  const personalStepIndex = totalQuestions;
  const isPersonalStep = currentIndex === personalStepIndex;
  const currentQuestion = !isPersonalStep ? QUIZ_QUESTIONS[currentIndex] : null;

  const answeredCount = Object.keys(answers).length;
  const openAnsweredCount = OPEN_ENDED_QUESTIONS.filter(
    (q) => (openAnswers[q.id] ?? '').trim().length > 0
  ).length;

  const unansweredIds = QUIZ_QUESTIONS.filter((q) => !answers[q.id]).map((q) => q.id);
  const isAllQcmAnswered = unansweredIds.length === 0;
  const isAllOpenAnswered = openAnsweredCount === OPEN_ENDED_QUESTIONS.length;
  const isFullyComplete = isAllQcmAnswered && isAllOpenAnswered;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (currentQuestion) {
        const key = e.key.toUpperCase();
        if (key === 'A' || key === '1') onSelectAnswer(currentQuestion.id, 'A');
        else if (key === 'B' || key === '2') onSelectAnswer(currentQuestion.id, 'B');
        else if (key === 'C' || key === '3') onSelectAnswer(currentQuestion.id, 'C');
        else if (key === 'D' || key === '4') onSelectAnswer(currentQuestion.id, 'D');
      }
      if (e.key === 'ArrowRight' && currentIndex < personalStepIndex) {
        setCurrentIndex((prev) => prev + 1);
      } else if (e.key === 'ArrowLeft' && currentIndex > 0) {
        setCurrentIndex((prev) => prev - 1);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentIndex, currentQuestion, onSelectAnswer, personalStepIndex]);

  // Scroll smoothly to top of card when changing question on mobile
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
    if (unansweredIds.length > 0) {
      const idx = QUIZ_QUESTIONS.findIndex((q) => q.id === unansweredIds[0]);
      if (idx !== -1) goToStep(idx);
    } else if (!isAllOpenAnswered) {
      goToStep(personalStepIndex);
    }
    setShowIncompleteWarning(false);
  };

  const totalItems = totalQuestions + OPEN_ENDED_QUESTIONS.length;
  const completedItems = answeredCount + openAnsweredCount;
  const progressPercent = Math.round((completedItems / totalItems) * 100);

  const renderNavigatorGrid = () => (
    <>
      <p className="mt-2.5 text-[11px] font-semibold text-[#5D338D]">Volume 1 (Q1 à Q13)</p>
      <div className="mt-1.5 grid grid-cols-5 gap-1.5">
        {QUIZ_QUESTIONS.filter((q) => q.volume === 1).map((q) => {
          const idx = q.id - 1;
          const isCurrent = idx === currentIndex;
          const isAnswered = Boolean(answers[q.id]);
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => goToStep(idx)}
              aria-label={`Aller à la question ${q.id}${isAnswered ? ' (répondue)' : ''}`}
              className={`flex h-10 items-center justify-center rounded-md border font-mono text-xs font-medium tabular-nums transition-colors lg:h-9 ${
                isCurrent
                  ? 'border-[#5D338D] bg-[#5D338D] text-[#FFA10A]'
                  : isAnswered
                    ? 'border-[#047857]/30 bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]'
                    : 'border-[#E5E0EE] bg-[#FAF9FC] text-[#5E546E] hover:border-[#C5B9D9]'
              }`}
            >
              {q.id}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-[11px] font-semibold text-[#B45309]">Volume 2 (Q14 à Q25)</p>
      <div className="mt-1.5 grid grid-cols-5 gap-1.5">
        {QUIZ_QUESTIONS.filter((q) => q.volume === 2).map((q) => {
          const idx = q.id - 1;
          const isCurrent = idx === currentIndex;
          const isAnswered = Boolean(answers[q.id]);
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => goToStep(idx)}
              aria-label={`Aller à la question ${q.id}${isAnswered ? ' (répondue)' : ''}`}
              className={`flex h-10 items-center justify-center rounded-md border font-mono text-xs font-medium tabular-nums transition-colors lg:h-9 ${
                isCurrent
                  ? 'border-[#5D338D] bg-[#5D338D] text-[#FFA10A]'
                  : isAnswered
                    ? 'border-[#047857]/30 bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]'
                    : 'border-[#E5E0EE] bg-[#FAF9FC] text-[#5E546E] hover:border-[#C5B9D9]'
              }`}
            >
              {q.id}
            </button>
          );
        })}
      </div>

      <p className="mt-4 text-[11px] font-semibold text-[#5E546E]">Étape finale</p>
      <button
        type="button"
        onClick={() => goToStep(personalStepIndex)}
        className={`mt-1.5 flex min-h-[42px] w-full items-center justify-between rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
          isPersonalStep
            ? 'border-[#5D338D] bg-[#5D338D] text-white'
            : isAllOpenAnswered
              ? 'border-[#047857]/30 bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5]'
              : 'border-[#E5E0EE] bg-[#FAF9FC] text-[#3B314C] hover:border-[#C5B9D9]'
        }`}
      >
        <span className="inline-flex items-center gap-2 whitespace-nowrap">
          <FileText className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>Évaluation personnelle</span>
        </span>
        <span className="font-mono tabular-nums">
          {openAnsweredCount}/{OPEN_ENDED_QUESTIONS.length}
        </span>
      </button>

      <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-[#5E546E]">
        <span>Courante : Violet</span>
        <span aria-hidden="true">·</span>
        <span>Répondue : Vert</span>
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
            {currentQuestion ? (
              <div className="flex items-start gap-2">
                <span
                  className={`shrink-0 font-mono font-bold uppercase ${
                    currentQuestion.volume === 1 ? 'text-[#5D338D]' : 'text-[#B45309]'
                  }`}
                >
                  Vol. {currentQuestion.volume}
                </span>
                <span aria-hidden="true">·</span>
                <span className="line-clamp-2 font-semibold text-[#1B1329] sm:line-clamp-none">
                  {currentQuestion.handicapTitle}
                </span>
              </div>
            ) : (
              <>
                <span className="font-mono font-bold text-[#B45309] uppercase">Étape finale</span>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#1B1329]">
                  Évaluation personnelle du berger (2 questions ouvertes)
                </span>
              </>
            )}
          </div>

          <div className="flex w-full items-center justify-between gap-3 pt-1 text-xs text-[#5E546E] sm:w-auto sm:justify-end sm:pt-0">
            <div className="flex items-center gap-3">
              <span className="font-mono tabular-nums">
                QCM : <strong className="text-[#1B1329]">{answeredCount}/{totalQuestions}</strong>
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
            {currentQuestion ? (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#5E546E]">
                  <span className="font-mono font-semibold text-[#5D338D] tabular-nums">
                    Question {currentQuestion.id} sur {totalQuestions}
                  </span>
                  <span className="font-mono tabular-nums">Barème : {currentQuestion.points} points</span>
                </div>

                <h2 className="mt-3.5 font-sans text-base font-semibold leading-snug text-[#1B1329] sm:mt-4 sm:text-xl">
                  {currentQuestion.prompt}
                </h2>

                <div
                  className="mt-5 space-y-2.5 sm:mt-6 sm:space-y-3"
                  role="radiogroup"
                  aria-label={`Options pour la question ${currentQuestion.id}`}
                >
                  {currentQuestion.options.map((option) => {
                    const isSelected = answers[currentQuestion.id] === option.letter;
                    return (
                      <button
                        key={option.letter}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => {
                          onSelectAnswer(currentQuestion.id, option.letter);
                          setShowIncompleteWarning(false);
                        }}
                        className={`flex min-h-[52px] w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-colors focus-visible:ring-2 focus-visible:ring-[#5D338D] focus-visible:outline-none sm:gap-3.5 sm:p-4 ${
                          isSelected
                            ? 'border-[#5D338D] bg-[#5D338D]/[0.06] text-[#1B1329]'
                            : 'border-[#E5E0EE] bg-white text-[#3B314C] hover:border-[#C5B9D9] hover:bg-[#FAF9FC]'
                        }`}
                      >
                        <span
                          className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-semibold transition-colors ${
                            isSelected
                              ? 'border-[#5D338D] bg-[#5D338D] text-[#FFA10A]'
                              : 'border-[#D4CCE0] bg-[#FAF9FC] text-[#5D338D]'
                          }`}
                        >
                          {option.letter}
                        </span>
                        <span className="flex-1 text-sm leading-relaxed sm:text-[15px]">
                          {option.text}
                        </span>
                        {isSelected && (
                          <Check className="mt-1 h-4 w-4 shrink-0 text-[#5D338D]" aria-hidden="true" />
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
                    Évaluation personnelle · Réponses ouvertes
                  </span>
                  <span className="font-mono">Hors barème / 100 · Inclus dans le PDF</span>
                </div>

                <h2 className="mt-3 font-display text-2xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-3xl">
                  Réflexion personnelle du berger
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#5E546E]">
                  Prenez un moment pour formuler votre auto-évaluation à la lumière des 10 handicaps du leader. Vos réponses figureront dans votre rapport PDF final.
                </p>

                <div className="mt-5 space-y-5 sm:mt-6 sm:space-y-6">
                  {OPEN_ENDED_QUESTIONS.map((oq) => {
                    const value = openAnswers[oq.id] ?? '';
                    return (
                      <div key={oq.id} className="rounded-xl border border-[#E5E0EE] bg-[#FAF9FC] p-4 sm:p-5">
                        <div className="text-xs font-semibold text-[#B45309]">{oq.title}</div>
                        <label
                          htmlFor={oq.id}
                          className="mt-1.5 block text-sm font-semibold leading-relaxed text-[#1B1329] sm:text-[15px]"
                        >
                          {oq.prompt}
                        </label>
                        <textarea
                          id={oq.id}
                          rows={4}
                          value={value}
                          onFocus={(e) => {
                            e.currentTarget.scrollIntoView({behavior: 'smooth', block: 'center'});
                          }}
                          onChange={(e) => {
                            onChangeOpenAnswer(oq.id, e.target.value);
                            setShowIncompleteWarning(false);
                          }}
                          placeholder={oq.placeholder}
                          className="mt-3 w-full rounded-lg border border-[#D4CCE0] bg-white px-3.5 py-2.5 text-base leading-relaxed text-[#1B1329] placeholder:text-[#8B809E] focus:border-[#5D338D] focus:ring-2 focus:ring-[#5D338D]/15 focus:outline-none sm:text-sm"
                        />
                        <div className="mt-1.5 text-right font-mono text-[11px] text-[#5E546E] tabular-nums">
                          {value.trim().length} caractères
                        </div>
                      </div>
                    );
                  })}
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
                    {!isAllQcmAnswered && (
                      <div>
                        Il reste <strong className="tabular-nums">{unansweredIds.length}</strong> question
                        {unansweredIds.length > 1 ? 's' : ''} QCM sans réponse (Q
                        {unansweredIds.slice(0, 4).join(', Q')}
                        {unansweredIds.length > 4 ? ` et ${unansweredIds.length - 4} autres` : ''}).
                      </div>
                    )}
                    {!isAllOpenAnswered && (
                      <div>
                        L’évaluation personnelle comporte encore{' '}
                        <strong className="tabular-nums">
                          {OPEN_ENDED_QUESTIONS.length - openAnsweredCount}
                        </strong>{' '}
                        réponse{OPEN_ENDED_QUESTIONS.length - openAnsweredCount > 1 ? 's' : ''} ouverte
                        {OPEN_ENDED_QUESTIONS.length - openAnsweredCount > 1 ? 's' : ''} vide
                        {OPEN_ENDED_QUESTIONS.length - openAnsweredCount > 1 ? 's' : ''}.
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
                    {unansweredIds.length > 0 ? `Aller à Q${unansweredIds[0]}` : 'Compléter'}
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
                <span>Précédente</span>
              </button>

              <div className="flex items-center gap-3">
                {currentIndex < totalQuestions - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToStep(currentIndex + 1)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#5D338D] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4A2673] whitespace-nowrap shrink-0"
                  >
                    <span>Question suivante</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : currentIndex === totalQuestions - 1 ? (
                  <button
                    type="button"
                    onClick={() => goToStep(personalStepIndex)}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#FFA10A] px-5 py-2 text-sm font-bold text-[#1B1329] transition-colors hover:bg-[#E88B00] whitespace-nowrap shrink-0"
                  >
                    <span>Évaluation personnelle</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleFinishClick}
                    className="inline-flex items-center gap-2 rounded-lg bg-[#047857] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap shrink-0"
                  >
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Terminer et calculer la note</span>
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
                <span>Navigation des questions</span>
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
              <span>Terminer l’évaluation</span>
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
            <span>Précédente</span>
          </button>

          {currentIndex < totalQuestions - 1 ? (
            <button
              type="button"
              onClick={() => goToStep(currentIndex + 1)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#5D338D] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#4A2673] whitespace-nowrap"
            >
              <span>Suivante (Q{currentIndex + 2})</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : currentIndex === totalQuestions - 1 ? (
            <button
              type="button"
              onClick={() => goToStep(personalStepIndex)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#FFA10A] px-4 py-2 text-sm font-bold text-[#1B1329] transition-colors hover:bg-[#E88B00] whitespace-nowrap"
            >
              <span>Évaluation personnelle</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <button
              type="button"
              onClick={handleFinishClick}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#047857] px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#065F46] whitespace-nowrap"
            >
              <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              <span>Terminer et noter</span>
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
          aria-label="Sommaire des questions"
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
              <span>Terminer l’évaluation</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
