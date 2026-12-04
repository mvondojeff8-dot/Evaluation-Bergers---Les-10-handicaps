export type OptionLetter = 'A' | 'B' | 'C' | 'D';

export interface QuizOption {
  letter: OptionLetter;
  text: string;
}

export interface QuizQuestion {
  id: number;
  volume: 1 | 2;
  handicapNumber: number;
  handicapTitle: string;
  blocId: string;
  points: number;
  prompt: string;
  options: QuizOption[];
  correctAnswer: OptionLetter;
  justification: string;
}

export interface RubricBloc {
  id: string;
  volume: 1 | 2;
  title: string;
  questionsLabel: string;
  questionIds: number[];
  maxPoints: number;
  competency: string;
}

export interface CandidateInfo {
  fullName: string;
  autoDownloadPdf: boolean;
}

export interface OpenEndedQuestion {
  id: string;
  title: string;
  prompt: string;
  placeholder: string;
}

export interface EvaluationResult {
  candidate: CandidateInfo;
  answers: Record<number, OptionLetter>;
  openAnswers: Record<string, string>;
  totalScore: number;
  maxScore: number;
  correctCount: number;
  totalQuestions: number;
  durationSeconds: number;
  completedAt: string;
  blocBreakdown: Array<{
    bloc: RubricBloc;
    earnedPoints: number;
    correctCount: number;
    totalCount: number;
    percentage: number;
  }>;
  volumeBreakdown: Array<{
    volume: 1 | 2;
    label: string;
    earnedPoints: number;
    maxPoints: number;
    correctCount: number;
    totalCount: number;
  }>;
  appreciation: {
    label: string;
    summary: string;
  };
}
