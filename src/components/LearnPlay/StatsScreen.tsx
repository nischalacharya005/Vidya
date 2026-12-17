import React from 'react';
import { BarChart3, Trophy, Target, Zap, Clock, Flame, Calendar, Award } from 'lucide-react';
import { StorageService } from '../../services/storage';
import { CATEGORIES } from '../../data/categories';

export const StatsScreen: React.FC = () => {
  const stats = StorageService.getStats();
  const history = StorageService.getQuizResults();

  const overallAccuracy = stats.questionsAnswered > 0
    ? Math.round((stats.correctAnswers / stats.questionsAnswered) * 100)
    : 0;

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Performance Analytics</h1>
        <p className="text-xs text-slate-400">Track accuracy, category strengths & quiz history locally.</p>
      </div>

      {/* Top Hero Stats Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-xs text-slate-400">
            <Target className="w-4 h-4 text-amber-400" />
            <span>Answered</span>
          </div>
          <p className="text-2xl font-extrabold text-white">{stats.questionsAnswered}</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-xs text-slate-400">
            <BarChart3 className="w-4 h-4 text-emerald-400" />
            <span>Accuracy</span>
          </div>
          <p className="text-2xl font-extrabold text-emerald-400">{overallAccuracy}%</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-xs text-slate-400">
            <Trophy className="w-4 h-4 text-purple-400" />
            <span>Best Score</span>
          </div>
          <p className="text-2xl font-extrabold text-purple-400">{stats.bestScore}</p>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
          <div className="flex items-center space-x-1.5 text-xs text-slate-400">
            <Flame className="w-4 h-4 text-orange-400" />
            <span>Streak</span>
          </div>
          <p className="text-2xl font-extrabold text-orange-400">{stats.currentStreak} Days</p>
        </div>
      </div>

      {/* Category Performance Breakdown */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
          Category Mastery
        </h2>

        <div className="space-y-4">
          {CATEGORIES.map((cat) => {
            const perf = stats.categoryPerformance[cat.id] || { answered: 0, correct: 0 };
            const catAcc = perf.answered > 0
              ? Math.round((perf.correct / perf.answered) * 100)
              : 0;

            return (
              <div key={cat.id} className="space-y-1.5">
                <div className="flex justify-between text-xs font-semibold">
                  <span className="text-slate-200">{cat.name}</span>
                  <span className="text-slate-400">{catAcc}% ({perf.correct}/{perf.answered})</span>
                </div>
                <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-amber-500 to-orange-500 h-full transition-all"
                    style={{ width: `${catAcc}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Quiz History Log */}
      <div className="space-y-3">
        <h2 className="text-sm font-bold text-slate-200 uppercase tracking-wider">
          Recent Quiz History
        </h2>

        {history.length === 0 ? (
          <div className="p-8 text-center bg-slate-900 rounded-2xl border border-slate-800 text-xs text-slate-500">
            No quiz history recorded yet. Complete a quiz to see your history!
          </div>
        ) : (
          <div className="space-y-2">
            {history.slice(0, 10).map((res) => (
              <div key={res.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <p className="font-bold text-slate-200 capitalize">{res.mode} Quiz — {res.category}</p>
                  <p className="text-[10px] text-slate-500">{new Date(res.timestamp).toLocaleDateString()} • {res.timeTakenSeconds}s</p>
                </div>
                <div className="text-right">
                  <p className="font-extrabold text-amber-400 text-sm">{res.score} pts</p>
                  <p className="text-[10px] text-emerald-400 font-medium">{res.accuracy}% Accuracy</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
