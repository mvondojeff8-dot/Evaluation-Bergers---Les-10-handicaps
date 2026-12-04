import {useCallback, useEffect, useState} from 'react';
import {QuizView} from './components/QuizView';
import {ResultsView} from './components/ResultsView';
import {WelcomeView} from './components/WelcomeView';
import {computeEvaluationResult} from './data/quizData';
import type {
  CandidateInfo,
  EvaluationResult,
  PastoralPlan2027,
  RatingValue,
} from './types/quiz';
import {generateEvaluationPdf} from './utils/pdfReport';

type AppStage = 'welcome' | 'quiz' | 'results';

const ICC_LOGO_SRC = '/assets/aistudio/logoicc2_71d98b5d.png';

const DEFAULT_CANDIDATE: CandidateInfo = {
  fullName: '',
  autoDownloadPdf: true,
};

const DEFAULT_PLAN_2027: PastoralPlan2027 = {
  testimonyAnswer: '',
  handicap1: '',
  handicap2: '',
  resolution1: '',
  resolution2: '',
  resolution3: '',
  mentorName: '',
  reevaluationDate: '',
};

export default function App() {
  const [stage, setStage] = useState<AppStage>('welcome');
  const [candidate, setCandidate] = useState<CandidateInfo>(DEFAULT_CANDIDATE);
  const [ratings, setRatings] = useState<Record<number, RatingValue>>({});
  const [plan2027, setPlan2027] = useState<PastoralPlan2027>(DEFAULT_PLAN_2027);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [result, setResult] = useState<EvaluationResult | null>(null);
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    if (stage !== 'quiz') return;
    const intervalId = window.setInterval(() => {
      setElapsedSeconds((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, [stage]);

  const handleStartEvaluation = (nextCandidate: CandidateInfo) => {
    setCandidate(nextCandidate);
    setRatings({});
    setPlan2027(DEFAULT_PLAN_2027);
    setElapsedSeconds(0);
    setResult(null);
    setStage('quiz');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleSelectRating = useCallback((criterionId: number, value: RatingValue) => {
    setRatings((prev) => ({...prev, [criterionId]: value}));
  }, []);

  const handleChangePlan2027 = useCallback((field: keyof PastoralPlan2027, value: string) => {
    setPlan2027((prev) => ({...prev, [field]: value}));
  }, []);

  const handleSubmitQuiz = () => {
    const computed = computeEvaluationResult(candidate, ratings, plan2027, elapsedSeconds);
    setResult(computed);
    setStage('results');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handleRestartForNewUser = () => {
    setCandidate(DEFAULT_CANDIDATE);
    setRatings({});
    setPlan2027(DEFAULT_PLAN_2027);
    setElapsedSeconds(0);
    setResult(null);
    setStage('welcome');
    window.scrollTo({top: 0, behavior: 'smooth'});
  };

  const handlePrimaryHeaderAction = () => {
    if (stage === 'results' && result) {
      generateEvaluationPdf(result);
    } else if (stage === 'quiz') {
      handleRestartForNewUser();
    } else {
      const form = document.getElementById('welcome-form') as HTMLFormElement | null;
      const input = document.getElementById('fullName') as HTMLInputElement | null;
      if (input && input.value.trim().length >= 2 && form) {
        form.requestSubmit();
      } else {
        input?.scrollIntoView({behavior: 'smooth', block: 'center'});
        input?.focus();
      }
    }
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F6F5F9] text-[#1B1329]">
      {/* Clean Single-Action Header */}
      <header className="border-b border-[#E5E0EE] bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:gap-8 sm:px-6 sm:py-3.5 lg:px-8">
          <button
            type="button"
            onClick={handleRestartForNewUser}
            className="inline-flex min-w-0 items-center gap-2.5 font-display text-base font-bold tracking-wide text-[#5D338D] uppercase whitespace-nowrap shrink-0 focus-visible:outline-none sm:gap-3 sm:text-xl"
          >
            {!logoError ? (
              <img
                src={ICC_LOGO_SRC}
                alt="Logo ICC"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
                className="h-8 w-auto shrink-0 object-contain sm:h-9"
              />
            ) : (
              <span className="inline-block h-2.5 w-2.5 shrink-0 rounded-xs bg-[#FFA10A]" aria-hidden="true" />
            )}
            <span>ICC Yaoundé · Bilan 2027</span>
          </button>

          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={handlePrimaryHeaderAction}
              className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 sm:px-4 ${
                stage === 'welcome'
                  ? 'hidden bg-[#FFA10A] text-[#1B1329] hover:bg-[#E88B00] sm:inline-flex'
                  : 'inline-flex bg-[#5D338D] text-white hover:bg-[#4A2673]'
              }`}
            >
              {stage === 'results' ? (
                <>
                  <span className="sm:hidden">PDF</span>
                  <span className="hidden sm:inline">Télécharger le PDF</span>
                </>
              ) : stage === 'quiz' ? (
                <>
                  <span className="sm:hidden">Quitter</span>
                  <span className="hidden sm:inline">Nouvelle session</span>
                </>
              ) : (
                <span>Commencer l’auto-évaluation</span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {stage === 'welcome' && (
          <WelcomeView initialCandidate={candidate} onStart={handleStartEvaluation} />
        )}

        {stage === 'quiz' && (
          <QuizView
            candidate={candidate}
            ratings={ratings}
            plan2027={plan2027}
            elapsedSeconds={elapsedSeconds}
            onSelectRating={handleSelectRating}
            onChangePlan2027={handleChangePlan2027}
            onSubmitQuiz={handleSubmitQuiz}
          />
        )}

        {stage === 'results' && result && (
          <ResultsView result={result} onRestartForNewUser={handleRestartForNewUser} />
        )}
      </main>

      {/* Quiet Institutional Footer */}
      <footer
        className={`border-t border-[#E5E0EE] bg-white py-5 ${
          stage === 'quiz' ? 'hidden lg:block' : 'block'
        }`}
      >
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-center text-xs text-[#5E546E] sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <span>
            Réseau ICC Yaoundé — Grille d’Auto-Évaluation des Bergers &amp; Projection 2027
          </span>
          <span className="font-mono tabular-nums">
            25 critères (0 à 4 pts) · 6 Piliers · 100 points
          </span>
        </div>
      </footer>
    </div>
  );
}
