import React, {useEffect, useMemo, useRef, useState} from 'react';
import {AlertTriangle, CheckCircle2, Download, RotateCcw, Share2} from 'lucide-react';
import {
  ASSESSMENT_CRITERIA,
  INTERPRETATION_TIERS,
  QUIZ_META,
  getRatingItem,
} from '../data/quizData';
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

type CriteriaFilter = 'all' | 'acquired' | 'work';

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins} min ${secs.toString().padStart(2, '0')} s`;
}

export const ResultsView: React.FC<ResultsViewProps> = ({result, onRestartForNewUser}) => {
  const [filter, setFilter] = useState<CriteriaFilter>('all');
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

  const lowAxes = result.axeBreakdown.filter((item) => item.percentage < 75);
  const acquiredCount = ASSESSMENT_CRITERIA.filter(
    (c) => (result.ratings[c.id] ?? 0) >= 3
  ).length;
  const toWorkCount = ASSESSMENT_CRITERIA.length - acquiredCount;

  const filteredCriteria = ASSESSMENT_CRITERIA.filter((c) => {
    const score = result.ratings[c.id] ?? 0;
    if (filter === 'acquired') return score >= 3;
    if (filter === 'work') return score < 3;
    return true;
  });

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
              <span className="font-semibold text-[#B45309] uppercase">
                Bilan Pastoral · Projection 2027
              </span>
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
                Diagnostic spirituel : {result.interpretation.diagnostic}
              </div>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#5E546E]">
                {result.interpretation.orientation2027}
              </p>

              {lowAxes.length > 0 && (
                <div className="mt-3 flex items-start gap-2 rounded-lg border border-[#FFA10A]/50 bg-[#FFF8EB] px-3.5 py-2.5 text-xs text-[#7C3A00]">
                  <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-[#B45309]" aria-hidden="true" />
                  <div>
                    <span className="font-semibold">
                      Axe{lowAxes.length > 1 ? 's' : ''} en dessous de 75 % :
                    </span>{' '}
                    {lowAxes.map((a) => `${a.axe.shortTitle} (${a.percentage}%)`).join(' · ')}
                  </div>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <button
                type="button"
                onClick={handleManualDownload}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-lg bg-[#FFA10A] px-5 py-2.5 text-sm font-bold text-[#1B1329] transition-colors hover:bg-[#E88B00] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Exporter le bilan PDF</span>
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
                <span>Nouvelle auto-évaluation</span>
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
                  Score global obtenu
                </div>
                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-5xl font-semibold tracking-tight text-[#FFA10A] tabular-nums">
                    {result.totalScore}
                  </span>
                  <span className="font-mono text-xl text-white/75 tabular-nums">/ 100</span>
                </div>
                <div className="mt-2 text-sm font-semibold text-white">
                  {result.interpretation.diagnostic}
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 border-t border-white/15 pt-4 text-xs">
                  <div>
                    <div className="text-[#22D3EE]">Critères acquis (3-4)</div>
                    <div className="mt-0.5 font-mono font-semibold text-white tabular-nums">
                      {acquiredCount} / {ASSESSMENT_CRITERIA.length}
                    </div>
                  </div>
                  <div>
                    <div className="text-[#FFA10A]">À travailler (0-2)</div>
                    <div className="mt-0.5 font-mono font-semibold text-white tabular-nums">
                      {toWorkCount} / {ASSESSMENT_CRITERIA.length}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: 6 Piliers Breakdown */}
      <section className="mt-8">
        <h2 className="font-display text-xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-2xl">
          1. Synthèse des 6 Piliers d’Auto-Évaluation (100 points)
        </h2>

        {/* Mobile Stacked Cards */}
        <div className="mt-4 space-y-3 sm:hidden">
          {result.axeBreakdown.map((item) => {
            const isBelow75 = item.percentage < 75;
            return (
              <div
                key={item.axe.id}
                className="rounded-xl border border-[#E5E0EE] bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="text-sm font-semibold text-[#1B1329]">{item.axe.title}</div>
                  <span className="font-mono text-sm font-bold text-[#5D338D] whitespace-nowrap tabular-nums">
                    {item.earnedPoints}/{item.axe.maxPoints} pts
                  </span>
                </div>
                <div className="mt-1 text-xs text-[#5E546E]">{item.axe.handicapAnchor}</div>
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
                  <span
                    className={`font-mono text-xs tabular-nums ${
                      isBelow75 ? 'font-bold text-[#B45309]' : 'text-[#047857]'
                    }`}
                  >
                    {item.percentage}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Table */}
        <div className="mt-4 hidden overflow-hidden rounded-xl border border-[#E5E0EE] bg-white sm:block">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[#E5E0EE] bg-[#5D338D] text-xs font-semibold text-white">
                <th className="px-4 py-3">Pilier &amp; Ancrage dans le livre</th>
                <th className="px-4 py-3 whitespace-nowrap">Critères</th>
                <th className="px-4 py-3 text-right whitespace-nowrap">Mon Score</th>
                <th className="w-48 px-4 py-3">Maîtrise (seuil 75 %)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E0EE]">
              {result.axeBreakdown.map((item) => {
                const isBelow75 = item.percentage < 75;
                return (
                  <tr key={item.axe.id} className="hover:bg-[#FAF9FC]">
                    <td className="px-4 py-3">
                      <div className="font-medium text-[#1B1329]">{item.axe.title}</div>
                      <div className="mt-0.5 text-xs text-[#5E546E]">{item.axe.handicapAnchor}</div>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-[#5E546E] whitespace-nowrap tabular-nums">
                      {item.axe.criteriaLabel}
                    </td>
                    <td className="px-4 py-3 text-right font-mono font-semibold text-[#5D338D] tabular-nums whitespace-nowrap">
                      {item.earnedPoints} / {item.axe.maxPoints} pts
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
                        <span
                          className={`w-10 text-right font-mono text-xs tabular-nums ${
                            isBelow75 ? 'font-bold text-[#B45309]' : 'font-semibold text-[#047857]'
                          }`}
                        >
                          {item.percentage}%
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* Section 2: Réflexion Ouverte & Plan d'Action Pastoral 2027 */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-2xl">
          2. Réflexion Ouverte &amp; Plan d’Action Pastoral 2027
        </h2>

        <article className="mt-4 rounded-xl border border-[#E5E0EE] bg-white p-5 sm:p-6">
          <div className="text-xs font-semibold text-[#B45309]">
            Question de Réflexion Ouverte (Témoignage &amp; Impact)
          </div>
          <h3 className="mt-1 text-sm font-semibold text-[#1B1329] sm:text-base">
            {QUIZ_META.openQuestionPrompt}
          </h3>
          <div className="mt-3 rounded-lg border border-[#E5E0EE] bg-[#FAF9FC] p-4 text-sm leading-relaxed text-[#3B314C] whitespace-pre-wrap">
            {result.plan2027.testimonyAnswer.trim() || 'Aucune réponse saisie.'}
          </div>
        </article>

        <div className="mt-4 grid grid-cols-1 gap-4 lg:grid-cols-3">
          <div className="rounded-xl border border-[#E5E0EE] bg-white p-5">
            <div className="text-xs font-bold text-[#5D338D] uppercase">
              1. Mes 2 handicaps majeurs identifiés
            </div>
            <ul className="mt-3 space-y-2 text-sm text-[#3B314C]">
              <li className="rounded-lg bg-[#FAF9FC] px-3 py-2">
                {result.plan2027.handicap1.trim() || 'Non renseigné'}
              </li>
              <li className="rounded-lg bg-[#FAF9FC] px-3 py-2">
                {result.plan2027.handicap2.trim() || 'Non renseigné'}
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#E5E0EE] bg-white p-5">
            <div className="text-xs font-bold text-[#5D338D] uppercase">
              2. Mes 3 résolutions concrètes pour 2027
            </div>
            <ol className="mt-3 space-y-2 text-sm text-[#3B314C]">
              <li className="rounded-lg bg-[#FAF9FC] px-3 py-2">
                <span className="font-mono font-bold text-[#5D338D]">1.</span>{' '}
                {result.plan2027.resolution1.trim() || 'Non renseignée'}
              </li>
              <li className="rounded-lg bg-[#FAF9FC] px-3 py-2">
                <span className="font-mono font-bold text-[#5D338D]">2.</span>{' '}
                {result.plan2027.resolution2.trim() || 'Non renseignée'}
              </li>
              <li className="rounded-lg bg-[#FAF9FC] px-3 py-2">
                <span className="font-mono font-bold text-[#5D338D]">3.</span>{' '}
                {result.plan2027.resolution3.trim() || 'Non renseignée'}
              </li>
            </ol>
          </div>

          <div className="rounded-xl border border-[#E5E0EE] bg-white p-5">
            <div className="text-xs font-bold text-[#5D338D] uppercase">
              3. Redevabilité &amp; suivi pastoral
            </div>
            <div className="mt-3 space-y-3 text-sm">
              <div className="rounded-lg bg-[#FAF9FC] px-3 py-2.5">
                <div className="text-xs text-[#5E546E]">Père / Mentor de suivi</div>
                <div className="mt-0.5 font-semibold text-[#1B1329]">
                  {result.plan2027.mentorName.trim() || 'Non renseigné'}
                </div>
              </div>
              <div className="rounded-lg bg-[#FAF9FC] px-3 py-2.5">
                <div className="text-xs text-[#5E546E]">Date de réévaluation</div>
                <div className="mt-0.5 font-semibold text-[#1B1329]">
                  {result.plan2027.reevaluationDate.trim() || 'Non renseignée'}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: Grille d'Interprétation officielle */}
      <section className="mt-10">
        <h2 className="font-display text-xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-2xl">
          3. Grille d’Interprétation officielle
        </h2>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {INTERPRETATION_TIERS.map((tier) => {
            const isActive = tier.id === result.interpretation.id;
            return (
              <div
                key={tier.id}
                className={`rounded-xl border p-4 transition-colors ${
                  isActive
                    ? 'border-[#5D338D] bg-[#F3EFF8]'
                    : 'border-[#E5E0EE] bg-white'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#5D338D]">
                    {tier.rangeLabel}
                  </span>
                  {isActive && (
                    <span className="font-mono text-[11px] font-bold text-[#B45309] uppercase">
                      Votre profil
                    </span>
                  )}
                </div>
                <div className="mt-1.5 text-sm font-bold text-[#1B1329]">{tier.diagnostic}</div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#5E546E]">
                  {tier.orientation2027}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Section 4: Détail des 25 Critères */}
      <section className="mt-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-xl font-bold tracking-wide text-[#5D338D] uppercase sm:text-2xl">
              4. Détail des 25 Critères (C1 à C25)
            </h2>
            <p className="mt-1 text-sm text-[#5E546E]">
              Auto-notation personnelle sur l’échelle de 0 à 4 points.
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
              Tous ({ASSESSMENT_CRITERIA.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('acquired')}
              className={`min-h-[38px] flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 sm:flex-initial sm:px-3 sm:text-xs ${
                filter === 'acquired'
                  ? 'bg-white text-[#047857] shadow-xs'
                  : 'text-[#5E546E] hover:text-[#1B1329]'
              }`}
            >
              Acquis · 3-4 ({acquiredCount})
            </button>
            <button
              type="button"
              onClick={() => setFilter('work')}
              className={`min-h-[38px] flex-1 rounded-md px-2 py-1.5 text-[11px] font-medium transition-colors whitespace-nowrap shrink-0 sm:flex-initial sm:px-3 sm:text-xs ${
                filter === 'work'
                  ? 'bg-white text-[#B45309] shadow-xs'
                  : 'text-[#5E546E] hover:text-[#1B1329]'
              }`}
            >
              À travailler · 0-2 ({toWorkCount})
            </button>
          </div>
        </div>

        <div className="mt-5 space-y-3.5">
          {filteredCriteria.length === 0 ? (
            <div className="rounded-xl border border-[#E5E0EE] bg-white p-8 text-center text-sm text-[#5E546E]">
              Aucun critère dans cette catégorie.
            </div>
          ) : (
            filteredCriteria.map((c) => {
              const score = result.ratings[c.id];
              const scaleItem = getRatingItem(score);
              const scoreValue = score ?? 0;
              const scoreTone =
                scoreValue >= 3
                  ? 'text-[#047857]'
                  : scoreValue === 2
                    ? 'text-[#B45309]'
                    : 'text-[#B91C1C]';

              return (
                <article
                  key={c.id}
                  className="rounded-xl border border-[#E5E0EE] bg-white p-4 sm:p-5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#5E546E]">
                      <span className="font-mono font-bold text-[#5D338D] tabular-nums">
                        {c.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="font-medium text-[#1B1329]">{c.axeTitle}</span>
                      <span aria-hidden="true">·</span>
                      <span>{c.handicapRef}</span>
                    </div>

                    <div className={`font-mono text-xs font-bold tabular-nums ${scoreTone}`}>
                      {score !== undefined ? `${score} / 4` : 'Non noté'}
                      {scaleItem ? ` · ${scaleItem.label} (${scaleItem.descriptor})` : ''}
                    </div>
                  </div>

                  <h3 className="mt-2.5 text-sm font-bold text-[#1B1329] sm:text-base">
                    {c.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#5E546E] sm:text-sm">
                    {c.description}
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
