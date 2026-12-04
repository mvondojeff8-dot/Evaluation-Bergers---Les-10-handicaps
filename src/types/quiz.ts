export type RatingValue = 0 | 1 | 2 | 3 | 4;

export interface RatingScaleItem {
  value: RatingValue;
  label: string;
  descriptor: string;
}

export interface AssessmentCriterion {
  id: number;
  code: string;
  axeId: string;
  axeTitle: string;
  handicapRef: string;
  title: string;
  description: string;
}

export interface AssessmentAxe {
  id: string;
  title: string;
  shortTitle: string;
  handicapAnchor: string;
  criteriaLabel: string;
  criterionIds: number[];
  maxPoints: number;
}

export interface CandidateInfo {
  fullName: string;
  autoDownloadPdf: boolean;
}

export interface PastoralPlan2027 {
  testimonyAnswer: string;
  handicap1: string;
  handicap2: string;
  resolution1: string;
  resolution2: string;
  resolution3: string;
  mentorName: string;
  reevaluationDate: string;
}

export interface InterpretationTier {
  id: string;
  rangeLabel: string;
  minScore: number;
  maxScore: number;
  diagnostic: string;
  orientation2027: string;
  tone: 'mature' | 'growth' | 'alert' | 'critical';
}

export interface EvaluationResult {
  candidate: CandidateInfo;
  ratings: Record<number, RatingValue>;
  plan2027: PastoralPlan2027;
  totalScore: number;
  maxScore: number;
  durationSeconds: number;
  completedAt: string;
  axeBreakdown: Array<{
    axe: AssessmentAxe;
    earnedPoints: number;
    percentage: number;
  }>;
  interpretation: InterpretationTier;
}
