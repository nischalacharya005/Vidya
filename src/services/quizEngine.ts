import { Question, QuizConfig, QuizMode, Difficulty } from '../types';
import { generateExpandedQuestionBank } from '../data/questionsData';

export class QuizEngine {
  private static allQuestions: Question[] = generateExpandedQuestionBank();

  static getAllQuestions(): Question[] {
    return this.allQuestions;
  }

  static getQuestionById(id: string): Question | undefined {
    return this.allQuestions.find((q) => q.id === id);
  }

  static createQuiz(config: QuizConfig): Question[] {
    let pool = [...this.allQuestions];

    // Filter category
    if (config.category && config.category !== 'all') {
      pool = pool.filter((q) => q.category === config.category);
    }

    // Filter subcategory
    if (config.subcategory && config.subcategory !== 'all') {
      pool = pool.filter((q) => q.subcategory === config.subcategory);
    }

    // Filter difficulty
    if (config.difficulty && config.difficulty !== 'all') {
      pool = pool.filter((q) => q.difficulty === config.difficulty);
    }

    // Mode-specific logic
    if (config.mode === 'daily') {
      return this.getDailyChallengeQuestions();
    }

    if (config.mode === 'challenge') {
      // Sort by difficulty: easy -> medium -> hard -> expert
      const diffOrder: Record<Difficulty, number> = { easy: 1, medium: 2, hard: 3, expert: 4 };
      pool.sort((a, b) => diffOrder[a.difficulty] - diffOrder[b.difficulty]);
    } else {
      // Shuffle pool
      pool = this.shuffleArray(pool);
    }

    // Limit count
    const count = Math.min(config.questionCount || 10, pool.length);
    return pool.slice(0, Math.max(1, count));
  }

  static getDailyChallengeQuestions(): Question[] {
    const dateStr = new Date().toISOString().slice(0, 10); // YYYY-MM-DD
    let hash = 0;
    for (let i = 0; i < dateStr.length; i++) {
      hash = (hash << 5) - hash + dateStr.charCodeAt(i);
      hash |= 0;
    }
    const seed = Math.abs(hash);

    // Pick 10 deterministic questions based on date seed
    const pool = [...this.allQuestions];
    const selected: Question[] = [];
    const usedIndices = new Set<number>();

    for (let i = 0; i < 10 && i < pool.length; i++) {
      const index = (seed + i * 31) % pool.length;
      if (!usedIndices.has(index)) {
        usedIndices.add(index);
        selected.push(pool[index]);
      } else {
        // Fallback next index
        let next = (index + 1) % pool.length;
        while (usedIndices.has(next) && usedIndices.size < pool.length) {
          next = (next + 1) % pool.length;
        }
        usedIndices.add(next);
        selected.push(pool[next]);
      }
    }

    return selected;
  }

  static searchQuestions(query: string): Question[] {
    if (!query || query.trim().length === 0) return [];
    const q = query.toLowerCase().trim();

    return this.allQuestions.filter((item) => {
      const inText = item.question.toLowerCase().includes(q);
      const inTopic = item.topic.toLowerCase().includes(q);
      const inCat = item.category.toLowerCase().includes(q);
      const inSubcat = item.subcategory.toLowerCase().includes(q);
      const inExplanation = item.explanation.toLowerCase().includes(q);
      const inTags = item.tags.some((t) => t.toLowerCase().includes(q));

      return inText || inTopic || inCat || inSubcat || inExplanation || inTags;
    });
  }

  private static shuffleArray<T>(array: T[]): T[] {
    const arr = [...array];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }
}
