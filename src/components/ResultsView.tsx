import React, {useEffect, useMemo, useRef, useState} from 'react';
import {CheckCircle2, Download, RotateCcw, Share2, XCircle} from 'lucide-react';
import {OPEN_ENDED_QUESTIONS, QUIZ_QUESTIONS} from '../data/quizData';
import type {EvaluationResult} from '../types/quiz';
import {
  canSharePdfFiles,
  generateEvaluationPdf,
  shareEvaluationPdf,
} from '../utils/pdfReport';

interface ResultsViewProps {
  result: EvaluationResult;
  onRestartForNewUser: () => void;
}

type ReviewFilter = 'all' | 'correct' | 'incorrect';

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins} min ${secs.toString().padStart(2, '0')} s`;
}

export const ResultsView: React.FC<ResultsViewProps> = ({result, onRestartForNewUser}) => {
  const [filter, setFilter] = useState<ReviewFilter>('all');
  const [exportedFilename, setExportedFilename] = useState<string | null>(null);
  const [shareFeedback, setShareFeedback] = useState<string | null>(null);
  const hasTriggeredAutoExport = useRef(false);
  const supportsFileShare = useMemo(() => canSharePdfFiles(), []);

  useEffect(() => {
    if (result.candidate.autoDownloadPdf && !hasTriggeredAutoExport.current) {
      hasTriggeredAutoExport.current = true;
      const {filename} = generateEvaluationPdf(result);
      setExportedFilename(filename);
    }
  }, [result]);

  const handleManualDownload = () => {
    setShareFeedback(null);
    const {filename} = generateEvaluationPdf(result);
    setExportedFilename(filename);
  };

  const handleSharePdf = async () => {
    setShareFeedback(null);
    const {filename, shared} = await shareEvaluationPdf(result);
    setExportedFilename(filename);
    if (shared) {
      setShareFeedback('Rapport PDF partagé avec succès.');
    }
  };

  const filteredQuestions = QUIZ_QUESTIONS.filter((q) => {
    const isCorrect = result.answers[q.id] === q.correctAnswer;
    if (filter === 'correct') return isCorrect;
    if (filter === 'incorrect') return !isCorrect;
    return true;
  });

  const incorrectCount = result.totalQuestions - result.correctCount;
  const completedDateFormatted = new Date(result.completedAt).toLocaleString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
      {/* PDF Auto-Export Confirmation Banner */}
      {(exportedFilename || shareFeedback) && (
        <div
          role="status"
          className="mb-4 flex flex-col justify-between gap-2.5 rounded-xl border border-[#047857]/30 bg-[#ECFDF5] p-3.5 sm:mb-6 sm:flex-row sm:items-center sm:p-4"
        >
          <div className="flex min-w-0 items-center gap-2.5 text-xs text-[#065F46] sm:text-sm">
            <CheckCircle2 className="h-4 w-4 shrink-0 text-[#047857] sm:h-5 sm:w-5" aria-hidden="true" />
            <div className="min-w-0">
              {shareFeedback ? (
                <span className="font-semibold">{shareFeedback}</span>
              ) : (
                <div className="flex flex-wrap items-baseline gap-1">
                  <span className="font-semibold">PDF prêt :</span>
                  <span className="max-w-[210px] truncate font-mono text-[11px] sm:max-w-none sm:text-xs">
                    {exportedFilename}
                  </span>
                </div>
              )}
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {supportsFileShare && (
              <button
                type="button"
                onClick={handleSharePdf}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#047857] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#065F46] whitespace-nowrap shrink-0"
              >
                <Share2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Partager (WhatsApp / Fichiers)</span>
              </button>
            )}
            <button
              type="button"
              onClick={handleManualDownload}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#047857]/30 bg-white px-3.5 py-2 text-xs font-semibold text-[#065F46] hover:bg-[#D1FAE5] whitespace-nowrap shrink-0"
            >
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Télécharger à nouveau</span>
            </button>
          </div>
        </div>
      )}

      {/* Score Hero Summary (Score card first on mobile) */}
      <section className="rounded-2xl border border-[#E5E0EE] bg-white p-5 sm:p-8">
        <div className="grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5E546E]">
              <span className="font-semibold text-[#B45309] uppercase">Bilan officiel d’évaluation</span>
              <span aria-hidden="true">·</span>
              <span>{completedDateFormatted}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono tabular-nums">Durée : {formatDuration(result.durationSeconds)}</span>
            </div>

            <h1 className="mt-2 font-display text-3xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-4xl">
              {result.candidate.fullName}
            </h1>

            <div className="mt-4 border-t border-[#E5E0EE] pt-4">
              <div className="text-sm font-semibold text-[#5D338D]">
                Appréciation : {result.appreciation.label}
              </div>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#5E546E]">
                {result.appreciation.summary}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleManualDownload}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#FFA10A] px-5 py-2.5 text-sm font-bold text-[#1B1329] transition-colors hover:bg-[#E88B00] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Exporter les résultats en PDF</span>
              </button>

              {supportsFileShare && (
                <button
                  type="button"
                  onClick={handleSharePdf}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#5D338D] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4A2673] whitespace-nowrap shrink-0"
                >
                  <Share2 className="h-4 w-4" aria-hidden="true" />
                  <span>Partager le PDF</span>
                </button>
              )}

              <button
                type="button"
                onClick={onRestartForNewUser}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg border border-[#D4CCE0] bg-white px-4 py-2.5 text-sm font-medium text-[#3B314C] transition-colors hover:bg-[#FAF9FC] whitespace-nowrap shrink-0"
              >
                <RotateCcw className="h-4 w-4" aria-hidden="true" />
                <span>Évaluer un autre berger</span>
              </button>
            </div>
          </div>

          {/* Dominant Royal Violet Score Card (first on mobile) */}
          <div className="order-first lg:order-last lg:col-span-4">
            <div className="relative overflow-hidden rounded-xl bg-[#5D338D] p-5 text-white sm:p-6">
              <svg
                aria-hidden="true"
                viewBox="0 0 320 200"
                fill="none"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-25"
                preserveAspectRatio="xMidYMid slice"
              >
                <path d="M-10 34 H130 L162 12 H330" stroke="#22D3EE" strokeWidth="1.5" />
                <path d="M180 178 H260 L292 152 H330" stroke="#FFA10A" strokeWidth="1.5" />
              </svg>

              <div className="relative">
                <div className="text-xs font-semibold tracking-wider text-white/80 uppercase">
                  Note finale sur 100
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-5xl font-semibold tracking-tight text-[#FFA10A] tabular-nums">
                    {result.totalScore}
                  </span>
                  <span className="font-mono text-xl text-white/75 tabular-nums">/ 100</span>
                </div>
                <div className="mt-2 font-mono text-sm text-white/90 tabular-nums">
                  {result.correctCount} / {result.totalQuestions} bonnes réponses
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 text-xs">
                  {result.volumeBreakdown.map((vol) => (
                    <div key={vol.volume}>
                      <div className={vol.volume === 1 ? 'text-[#22D3EE]' : 'text-[#FFA10A]'}>
                        Volume {vol.volume}
                      </div>
                      <div className="mt-0.5 font-mono font-semibold text-white tabular-nums">
                        {vol.earnedPoints} / {vol.maxPoints} pts
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breakdown by Bloc: Mobile Stacked Cards + Desktop Table */}
      <section className="mt-8">
        <h2 className="font-display text-xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-2xl">
          Détail des points par volume et par handicap
        </h2>

        {/* Mobile Stacked Breakdown Cards */}
        <div className="mt-4 space-y-3 sm:hidden">
          {result.blocBreakdown.map((item) => (
            <div
              key={item.bloc.id}
              className="rounded-xl border border-[#E5E0EE] bg-white p-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="text-sm font-semibold text-[#1B1329]">{item.bloc.title}</div>
                <span
                  className={`font-mono text-sm font-bold whitespace-nowrap tabular-nums ${
                    item.bloc.volume === 1 ? 'text-[#5D338D]' : 'text-[#B45309]'
                  }`}
                >
                  {item.earnedPoints}/{item.bloc.maxPoints} pts
                </span>
              </div>
              <div className="mt-1 text-xs text-[#5E546E]">{item.bloc.competency}</div>
              <div className="mt-3 flex items-center gap-3">
                <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#ECE8F4]">
                  <div
                    className={`h-full ${
                      item.percentage >= 75
                        ? 'bg-[#047857]'
                        : item.percentage >= 50
                          ? 'bg-[#FFA10A]'
                          : 'bg-[#B91C1C]'
                    }`}
                    style={{width: `${item.percentage}%`}}
                  />
                </div>
                <span className="font-mono text-xs text-[#5E546E] tabular-nums">
                  {item.correctCount}/{item.totalCount} · {item.percentage}%
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Table */}
        <div className="mt-4 hidden overflow-hidden rounded-xl border border-[#E5E0EE] bg-white sm:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E0EE] bg-[#5D338D] text-xs font-semibold text-white">
                <th className="px-4 py-3">Volume &amp; Thématique</th>
                <th className="px-4 py-3 text-center whitespace-nowrap">Réussite</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">Points obtenus</th>
                <th className="w-44 px-4 py-3">Progression</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0EE]">
              {result.blocBreakdown.map((item) => (
                <tr key={item.bloc.id} className="hover:bg-[#FAF9FC]">
                  <td className="px-4 py-3">
                    <div className="font-medium text-[#1B1329]">{item.bloc.title}</div>
                    <div className="mt-0.5 text-xs text-[#5E546E]">{item.bloc.competency}</div>
                  </td>
                  <td className="px-4 py-3 text-center font-mono text-xs text-[#5E546E] tabular-nums whitespace-nowrap">
                    {item.correctCount} / {item.totalCount}
                  </td>
                  <td
                    className={`px-4 py-3 text-right font-mono font-semibold tabular-nums whitespace-nowrap ${
                      item.bloc.volume === 1 ? 'text-[#5D338D]' : 'text-[#B45309]'
                    }`}
                  >
                    {item.earnedPoints} / {item.bloc.maxPoints} pts
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2.5">
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#ECE8F4]">
                        <div
                          className={`h-full ${
                            item.percentage >= 75
                              ? 'bg-[#047857]'
                              : item.percentage >= 50
                                ? 'bg-[#FFA10A]'
                                : 'bg-[#B91C1C]'
                          }`}
                          style={{width: `${item.percentage}%`}}
                        />
                      </div>
                      <span className="w-9 text-right font-mono text-xs text-[#5E546E] tabular-nums">
                        {item.percentage}%
                      </span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Personal Self-Evaluation (Open-Ended Questions) */}
      <section className="mt-10">
        <div>
          <h2 className="font-display text-xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-2xl">
            Évaluation personnelle du berger (Réponses ouvertes)
          </h2>
          <p className="mt-1 text-sm text-[#5E546E]">
            Auto-diagnostic et engagements personnels (hors barème sur 100, inclus dans le rapport PDF).
          </p>
        </div>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-2">
          {OPEN_ENDED_QUESTIONS.map((oq) => {
            const answerText = (result.openAnswers[oq.id] ?? '').trim();
            return (
              <article
                key={oq.id}
                className="flex flex-col justify-between rounded-xl border border-[#E5E0EE] bg-white p-5 sm:p-6"
              >
                <div>
                  <div className="text-xs font-semibold text-[#B45309]">{oq.title}</div>
                  <h3 className="mt-1.5 text-sm font-semibold leading-relaxed text-[#1B1329]">
                    {oq.prompt}
                  </h3>
                </div>
                <div className="mt-4 rounded-lg border border-[#E5E0EE] bg-[#FAF9FC] p-4 text-sm leading-relaxed text-[#3B314C] whitespace-pre-wrap">
                  {answerText || 'Aucune réponse saisie.'}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Detailed Correction Grid */}
      <section className="mt-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-2xl">
              Grille de correction et justifications (Q1 à Q25)
            </h2>
            <p className="mt-1 text-sm text-[#5E546E]">
              Correspondance exacte avec les résumés des Volumes 1 et 2.
            </p>
          </div>

          <div className="inline-flex w-full items-center gap-1 rounded-lg bg-[#ECE8F4] p-1 sm:w-auto sm:self-start">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`min-h-[38px] flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 sm:flex-initial sm:px-3 sm:text-xs ${
                filter === 'all'
                  ? 'bg-white text-[#5D338D] shadow-xs'
                  : 'text-[#5E546E] hover:text-[#1B1329]'
              }`}
            >
              Toutes ({result.totalQuestions})
            </button>
            <button
              type="button"
              onClick={() => setFilter('correct')}
              className={`min-h-[38px] flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 sm:flex-initial sm:px-3 sm:text-xs ${
                filter === 'correct'
                  ? 'bg-white text-[#047857] shadow-xs'
                  : 'text-[#5E546E] hover:text-[#1B1329]'
              }`}
            >
              Correctes ({result.correctCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('incorrect')}
              className={`min-h-[38px] flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 sm:flex-initial sm:px-3 sm:text-xs ${
                filter === 'incorrect'
                  ? 'bg-white text-[#B91C1C] shadow-xs'
                  : 'text-[#5E546E] hover:text-[#1B1329]'
              }`}
            >
              À revoir ({incorrectCount})
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-4">
          {filteredQuestions.length === 0 ? (
            <div className="rounded-xl border border-[#E5E0EE] bg-white p-8 text-center text-sm text-[#5E546E]">
              Aucune question dans cette catégorie.
            </div>
          ) : (
            filteredQuestions.map((q) => {
              const userChoice = result.answers[q.id];
              const isCorrect = userChoice === q.correctAnswer;
              const userOption = q.options.find((o) => o.letter === userChoice);
              const correctOption = q.options.find((o) => o.letter === q.correctAnswer);

              return (
                <article
                  key={q.id}
                  className="rounded-xl border border-[#E5E0EE] bg-white p-4 sm:p-6"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E546E]">
                      <span className="font-mono font-semibold text-[#5D338D] tabular-nums">
                        Question {q.id}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span
                        className={
                          q.volume === 1 ? 'font-medium text-[#5D338D]' : 'font-medium text-[#B45309]'
                        }
                      >
                        Volume {q.volume}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{q.handicapTitle}</span>
                    </div>

                    <div
                      className={`inline-flex items-center gap-1.5 font-mono text-xs font-semibold tabular-nums ${
                        isCorrect ? 'text-[#047857]' : 'text-[#B91C1C]'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                          <span>Correct · +{q.points} pts</span>
                        </>
                      ) : (
                        <>
                          <XCircle className="h-4 w-4" aria-hidden="true" />
                          <span>Incorrect · 0 pt</span>
                        </>
                      )}
                    </div>
                  </div>

                  <h3 className="mt-3 text-base font-semibold text-[#1B1329]">{q.prompt}</h3>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    <div
                      className={`rounded-lg border p-3 text-sm ${
                        isCorrect
                          ? 'border-[#047857]/25 bg-[#ECFDF5]/60 text-[#065F46]'
                          : 'border-[#B91C1C]/25 bg-[#FEF2F2]/70 text-[#991B1B]'
                      }`}
                    >
                      <div className="text-xs font-semibold">
                        Votre réponse ({userChoice ?? 'Aucune'})
                      </div>
                      <div className="mt-1 leading-relaxed">
                        {userOption ? userOption.text : 'Aucune option sélectionnée'}
                      </div>
                    </div>

                    {!isCorrect && (
                      <div className="rounded-lg border border-[#047857]/25 bg-[#ECFDF5]/60 p-3 text-sm text-[#065F46]">
                        <div className="text-xs font-semibold">
                          Réponse attendue ({q.correctAnswer})
                        </div>
                        <div className="mt-1 leading-relaxed">{correctOption?.text}</div>
                      </div>
                    )}
                  </div>

                  <p className="mt-3 border-t border-[#E5E0EE] pt-3 text-xs leading-relaxed text-[#5E546E]">
                    <strong className="text-[#1B1329]">Justification :</strong> {q.justification}
                  </p>
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
};
