import {jsPDF} from 'jspdf';
import autoTable from 'jspdf-autotable';
import {OPEN_ENDED_QUESTIONS, QUIZ_QUESTIONS} from '../data/quizData';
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
      // Ignore preload failure; PDF still renders cleanly without image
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
  doc.setFontSize(9);
  doc.setTextColor(...amberDark);
  doc.text('RESEAU ICC YAOUNDE - EVALUATION DES BERGERS', margin, 18);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15.5);
  doc.setTextColor(...violet);
  doc.text(
    normalizePdfText("Rapport d'Évaluation : Les 10 Handicaps du Leader (Vol. 1 & 2)"),
    margin,
    25.5,
    {maxWidth: headerTextWidth}
  );

  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9);
  doc.setTextColor(...slate600);
  doc.text(
    normalizePdfText(
      "Support d'évaluation fidèle aux résumés de l'enseignement de l'Apôtre Yvan Castanou - Barème sur 100 points"
    ),
    margin,
    31.5,
    {maxWidth: headerTextWidth}
  );

  if (cachedLogoDataUrl) {
    try {
      doc.addImage(cachedLogoDataUrl, 'PNG', pageWidth - margin - 17, 12.5, 17, 18.5);
    } catch {
      // Skip image if jsPDF rejects format
    }
  }

  doc.setDrawColor(...violet);
  doc.setLineWidth(0.6);
  doc.line(margin, 36, pageWidth - margin, 36);

  // Candidate + Score Summary Card
  const cardTop = 42;
  const cardHeight = 36;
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

  // Left block: Candidate details
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8.5);
  doc.setTextColor(...amberDark);
  doc.text('IDENTIFICATION DU BERGER', margin + 5, cardTop + 8);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(13);
  doc.setTextColor(...slate900);
  doc.text(normalizePdfText(result.candidate.fullName), margin + 5, cardTop + 16);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...slate600);
  doc.text(normalizePdfText(`Date : ${formattedDate}`), margin + 5, cardTop + 23);
  doc.text(
    normalizePdfText(`Durée de l'évaluation : ${formatDuration(result.durationSeconds)}`),
    margin + 5,
    cardTop + 29
  );

  // Right block: Final Score Box
  const scoreBoxWidth = 54;
  const scoreBoxX = pageWidth - margin - scoreBoxWidth - 4;
  doc.setFillColor(...violet);
  doc.roundedRect(scoreBoxX, cardTop + 4, scoreBoxWidth, cardHeight - 8, 2, 2, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(8);
  doc.setTextColor(236, 232, 244);
  doc.text('NOTE FINALE', scoreBoxX + scoreBoxWidth / 2, cardTop + 10.5, {align: 'center'});

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(20);
  doc.setTextColor(...amberBright);
  doc.text(
    `${result.totalScore} / ${result.maxScore}`,
    scoreBoxX + scoreBoxWidth / 2,
    cardTop + 19.5,
    {align: 'center'}
  );

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text(
    `${result.correctCount} / ${result.totalQuestions} bonnes réponses`,
    scoreBoxX + scoreBoxWidth / 2,
    cardTop + 26.5,
    {align: 'center'}
  );

  // Appreciation summary
  let cursorY = cardTop + cardHeight + 8;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(...violet);
  doc.text(
    normalizePdfText(`Appréciation globale : ${result.appreciation.label}`),
    margin,
    cursorY
  );

  cursorY += 5;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(...slate600);
  const appreciationLines = doc.splitTextToSize(
    normalizePdfText(result.appreciation.summary),
    contentWidth
  );
  doc.text(appreciationLines, margin, cursorY);
  cursorY += appreciationLines.length * 4.5 + 5;

  // Section 1: Breakdown by Bloc
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...violet);
  doc.text(
    normalizePdfText('1. Répartition des résultats par volume et par handicap (100 points)'),
    margin,
    cursorY
  );
  cursorY += 3;

  const blocRows = result.blocBreakdown.map((item) => [
    normalizePdfText(item.bloc.title),
    normalizePdfText(item.bloc.questionsLabel),
    `${item.correctCount} / ${item.totalCount}`,
    `${item.earnedPoints} / ${item.bloc.maxPoints} pts`,
    `${item.percentage} %`,
  ]);

  blocRows.push([
    'TOTAL GENERAL (VOLUMES 1 & 2)',
    '25 questions',
    `${result.correctCount} / ${result.totalQuestions}`,
    `${result.totalScore} / ${result.maxScore} pts`,
    `${result.totalScore} %`,
  ]);

  autoTable(doc, {
    startY: cursorY,
    margin: {left: margin, right: margin},
    head: [['Volume & Thématique', 'Questions', 'Réussite', 'Score obtenu', 'Taux']],
    body: blocRows,
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8.5,
      cellPadding: 2.8,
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
      0: {cellWidth: 74},
      1: {cellWidth: 34},
      2: {cellWidth: 22, halign: 'center'},
      3: {cellWidth: 28, halign: 'right', fontStyle: 'bold'},
      4: {cellWidth: 20, halign: 'right'},
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.row.index === blocRows.length - 1) {
        data.cell.styles.fillColor = [243, 239, 248];
        data.cell.styles.fontStyle = 'bold';
        data.cell.styles.textColor = violet;
      }
    },
  });

  // Volume summary strip below table 1
  const afterTable1Y = (doc as unknown as {lastAutoTable?: {finalY: number}}).lastAutoTable?.finalY ?? cursorY + 60;
  if (afterTable1Y + 20 < 270) {
    const v1 = result.volumeBreakdown[0];
    const v2 = result.volumeBreakdown[1];
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...slate900);
    doc.text(
      normalizePdfText(
        `Synthèse par volume :   Volume 1 : ${v1.earnedPoints} / ${v1.maxPoints} pts (${v1.correctCount}/${v1.totalCount})     |     Volume 2 : ${v2.earnedPoints} / ${v2.maxPoints} pts (${v2.correctCount}/${v2.totalCount})`
      ),
      margin,
      afterTable1Y + 8
    );
  }

  // Page 2: Detailed Correction Grid
  doc.addPage();
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...violet);
  doc.text(
    normalizePdfText('2. Grille détaillée des réponses et justifications (Q1 à Q25)'),
    margin,
    18
  );

  const detailRows = QUIZ_QUESTIONS.map((q) => {
    const userChoice = result.answers[q.id];
    const isCorrect = userChoice === q.correctAnswer;
    const selectedOptionText = q.options.find((opt) => opt.letter === userChoice)?.text ?? 'Aucune réponse';
    const correctOptionText = q.options.find((opt) => opt.letter === q.correctAnswer)?.text ?? '';

    const questionSummary = [
      `${q.prompt}`,
      `Votre choix (${userChoice ?? '-'}) : ${selectedOptionText}`,
      !isCorrect ? `Réponse attendue (${q.correctAnswer}) : ${correctOptionText}` : '',
      `Justification : ${q.justification}`,
    ]
      .filter(Boolean)
      .join('\n');

    return [
      `Q${q.id}`,
      normalizePdfText(questionSummary),
      userChoice ?? '-',
      q.correctAnswer,
      isCorrect ? `+${q.points} pts` : '0 pt',
      isCorrect ? 'Correct' : 'Incorrect',
    ];
  });

  autoTable(doc, {
    startY: 22,
    margin: {left: margin, right: margin, bottom: 18},
    head: [['N°', 'Question, réponse choisie et justification', 'Choix', 'Rép.', 'Barème', 'Statut']],
    body: detailRows,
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
      0: {cellWidth: 10, halign: 'center', fontStyle: 'bold'},
      1: {cellWidth: 112},
      2: {cellWidth: 12, halign: 'center', fontStyle: 'bold'},
      3: {cellWidth: 12, halign: 'center', fontStyle: 'bold'},
      4: {cellWidth: 15, halign: 'right'},
      5: {cellWidth: 17, halign: 'center', fontStyle: 'bold'},
    },
    didParseCell: (data) => {
      if (data.section === 'body' && data.column.index === 5) {
        const isOk = data.cell.raw === 'Correct';
        data.cell.styles.textColor = isOk ? emerald : crimson;
      }
      if (data.section === 'body' && data.column.index === 4) {
        const isZero = data.cell.raw === '0 pt';
        data.cell.styles.textColor = isZero ? crimson : emerald;
      }
    },
  });

  // Section 3: Personal Self-Evaluation (Open-ended questions)
  const afterDetailTableY =
    (doc as unknown as {lastAutoTable?: {finalY: number}}).lastAutoTable?.finalY ?? 240;

  let openSectionStartY = afterDetailTableY + 12;
  if (openSectionStartY > 235) {
    doc.addPage();
    openSectionStartY = 18;
  }

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11.5);
  doc.setTextColor(...violet);
  doc.text(
    normalizePdfText('3. Évaluation personnelle du berger (Questions ouvertes)'),
    margin,
    openSectionStartY
  );

  const openRows = OPEN_ENDED_QUESTIONS.map((oq) => {
    const answerText = (result.openAnswers[oq.id] ?? '').trim();
    return [
      normalizePdfText(`${oq.title}\n${oq.prompt}`),
      normalizePdfText(answerText || 'Aucune réponse saisie.'),
    ];
  });

  autoTable(doc, {
    startY: openSectionStartY + 4,
    margin: {left: margin, right: margin, bottom: 18},
    head: [['Question ouverte', 'Réponse personnelle du berger']],
    body: openRows,
    theme: 'grid',
    styles: {
      font: 'helvetica',
      fontSize: 8.5,
      cellPadding: 3.5,
      textColor: slate900,
      lineColor: slate200,
      lineWidth: 0.2,
      valign: 'top',
    },
    headStyles: {
      fillColor: violet,
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8.5,
    },
    columnStyles: {
      0: {cellWidth: 74, fontStyle: 'bold'},
      1: {cellWidth: 104},
    },
  });

  // Add consistent footers to all pages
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
        `ICC Yaoundé - Évaluation des Bergers (Vol. 1 & 2) · Berger : ${result.candidate.fullName}`
      ),
      margin,
      pageHeight - 8.5
    );
    doc.text(`Page ${i} sur ${totalPages}`, pageWidth - margin, pageHeight - 8.5, {
      align: 'right',
    });
  }

  const nameSlug = sanitizeFilenameSegment(result.candidate.fullName) || 'Participant';
  const dateSlug = completedDate.toISOString().slice(0, 10);
  const filename = `Evaluation_Bergers_${nameSlug}_${result.totalScore}sur100_${dateSlug}.pdf`;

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
          title: `Évaluation des Bergers — ${result.candidate.fullName}`,
          text: `Note obtenue : ${result.totalScore} / ${result.maxScore} (${result.correctCount}/${result.totalQuestions} bonnes réponses).`,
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
