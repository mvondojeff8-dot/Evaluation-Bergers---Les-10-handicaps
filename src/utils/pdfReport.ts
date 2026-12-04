import {jsPDF} from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  ASSESSMENT_CRITERIA,
  INTERPRETATION_TIERS,
  QUIZ_META,
  getRatingItem,
} from '../data/quizData';
import type {EvaluationResult} from '../types/quiz';

function normalizePdfText(text: string): string {
  return text
    .replace(/œ/g, 'oe')
    .replace(/Œ/g, 'OE')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[—–]/g, '-')
    .replace(/…/g, '...')
    .replace(/\u00A0/g, ' ');
}

function formatDuration(totalSeconds: number): string {
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${mins} min ${secs.toString().padStart(2, '0')} s`;
}

function sanitizeFilenameSegment(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 40);
}

const ICC_LOGO_SRC = '/assets/aistudio/logoicc2_71d98b5d.png';
let cachedLogoDataUrl: string | null = null;

if (typeof window !== 'undefined' && typeof fetch === 'function') {
  fetch(ICC_LOGO_SRC)
    .then((res) => (res.ok ? res.blob() : null))
    .then((blob) => {
      if (!blob) return;
      const reader = new FileReader();
      reader.onloadend = () => {
        if (typeof reader.result === 'string') {
          cachedLogoDataUrl = reader.result;
        }
      };
      reader.readAsDataURL(blob);
    })
    .catch(() => {
      // Ignore preload failure; PDF still renders cleanly without logo
    });
}

function buildEvaluationPdf(result: EvaluationResult): {doc: jsPDF; filename: string} {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 16;
  const contentWidth = pageWidth - margin * 2;
  const headerTextWidth = cachedLogoDataUrl ? contentWidth - 22 : contentWidth;

  const violet: [number, number, number] = [93, 51, 141];
  const amberDark: [number, number, number] = [180, 83, 9];
  const amberBright: [number, number, number] = [255, 161, 10];
  const slate900: [number, number, number] = [27, 19, 41];
  const slate600: [number, number, number] = [94, 84, 110];
  const slate200: [number, number, number] = [229, 224, 238];
  const slate50: [number, number, number] = [250, 249, 252];
  const emerald: [number, number, number] = [4, 120, 87];
  const crimson: [number, number, number] = [185, 28, 28];

  // Top Header
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...amberDark);
  doc.text(
    normalizePdfText("RESEAU ICC YAOUNDE - BILAN PASTORAL DE FIN D'ANNEE & PROJECTION 2027"),
    margin,
    17,
    {maxWidth: headerTextWidth}
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(16);
  doc.setTextColor(...violet);
  doc.text(
    normalizePdfText("Grille d'Auto-Évaluation des Bergers et Pasteurs"),
    margin,
    24.5,
    {maxWidth: headerTextWidth}
  );

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(8.8);
  doc.setTextColor(...slate600);
  doc.text(
    normalizePdfText(
      "Examen personnel devant Dieu à la lumière des 10 Handicaps du Leader (Vol. 1 & 2) - Barème sur 100 points"
    ),
    margin,
    30.5,
    {maxWidth: headerTextWidth}
  );

  if (cachedLogoDataUrl) {
    try {
      doc.addImage(cachedLogoDataUrl, 'PNG', pageWidth - margin - 17, 12, 17, 18.5);
    } catch {
      // Skip image if jsPDF rejects format
    }
  }

  doc.setDrawColor(...violet);
  doc.setLineWidth(0.6);
  doc.line(margin, 35, pageWidth - margin, 35);

  // Berger + Score Card
  const cardTop = 40;
  const cardHeight = 35;
  doc.setFillColor(...slate50);
  doc.setDrawColor(...slate200);
  doc.setLineWidth(0.3);
  doc.roundedRect(margin, cardTop, contentWidth, cardHeight, 2, 2, 'FD');

  const completedDate = new Date(result.completedAt);
  const formattedDate = completedDate.toLocaleString('fr-FR', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...amberDark);
  doc.text('NOM & PRENOM DU BERGER', margin + 5, cardTop + 8);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...slate900);
  doc.text(normalizePdfText(result.candidate.fullName), margin + 5, cardTop + 15.5);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...slate600);
  doc.text(normalizePdfText(`Date de l'auto-évaluation : ${formattedDate}`), margin + 5, cardTop + 22.5);
  doc.text(
    normalizePdfText(`Durée : ${formatDuration(result.durationSeconds)}`),
    margin + 5,
    cardTop + 28.5
  );

  const scoreBoxWidth = 58;
  const scoreBoxX = pageWidth - margin - scoreBoxWidth - 4;
  doc.setFillColor(...violet);
  doc.roundedRect(scoreBoxX, cardTop + 3.5, scoreBoxWidth, cardHeight - 7, 2, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.8);
  doc.setTextColor(236, 232, 244);
  doc.text('SCORE GLOBAL OBTENU', scoreBoxX + scoreBoxWidth / 2, cardTop + 10, {align: 'center'});

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(19.5);
  doc.setTextColor(...amberBright);
  doc.text(
    `${result.totalScore} / ${result.maxScore}`,
    scoreBoxX + scoreBoxWidth / 2,
    cardTop + 19,
    {align: 'center'}
  );

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.2);
  doc.setTextColor(255, 255, 255);
  doc.text(
    normalizePdfText(result.interpretation.diagnostic),
    scoreBoxX + scoreBoxWidth / 2,
    cardTop + 26,
    {align: 'center'}
  );

  // Orientation 2027
  let cursorY = cardTop + cardHeight + 7.5;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(...violet);
  doc.text(
    normalizePdfText(`Diagnostic & Orientation pour 2027 : ${result.interpretation.diagnostic}`),
    margin,
    cursorY
  );

  cursorY += 4.8;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.8);
  doc.setTextColor(...slate600);
  const orientationLines = doc.splitTextToSize(
    normalizePdfText(result.interpretation.orientation2027),
    contentWidth
  );
  doc.text(orientationLines, margin, cursorY);
  cursorY += orientationLines.length * 4.3 + 4.5;

  // Section 1: 6 Piliers
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...violet);
  doc.text(
    normalizePdfText("1. Synthèse des 6 Piliers d'Auto-Évaluation & Barème (100 points)"),
    margin,
    cursorY
  );
  cursorY += 3;

  const axeRows = result.axeBreakdown.map((item) => [
    normalizePdfText(item.axe.title),
    normalizePdfText(item.axe.handicapAnchor),
    normalizePdfText(item.axe.criteriaLabel),
    `${item.earnedPoints} / ${item.axe.maxPoints} pts`,
    `${item.percentage} %`,
  ]);

  axeRows.push([
    "TOTAL DE MON AUTO-EVALUATION",
    'Bilan complet des 10 Handicaps du Leader',
    '25 critères (0 à 4 pts)',
    `${result.totalScore} / ${result.maxScore} pts`,
    `${result.totalScore} %`,
  ]);

  autoTable(doc, {
    startY: cursorY,
    margin: {left: margin, right: margin},
    head: [["Pilier d'Auto-Évaluation", 'Ancrage dans le livre (Vol. 1 & 2)', 'Critères', 'Score', 'Taux']],
    body: axeRows,
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8.2,
      cellPadding: 2.5,
      textColor: slate900,
      lineColor: slate200,
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: violet,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    columnStyles: {
      0: {cellWidth: 46, fontStyle: 'bold'},
      1: {cellWidth: 56},
      2: {cellWidth: 32},
      3: {cellWidth: 26, halign: 'right', fontStyle: 'bold'},
      4: {cellWidth: 18, halign: 'right'},
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.row.index === axeRows.length - 1) {
        data.cell.styles.fillColor = [243, 239, 248];
        data.cell.styles.fontStyle = 'bold';
        data.cell.styles.textColor = violet;
      }
    },
  });

  // Section 2: Témoignage ouvert & Plan d'Action Pastoral 2027
  const afterAxesY =
    (doc as unknown as {lastAutoTable?: {finalY: number}}).lastAutoTable?.finalY ?? cursorY + 55;
  let planStartY = afterAxesY + 8;
  if (planStartY > 210) {
    doc.addPage();
    planStartY = 18;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...violet);
  doc.text(
    normalizePdfText("2. Réflexion Ouverte & Plan d'Action Pastoral pour 2027"),
    margin,
    planStartY
  );

  const testimonyText = result.plan2027.testimonyAnswer.trim() || 'Aucune réponse saisie.';
  autoTable(doc, {
    startY: planStartY + 3,
    margin: {left: margin, right: margin},
    head: [[normalizePdfText(`Question de Réflexion Ouverte : ${QUIZ_META.openQuestionPrompt}`)]],
    body: [[normalizePdfText(testimonyText)]],
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8.5,
      cellPadding: 3,
      textColor: slate900,
      lineColor: slate200,
      lineWidth: 0.2,
    },
    headStyles: {
      fillColor: violet,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
  });

  const afterTestimonyY =
    (doc as unknown as {lastAutoTable?: {finalY: number}}).lastAutoTable?.finalY ?? planStartY + 25;

  const h1 = result.plan2027.handicap1.trim() || '-';
  const h2 = result.plan2027.handicap2.trim() || '-';
  const r1 = result.plan2027.resolution1.trim() || '-';
  const r2 = result.plan2027.resolution2.trim() || '-';
  const r3 = result.plan2027.resolution3.trim() || '-';
  const mentor = result.plan2027.mentorName.trim() || 'Non renseigné';
  const reeval = result.plan2027.reevaluationDate.trim() || 'Non renseignée';

  autoTable(doc, {
    startY: afterTestimonyY + 4,
    margin: {left: margin, right: margin},
    head: [
      [
        normalizePdfText("1. Mes 2 handicaps majeurs identifiés en cette fin d'année"),
        normalizePdfText('2. Mes 3 résolutions concrètes devant Dieu pour 2027'),
        normalizePdfText('3. Engagement de redevabilité & suivi pastoral'),
      ],
    ],
    body: [
      [
        normalizePdfText(`• ${h1}\n• ${h2}`),
        normalizePdfText(`1. ${r1}\n2. ${r2}\n3. ${r3}`),
        normalizePdfText(`Père / Mentor de suivi :\n${mentor}\n\nDate de réévaluation :\n${reeval}`),
      ],
    ],
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8.3,
      cellPadding: 3,
      textColor: slate900,
      lineColor: slate200,
      lineWidth: 0.2,
      valign: 'top',
    },
    headStyles: {
      fillColor: violet,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.2,
    },
    columnStyles: {
      0: {cellWidth: 58},
      1: {cellWidth: 66},
      2: {cellWidth: 54},
    },
  });

  // Page 2+: Grille détaillée des 25 critères (C1 à C25)
  doc.addPage();
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...violet);
  doc.text(
    normalizePdfText("3. Grille détaillée d'Auto-Évaluation (Critères C1 à C25)"),
    margin,
    18
  );

  const criteriaRows = ASSESSMENT_CRITERIA.map((c) => {
    const score = result.ratings[c.id];
    const scaleItem = getRatingItem(score);
    return [
      c.code,
      normalizePdfText(`${c.axeTitle} (${c.handicapRef})\n${c.title} : ${c.description}`),
      score !== undefined ? `${score} / 4` : '- / 4',
      scaleItem ? normalizePdfText(`${scaleItem.label}\n(${scaleItem.descriptor})`) : 'Non noté',
    ];
  });

  autoTable(doc, {
    startY: 22,
    margin: {left: margin, right: margin, bottom: 18},
    head: [['N°', "Critère d'examen personnel devant Dieu", 'Note', 'Niveau']],
    body: criteriaRows,
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 7.8,
      cellPadding: 2.5,
      textColor: slate900,
      lineColor: slate200,
      lineWidth: 0.2,
      valign: 'top',
    },
    headStyles: {
      fillColor: violet,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
    },
    columnStyles: {
      0: {cellWidth: 11, halign: 'center', fontStyle: 'bold'},
      1: {cellWidth: 119},
      2: {cellWidth: 16, halign: 'center', fontStyle: 'bold'},
      3: {cellWidth: 32, halign: 'center'},
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 2) {
        const raw = String(data.cell.raw ?? '');
        if (raw.startsWith('3') || raw.startsWith('4')) {
          data.cell.styles.textColor = emerald;
        } else if (raw.startsWith('2')) {
          data.cell.styles.textColor = amberDark;
        } else {
          data.cell.styles.textColor = crimson;
        }
      }
    },
  });

  // Grille d'Interprétation officielle
  const afterCriteriaY =
    (doc as unknown as {lastAutoTable?: {finalY: number}}).lastAutoTable?.finalY ?? 220;
  let interpStartY = afterCriteriaY + 10;
  if (interpStartY > 225) {
    doc.addPage();
    interpStartY = 18;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.setTextColor(...violet);
  doc.text(
    normalizePdfText("4. Grille d'Interprétation officielle (Projection 2027)"),
    margin,
    interpStartY
  );

  const tierRows = INTERPRETATION_TIERS.map((tier) => [
    normalizePdfText(tier.rangeLabel),
    normalizePdfText(
      tier.id === result.interpretation.id ? `${tier.diagnostic} (Votre profil)` : tier.diagnostic
    ),
    normalizePdfText(tier.orientation2027),
  ]);

  autoTable(doc, {
    startY: interpStartY + 3.5,
    margin: {left: margin, right: margin, bottom: 18},
    head: [['Score obtenu', 'Diagnostic spirituel', "Orientation pour l'année 2027"]],
    body: tierRows,
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8,
      cellPadding: 2.6,
      textColor: slate900,
      lineColor: slate200,
      lineWidth: 0.2,
      valign: 'top',
    },
    headStyles: {
      fillColor: violet,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
    },
    columnStyles: {
      0: {cellWidth: 28, fontStyle: 'bold'},
      1: {cellWidth: 46, fontStyle: 'bold'},
      2: {cellWidth: 104},
    },
    didParseCell: (data) => {
      if (data.section === 'body') {
        const tier = INTERPRETATION_TIERS[data.row.index];
        if (tier && tier.id === result.interpretation.id) {
          data.cell.styles.fillColor = [243, 239, 248];
          if (data.column.index <= 1) {
            data.cell.styles.textColor = violet;
          }
        }
      }
    },
  });

  // Consistent footers
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    const pageHeight = doc.internal.pageSize.getHeight();
    doc.setDrawColor(...slate200);
    doc.setLineWidth(0.2);
    doc.line(margin, pageHeight - 13, pageWidth - margin, pageHeight - 13);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.setTextColor(...slate600);
    doc.text(
      normalizePdfText(
        `ICC Yaoundé — Grille d'Auto-Évaluation des Bergers (Projection 2027) · Berger : ${result.candidate.fullName}`
      ),
      margin,
      pageHeight - 8.5
    );
    doc.text(`Page ${i} sur ${totalPages}`, pageWidth - margin, pageHeight - 8.5, {
      align: 'right',
    });
  }

  const nameSlug = sanitizeFilenameSegment(result.candidate.fullName) || 'Berger';
  const dateSlug = completedDate.toISOString().slice(0, 10);
  const filename = `Auto_Evaluation_2027_${nameSlug}_${result.totalScore}sur100_${dateSlug}.pdf`;

  return {doc, filename};
}

