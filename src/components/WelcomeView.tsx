import React, {useState} from 'react';
import {ArrowRight, BookOpen, CheckSquare, ChevronDown, FileDown, Square} from 'lucide-react';
import {QUIZ_META, RUBRIC_BLOCS} from '../data/quizData';
import type {CandidateInfo} from '../types/quiz';

interface WelcomeViewProps {
  initialCandidate: CandidateInfo;
  onStart: (candidate: CandidateInfo) => void;
}

const BOOK_COVER_SRC = '/assets/aistudio/Capture_d_e_cran_2026-12-04_a__8.47.29_matin_e7900bcf.png';

export const WelcomeView: React.FC<WelcomeViewProps> = ({initialCandidate, onStart}) => {
  const [fullName, setFullName] = useState(initialCandidate.fullName);
  const [autoDownloadPdf, setAutoDownloadPdf] = useState(initialCandidate.autoDownloadPdf);
  const [error, setError] = useState('');
  const [imgError, setImgError] = useState(false);
  const [showMobileRubric, setShowMobileRubric] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = fullName.trim();
    if (trimmedName.length < 2) {
      setError('Veuillez saisir le nom du berger (au moins 2 caractères) pour personnaliser le rapport PDF.');
      return;
    }
    setError('');
    onStart({
      fullName: trimmedName,
      autoDownloadPdf,
    });
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      {/* Hero Banner inspired by Vol. 1 (Royal Violet) & Vol. 2 (Amber) */}
      <section className="relative overflow-hidden rounded-2xl bg-[#5D338D] text-white">
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 420"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full opacity-35"
          preserveAspectRatio="xMidYMid slice"
        >
          <path d="M-20 84 H240 L292 36 H540 L578 72" stroke="#22D3EE" strokeWidth="1.5" />
          <path d="M570 72 L578 72 L578 64" stroke="#22D3EE" strokeWidth="1.5" />
          <path d="M40 340 H210 L256 382 H430" stroke="#FFA10A" strokeWidth="1.5" />
          <path
            d="M436 382 H525"
            stroke="#FFA10A"
            strokeWidth="1.5"
            strokeDasharray="4 4"
          />
          <path d="M518 376 L526 382 L518 388" stroke="#FFA10A" strokeWidth="1.5" />
          <path d="M660 52 H840 L895 104 H1160" stroke="#22D3EE" strokeWidth="1.25" />
          <path d="M740 368 H960 L1015 316 H1220" stroke="#FFA10A" strokeWidth="1.25" />
        </svg>

        <div className="relative grid grid-cols-1 items-stretch gap-4 p-4 sm:gap-8 sm:p-10 lg:grid-cols-12 lg:p-12">
          {/* Left: Book-Inspired Display Typography */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold tracking-wider uppercase sm:gap-2.5 sm:text-xs">
                <span className="bg-[#FFA10A] px-2 py-0.5 font-mono text-[#1B1329]">VOL. 1 &amp; 2</span>
                <span className="text-[#FFD17D]">{QUIZ_META.organization}</span>
              </div>

              <p className="mt-2.5 text-[11px] font-medium tracking-[0.16em] text-white/80 uppercase sm:mt-5 sm:text-xs">
                D’après l’enseignement de l’Apôtre Yvan Castanou
              </p>

              <h1
                className="mt-1 font-display text-3xl font-extrabold tracking-tight uppercase italic sm:mt-2 sm:text-5xl lg:text-[54px] lg:leading-[1.02]"
                style={{textWrap: 'balance'}}
              >
                <span className="text-[#FFA10A]">10 Handicaps</span>{' '}
                <span className="text-white">du Leader</span>
                <span className="mt-0.5 block font-sans text-base font-semibold tracking-normal normal-case not-italic text-white/95 sm:mt-1 sm:text-2xl">
                  qui freinent la croissance du ministère
                </span>
              </h1>

              <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-white/85 sm:mt-4 sm:text-base">
                {QUIZ_META.instruction} L’évaluation s’achève par 2 questions personnelles ouvertes et l’exportation automatique de votre relevé PDF.
              </p>
            </div>

            {/* Key Metrics Strip (2x2 on mobile, 4-col on sm+) */}
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-white/15 pt-3.5 sm:mt-8 sm:grid-cols-4 sm:gap-4 sm:pt-5">
              <div>
                <div className="font-mono text-lg font-semibold text-[#FFA10A] tabular-nums sm:text-2xl">25</div>
                <div className="mt-0.5 text-[11px] text-white/80 sm:text-xs">Questions QCM</div>
              </div>
              <div>
                <div className="font-mono text-lg font-semibold text-white tabular-nums sm:text-2xl">4 pts</div>
                <div className="mt-0.5 text-[11px] text-white/80 sm:text-xs">Par réponse</div>
              </div>
              <div>
                <div className="font-mono text-lg font-semibold text-[#FFA10A] tabular-nums sm:text-2xl">/ 100</div>
                <div className="mt-0.5 text-[11px] text-white/80 sm:text-xs">Note finale</div>
              </div>
              <div>
                <div className="font-mono text-lg font-semibold text-[#22D3EE] tabular-nums sm:text-2xl">PDF</div>
                <div className="mt-0.5 text-[11px] text-white/80 sm:text-xs">Export auto</div>
              </div>
            </div>
          </div>

          {/* Right: Book Covers Showcase */}
          <div className="flex items-center justify-center lg:col-span-5">
            <div className="relative flex h-full w-full items-center justify-center overflow-hidden rounded-xl bg-[#EAE8EE] p-2.5 sm:p-4">
              {!imgError ? (
                <img
                  src={BOOK_COVER_SRC}
                  alt="Couvertures des ouvrages Les 10 Handicaps du Leader Volume 1 et Volume 2 par Yvan Castanou"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="max-h-32 w-full object-contain sm:max-h-72 lg:max-h-80"
                />
              ) : (
                <div className="flex flex-col items-center justify-center gap-3 py-6 text-center text-[#5D338D] sm:py-12">
                  <BookOpen className="h-8 w-8 sm:h-9 sm:w-9" aria-hidden="true" />
                  <div className="font-display text-base font-bold uppercase sm:text-xl">
                    Les 10 Handicaps du Leader · Vol. 1 &amp; 2
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Bottom Split: Identification Form (first on mobile) + 100-Point Rubric */}
      <div className="mt-6 grid grid-cols-1 items-stretch gap-6 sm:mt-8 sm:gap-8 lg:grid-cols-12">
        {/* Identification Card */}
        <div className="lg:col-span-5">
          <form
            id="welcome-form"
            onSubmit={handleSubmit}
            className="flex h-full flex-col justify-between rounded-xl border border-[#E5E0EE] bg-white p-5 sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-[#E5E0EE] pb-3.5 sm:pb-4">
                <div>
                  <h2 className="font-display text-xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-2xl">
                    Identification du berger
                  </h2>
                  <p className="mt-0.5 text-xs text-[#5E546E]">
                    Votre nom figurera sur le relevé de note PDF.
                  </p>
                </div>
                <FileDown className="h-5 w-5 shrink-0 text-[#5D338D]" aria-hidden="true" />
              </div>

              <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
                <div>
                  <label htmlFor="fullName" className="block text-sm font-semibold text-[#1B1329]">
                    Nom complet <span className="text-[#B91C1C]">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => {
                      setFullName(e.target.value);
                      if (error) setError('');
                    }}
                    placeholder="Ex. : Jean-Marc Mbarga"
                    className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#D4CCE0] bg-white px-3.5 py-2.5 text-base text-[#1B1329] placeholder:text-[#8B809E] focus:border-[#5D338D] focus:ring-2 focus:ring-[#5D338D]/15 focus:outline-none sm:text-sm"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setAutoDownloadPdf((prev) => !prev)}
                  className="flex min-h-[48px] w-full items-start gap-3 rounded-lg border border-[#E5E0EE] bg-[#FAF9FC] p-3.5 text-left transition-colors hover:bg-[#F3EFF8]"
                  aria-pressed={autoDownloadPdf}
                >
                  {autoDownloadPdf ? (
                    <CheckSquare className="mt-0.5 h-4 w-4 shrink-0 text-[#5D338D]" aria-hidden="true" />
                  ) : (
                    <Square className="mt-0.5 h-4 w-4 shrink-0 text-[#7A6F8E]" aria-hidden="true" />
                  )}
                  <span className="text-xs leading-relaxed text-[#3B314C]">
                    Télécharger automatiquement le rapport PDF personnalisé dès la fin du questionnaire
                  </span>
                </button>
              </div>

              {error && (
                <p role="alert" className="mt-3 text-xs font-medium text-[#B91C1C]">
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="mt-5 inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-[#FFA10A] px-5 py-3 text-sm font-bold text-[#1B1329] transition-colors hover:bg-[#E88B00] focus-visible:ring-2 focus-visible:ring-[#5D338D] focus-visible:ring-offset-2 focus-visible:outline-none whitespace-nowrap shrink-0 sm:mt-6"
            >
              <span>Commencer l’évaluation</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </form>
        </div>

        {/* Rubric Breakdown: Mobile Accordion Cards + Desktop Table */}
        <section id="bareme" className="flex flex-col lg:col-span-7">
          <div className="flex h-full flex-col justify-between rounded-xl border border-[#E5E0EE] bg-white p-5 sm:p-8">
            <div>
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-2xl">
                    Répartition du barème (100 points)
                  </h2>
                  <p className="mt-0.5 text-xs text-[#5E546E]">
                    Volume 1 (violet) et Volume 2 (ambre) · 25 QCM + 2 questions ouvertes.
                  </p>
                </div>
                <div className="hidden font-mono text-xs font-semibold text-[#5D338D] tabular-nums sm:block">
                  25 QCM · 100 pts
                </div>
              </div>

              {/* Mobile collapsible trigger */}
              <button
                type="button"
                onClick={() => setShowMobileRubric((prev) => !prev)}
                aria-expanded={showMobileRubric}
                className="mt-4 flex min-h-[44px] w-full items-center justify-between rounded-lg border border-[#E5E0EE] bg-[#FAF9FC] px-4 py-2.5 text-xs font-semibold text-[#5D338D] sm:hidden"
              >
                <span>
                  {showMobileRubric
                    ? 'Masquer le détail des 7 blocs'
                    : 'Voir le détail du barème (7 blocs · 100 pts)'}
                </span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    showMobileRubric ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {/* Mobile Stacked Cards (zero horizontal scroll) */}
              {showMobileRubric && (
                <div className="mt-3 space-y-2.5 sm:hidden">
                  {RUBRIC_BLOCS.map((bloc) => (
                    <div
                      key={bloc.id}
                      className="rounded-lg border border-[#E5E0EE] bg-[#FAF9FC] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="text-xs font-semibold text-[#1B1329]">{bloc.title}</div>
                        <span
                          className={`font-mono text-xs font-bold whitespace-nowrap tabular-nums ${
                            bloc.volume === 1 ? 'text-[#5D338D]' : 'text-[#B45309]'
                          }`}
                        >
                          {bloc.maxPoints} pts
                        </span>
                      </div>
                      <div className="mt-1 text-[11px] text-[#5E546E]">{bloc.competency}</div>
                      <div className="mt-1.5 font-mono text-[11px] text-[#5E546E] tabular-nums">
                        {bloc.questionsLabel}
                      </div>
                    </div>
                  ))}
                  <div className="flex items-center justify-between rounded-lg bg-[#F3EFF8] px-3.5 py-3 text-xs font-bold text-[#5D338D]">
                    <span>TOTAL GÉNÉRAL (25 questions)</span>
                    <span className="font-mono tabular-nums">100 pts</span>
                  </div>
                </div>
              )}

              {/* Desktop / Tablet Full Table */}
              <div className="mt-4 hidden overflow-hidden rounded-lg border border-[#E5E0EE] sm:block">
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#E5E0EE] bg-[#5D338D] text-white">
                      <th className="px-3.5 py-2.5 font-semibold">Volume &amp; Thématique</th>
                      <th className="px-3.5 py-2.5 font-semibold whitespace-nowrap">Questions</th>
                      <th className="px-3.5 py-2.5 text-right font-semibold whitespace-nowrap">Points</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E5E0EE]">
                    {RUBRIC_BLOCS.map((bloc) => (
                      <tr key={bloc.id} className="hover:bg-[#FAF9FC]">
                        <td className="px-3.5 py-2.5">
                          <div className="font-medium text-[#1B1329]">{bloc.title}</div>
                          <div className="mt-0.5 text-xs text-[#5E546E]">{bloc.competency}</div>
                        </td>
                        <td className="px-3.5 py-2.5 font-mono text-xs text-[#5E546E] whitespace-nowrap tabular-nums">
                          {bloc.questionsLabel}
                        </td>
                        <td
                          className={`px-3.5 py-2.5 text-right font-mono font-semibold whitespace-nowrap tabular-nums ${
                            bloc.volume === 1 ? 'text-[#5D338D]' : 'text-[#B45309]'
                          }`}
                        >
                          {bloc.maxPoints} pts
                        </td>
                      </tr>
                    ))}
                    <tr className="bg-[#F3EFF8] font-semibold text-[#1B1329]">
                      <td className="px-3.5 py-2.5">TOTAL GÉNÉRAL (VOLUMES 1 &amp; 2)</td>
                      <td className="px-3.5 py-2.5 font-mono text-xs whitespace-nowrap tabular-nums">
                        25 questions
                      </td>
                      <td className="px-3.5 py-2.5 text-right font-mono text-[#5D338D] whitespace-nowrap tabular-nums">
                        100 pts
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
