import { UserStats, Bookmark, QuizResult, QuizProgram, SavedEventResult } from '../types';

const STATS_KEY = 'vidya_user_stats';
const BOOKMARKS_KEY = 'vidya_bookmarks';
const RESULTS_KEY = 'vidya_quiz_results';
const PROGRAMS_KEY = 'vidya_quiz_programs';
const EVENTS_KEY = 'vidya_saved_events';
const SETTINGS_KEY = 'vidya_settings';

export interface AppSettings {
  theme: 'light' | 'dark' | 'system';
  soundEnabled: boolean;
  hapticsEnabled: boolean;
  defaultDurationSec: number;
  textSize: 'normal' | 'large' | 'xlarge';
}

const DEFAULT_SETTINGS: AppSettings = {
  theme: 'system',
  soundEnabled: true,
  hapticsEnabled: true,
  defaultDurationSec: 30,
  textSize: 'normal'
};

const DEFAULT_STATS: UserStats = {
  questionsAnswered: 0,
  correctAnswers: 0,
  quizzesCompleted: 0,
  bestScore: 0,
  currentStreak: 1,
  categoryPerformance: {},
  incorrectQuestionIds: []
};

export class StorageService {
  // Settings
  static getSettings(): AppSettings {
    try {
      const data = localStorage.getItem(SETTINGS_KEY);
      return data ? { ...DEFAULT_SETTINGS, ...JSON.parse(data) } : DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  }

  static saveSettings(settings: AppSettings): void {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings', e);
    }
  }

  // User Stats
  static getStats(): UserStats {
    try {
      const data = localStorage.getItem(STATS_KEY);
      return data ? { ...DEFAULT_STATS, ...JSON.parse(data) } : DEFAULT_STATS;
    } catch {
      return DEFAULT_STATS;
    }
  }

  static saveStats(stats: UserStats): void {
    try {
      localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch (e) {
      console.error('Failed to save stats', e);
    }
  }

  static updateStatsFromResult(result: QuizResult): UserStats {
    const stats = this.getStats();
    stats.questionsAnswered += result.totalQuestions;
    stats.correctAnswers += result.correctCount;
    stats.quizzesCompleted += 1;
    if (result.score > stats.bestScore) {
      stats.bestScore = result.score;
    }

    // Category performance
    const cat = result.category || 'general';
    if (!stats.categoryPerformance[cat]) {
      stats.categoryPerformance[cat] = { answered: 0, correct: 0 };
    }
    stats.categoryPerformance[cat].answered += result.totalQuestions;
    stats.categoryPerformance[cat].correct += result.correctCount;

    // Track incorrect question IDs for mistake review
    result.answers.forEach((ans) => {
      if (!ans.isCorrect) {
        if (!stats.incorrectQuestionIds.includes(ans.questionId)) {
          stats.incorrectQuestionIds.push(ans.questionId);
        }
      } else {
        // If answered correctly now, remove from incorrect list
        stats.incorrectQuestionIds = stats.incorrectQuestionIds.filter((id) => id !== ans.questionId);
      }
    });

    this.saveStats(stats);
    return stats;
  }

  // Bookmarks
  static getBookmarks(): Bookmark[] {
    try {
      const data = localStorage.getItem(BOOKMARKS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static toggleBookmark(questionId: string): boolean {
    const bookmarks = this.getBookmarks();
    const index = bookmarks.findIndex((b) => b.questionId === questionId);
    let isBookmarked = false;

    if (index >= 0) {
      bookmarks.splice(index, 1);
      isBookmarked = false;
    } else {
      bookmarks.push({ questionId, createdAt: Date.now() });
      isBookmarked = true;
    }

    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch (e) {
      console.error('Failed to save bookmarks', e);
    }
    return isBookmarked;
  }

  static isBookmarked(questionId: string): boolean {
    const bookmarks = this.getBookmarks();
    return bookmarks.some((b) => b.questionId === questionId);
  }

  // Quiz Results History
  static getQuizResults(): QuizResult[] {
    try {
      const data = localStorage.getItem(RESULTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static saveQuizResult(result: QuizResult): void {
    const results = this.getQuizResults();
    results.unshift(result);
    // keep last 50
    if (results.length > 50) results.pop();

    try {
      localStorage.setItem(RESULTS_KEY, JSON.stringify(results));
      this.updateStatsFromResult(result);
    } catch (e) {
      console.error('Failed to save quiz result', e);
    }
  }

  // Quiz Master Programs
  static getPrograms(): QuizProgram[] {
    try {
      const data = localStorage.getItem(PROGRAMS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static saveProgram(program: QuizProgram): void {
    const programs = this.getPrograms();
    const index = programs.findIndex((p) => p.id === program.id);
    program.updatedAt = Date.now();

    if (index >= 0) {
      programs[index] = program;
    } else {
      programs.unshift(program);
    }

    try {
      localStorage.setItem(PROGRAMS_KEY, JSON.stringify(programs));
    } catch (e) {
      console.error('Failed to save program', e);
    }
  }

  static deleteProgram(programId: string): void {
    const programs = this.getPrograms().filter((p) => p.id !== programId);
    try {
      localStorage.setItem(PROGRAMS_KEY, JSON.stringify(programs));
    } catch (e) {
      console.error('Failed to delete program', e);
    }
  }

  // Saved Event Results
  static getSavedEvents(): SavedEventResult[] {
    try {
      const data = localStorage.getItem(EVENTS_KEY);
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }

  static saveEventResult(eventResult: SavedEventResult): void {
    const events = this.getSavedEvents();
    events.unshift(eventResult);
    try {
      localStorage.setItem(EVENTS_KEY, JSON.stringify(events));
    } catch (e) {
      console.error('Failed to save event result', e);
    }
  }

  // Reset Data
  static resetAllData(): void {
    localStorage.removeItem(STATS_KEY);
    localStorage.removeItem(BOOKMARKS_KEY);
    localStorage.removeItem(RESULTS_KEY);
    localStorage.removeItem(PROGRAMS_KEY);
    localStorage.removeItem(EVENTS_KEY);
  }
}