export function generateEvaluationPdf(result: EvaluationResult): {filename: string} {
  const {doc, filename} = buildEvaluationPdf(result);
  doc.save(filename);
  return {filename};
}

export function canSharePdfFiles(): boolean {
  if (typeof navigator === 'undefined' || typeof File === 'undefined') return false;
  if (typeof navigator.share !== 'function' || typeof navigator.canShare !== 'function') {
    return false;
  }
  try {
    const testFile = new File([''], 'test.pdf', {type: 'application/pdf'});
    return navigator.canShare({files: [testFile]});
  } catch {
    return false;
  }
}

export async function shareEvaluationPdf(
  result: EvaluationResult
): Promise<{filename: string; shared: boolean}> {
  const {doc, filename} = buildEvaluationPdf(result);
  const blob = doc.output('blob');
  const file = new File([blob], filename, {type: 'application/pdf'});

  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      if (!navigator.canShare || navigator.canShare({files: [file]})) {
        await navigator.share({
          title: `Auto-Évaluation 2027 — ${result.candidate.fullName}`,
          text: `Score global : ${result.totalScore} / ${result.maxScore} (${result.interpretation.diagnostic}).`,
          files: [file],
        });
        return {filename, shared: true};
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') {
        return {filename, shared: false};
      }
    }
  }

  doc.save(filename);
  return {filename, shared: false};
}
