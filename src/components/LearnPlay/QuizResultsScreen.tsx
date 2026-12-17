import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { Trophy, CheckCircle2, XCircle, Clock, RotateCcw, Home, BookOpen, ChevronDown, ChevronUp, Award } from 'lucide-react';
import { QuizResult, Question } from '../../types';
import { QuizEngine } from '../../services/quizEngine';

interface QuizResultsScreenProps {
  result: QuizResult;
  onTryAgain: () => void;
  onNewQuiz: () => void;
  onGoHome: () => void;
}

export const QuizResultsScreen: React.FC<QuizResultsScreenProps> = ({
  result,
  onTryAgain,
  onNewQuiz,
  onGoHome
}) => {
  const [showReview, setShowReview] = useState<boolean>(false);

  useEffect(() => {
    if (result.accuracy >= 70) {
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 }
      });
    }
  }, [result]);

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-24">
      {/* Score Hero Card */}
      <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-3xl p-8 border border-slate-700 text-center space-y-6 shadow-2xl relative overflow-hidden">
        <div className="w-16 h-16 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center mx-auto border border-amber-500/30">
          <Trophy className="w-8 h-8" />
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
            Quiz Complete
          </span>
          <h1 className="text-3xl font-extrabold text-white mt-3">
            {result.accuracy >= 80 ? 'Outstanding Knowledge!' : result.accuracy >= 50 ? 'Great Learning Effort!' : 'Keep Practicing!'}
          </h1>
          <p className="text-xs text-slate-400 mt-1">{result.category}</p>
        </div>

        {/* Score Numbers */}
        <div className="grid grid-cols-3 gap-3 bg-slate-900/80 p-4 rounded-2xl border border-slate-800">
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Score</p>
            <p className="text-2xl font-extrabold text-amber-400">{result.score}</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Accuracy</p>
            <p className="text-2xl font-extrabold text-emerald-400">{result.accuracy}%</p>
          </div>
          <div>
            <p className="text-[10px] uppercase font-bold text-slate-400">Time</p>
            <p className="text-2xl font-extrabold text-cyan-400">{result.timeTakenSeconds}s</p>
          </div>
        </div>

        {/* Accuracy Breakdown */}
        <div className="flex items-center justify-center space-x-6 text-xs font-semibold">
          <div className="flex items-center space-x-1.5 text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            <span>{result.correctCount} Correct</span>
          </div>
          <div className="flex items-center space-x-1.5 text-rose-400">
            <XCircle className="w-4 h-4" />
            <span>{result.incorrectCount} Incorrect</span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2">
          <button
            onClick={() => setShowReview(!showReview)}
            className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center space-x-1 border border-slate-700 transition-colors"
          >
            <BookOpen className="w-4 h-4" />
            <span>{showReview ? 'Hide Review' : 'Review'}</span>
          </button>

          <button
            onClick={onTryAgain}
            className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center space-x-1 border border-slate-700 transition-colors"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Try Again</span>
          </button>

          <button
            onClick={onNewQuiz}
            className="p-3 rounded-xl bg-amber-500 text-slate-950 hover:bg-amber-400 text-xs font-bold flex items-center justify-center space-x-1 transition-colors"
          >
            <Award className="w-4 h-4" />
            <span>New Quiz</span>
          </button>

          <button
            onClick={onGoHome}
            className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center justify-center space-x-1 border border-slate-700 transition-colors"
          >
            <Home className="w-4 h-4" />
            <span>Home</span>
          </button>
        </div>
      </div>

      {/* Review Answers List */}
      {showReview && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white tracking-tight">Question-by-Question Review</h2>
          <div className="space-y-3">
            {result.answers.map((ans, idx) => {
              const q = QuizEngine.getQuestionById(ans.questionId);
              if (!q) return null;

              return (
                <div key={idx} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-start justify-between">
                    <span className="text-xs font-bold text-slate-400">Question {idx + 1}</span>
                    {ans.isCorrect ? (
                      <span className="text-xs font-bold text-emerald-400 flex items-center space-x-1 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        <span>Correct</span>
                      </span>
                    ) : (
                      <span className="text-xs font-bold text-rose-400 flex items-center space-x-1 bg-rose-500/10 px-2.5 py-0.5 rounded-full border border-rose-500/20">
                        <XCircle className="w-3.5 h-3.5" />
                        <span>Incorrect</span>
                      </span>
                    )}
                  </div>

                  <p className="text-sm font-semibold text-slate-100">{q.question}</p>

                  <div className="text-xs space-y-1.5 bg-slate-800/50 p-3 rounded-xl border border-slate-700/50">
                    <p className={ans.isCorrect ? 'text-emerald-400 font-medium' : 'text-rose-400 font-medium'}>
                      Your Choice: {ans.selectedOption}
                    </p>
                    {!ans.isCorrect && (
                      <p className="text-emerald-400 font-bold">
                        Correct Answer: {q.correct_answer}
                      </p>
                    )}
                    <p className="text-slate-300 pt-1 leading-relaxed border-t border-slate-700/50">
                      <span className="text-amber-400 font-semibold">Explanation: </span>
                      {q.explanation}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
