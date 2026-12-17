export type Difficulty = 'easy' | 'medium' | 'hard' | 'expert';

export type QuestionType = 'mcq' | 'true_false' | 'short_answer' | 'numeric' | 'image' | 'audio' | 'video';

export interface Question {
  id: string;
  category: string;
  subcategory: string;
  topic: string;
  question_type: QuestionType;
  question: string;
  option_a: string;
  option_b: string;
  option_c: string;
  option_d: string;
  correct_answer: string; // 'A', 'B', 'C', 'D' or exact string value
  explanation: string;
  difficulty: Difficulty;
  tags: string[];
  source?: string;
  image_reference?: string;
  audio_reference?: string;
  video_reference?: string;
  year?: number;
  language?: string;
  points?: number;
  time_limit_sec?: number;
}

export interface CategoryInfo {
  id: string;
  name: string;
  icon: string;
  image?: string;
  description: string;
  subcategories: string[];
  color: string;
  count?: number;
}

export type QuizMode = 
  | 'quick' 
  | 'classic' 
  | 'mixed' 
  | 'challenge' 
  | 'timed' 
  | 'practice' 
  | 'daily' 
  | 'random';

export interface QuizConfig {
  mode: QuizMode;
  category?: string;
  subcategory?: string;
  difficulty?: Difficulty | 'all';
  questionCount: number;
  timePerQuestionSec?: number;
}

export interface QuestionAnswer {
  questionId: string;
  selectedOption: string;
  isCorrect: boolean;
  timeSpentSec: number;
}

export interface QuizResult {
  id: string;
  timestamp: number;
  mode: QuizMode;
  category: string;
  score: number;
  totalQuestions: number;
  correctCount: number;
  incorrectCount: number;
  accuracy: number;
  timeTakenSeconds: number;
  answers: QuestionAnswer[];
}

export interface UserStats {
  questionsAnswered: number;
  correctAnswers: number;
  quizzesCompleted: number;
  bestScore: number;
  currentStreak: number;
  lastQuizDate?: string;
  categoryPerformance: Record<string, { answered: number; correct: number }>;
  incorrectQuestionIds: string[];
}

export interface Bookmark {
  questionId: string;
  createdAt: number;
  note?: string;
}

// Quiz Master Types
export interface Team {
  id: string;
  name: string;
  members: string[];
  score: number;
  roundScores: Record<string, number>;
}

export type RoundType = 'mcq' | 'true_false' | 'short_answer' | 'numeric' | 'image' | 'rapid_fire' | 'buzzer';

export interface QuizRound {
  id: string;
  title: string;
  type: RoundType;
  questionIds: string[];
  customQuestions?: Question[];
  pointsPerQuestion: number;
  negativePointsPerQuestion: number;
  timeLimitSec: number;
}

export interface QuizProgram {
  id: string;
  title: string;
  eventName: string;
  organizer: string;
  date: string;
  venue: string;
  description: string;
  rounds: QuizRound[];
  teams: Team[];
  createdAt: number;
  updatedAt: number;
}

export interface BuzzEvent {
  participantId: string;
  participantName: string;
  teamId: string;
  teamName: string;
  timestamp: number;
  responseTimeSec: number;
}

export interface ParticipantAnswer {
  participantId: string;
  participantName: string;
  teamId: string;
  answer: string;
  timestamp: number;
  isCorrect?: boolean;
}

export type LiveStatus = 
  | 'waiting' 
  | 'question_active' 
  | 'question_locked' 
  | 'answer_revealed' 
  | 'rapid_fire' 
  | 'buzzer_active' 
  | 'round_ended' 
  | 'finished';

export interface LiveSessionState {
  sessionCode: string;
  programId: string;
  programTitle: string;
  currentRoundIndex: number;
  currentQuestionIndex: number;
  status: LiveStatus;
  timerSec: number;
  timerRunning: boolean;
  connectedParticipants: { id: string; name: string; teamId: string; isHost?: boolean }[];
  participantAnswers: ParticipantAnswer[];
  buzzes: BuzzEvent[];
  rapidFireTeamId?: string;
  scores: Record<string, number>; // teamId -> score
}

export interface SavedEventResult {
  id: string;
  programId: string;
  programTitle: string;
  eventName: string;
  date: string;
  teams: Team[];
  winnerTeamId: string;
  roundsCompleted: number;
  totalQuestionsAsked: number;
  exportedAt: number;
}
