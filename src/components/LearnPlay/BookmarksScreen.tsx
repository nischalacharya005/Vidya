import React, { useState } from 'react';
import { Bookmark, AlertTriangle, Play, Trash2, CheckCircle2 } from 'lucide-react';
import { StorageService } from '../../services/storage';
import { QuizEngine } from '../../services/quizEngine';
import { Question, QuizConfig } from '../../types';

interface BookmarksScreenProps {
  onStartQuiz: (config: QuizConfig) => void;
}

export const BookmarksScreen: React.FC<BookmarksScreenProps> = ({ onStartQuiz }) => {
  const [activeTab, setActiveTab] = useState<'bookmarks' | 'mistakes'>('bookmarks');
  const [bookmarks, setBookmarks] = useState(StorageService.getBookmarks());
  const stats = StorageService.getStats();

  const handleRemoveBookmark = (questionId: string) => {
    StorageService.toggleBookmark(questionId);
    setBookmarks(StorageService.getBookmarks());
  };

  const bookmarkedQuestions: Question[] = bookmarks
    .map((b) => QuizEngine.getQuestionById(b.questionId))
    .filter((q): q is Question => q !== undefined);

  const mistakeQuestions: Question[] = stats.incorrectQuestionIds
    .map((id) => QuizEngine.getQuestionById(id))
    .filter((q): q is Question => q !== undefined);

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">My Knowledge Collection</h1>
        <p className="text-xs text-slate-400">Saved bookmarks & mistake review to reinforce weak areas.</p>
      </div>

      {/* Tab Selector */}
      <div className="flex bg-slate-900 p-1 rounded-2xl border border-slate-800">
        <button
          onClick={() => setActiveTab('bookmarks')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
            activeTab === 'bookmarks'
              ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>Bookmarked ({bookmarkedQuestions.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('mistakes')}
          className={`flex-1 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center space-x-2 transition-all ${
            activeTab === 'mistakes'
              ? 'bg-rose-500 text-white shadow-md shadow-rose-500/20'
              : 'text-slate-400 hover:text-white'
          }`}
        >
          <AlertTriangle className="w-4 h-4" />
          <span>Mistake Review ({mistakeQuestions.length})</span>
        </button>
      </div>

      {/* Bookmarks Tab View */}
      {activeTab === 'bookmarks' && (
        <div className="space-y-4">
          {bookmarkedQuestions.length > 0 && (
            <button
              onClick={() =>
                onStartQuiz({
                  mode: 'practice',
                  questionCount: bookmarkedQuestions.length
                })
              }
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-amber-400 font-bold text-xs flex items-center justify-center space-x-2 border border-slate-700"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>PRACTICE BOOKMARKED QUESTIONS</span>
            </button>
          )}

          {bookmarkedQuestions.length === 0 ? (
            <div className="p-12 text-center bg-slate-900 rounded-3xl border border-slate-800 space-y-3">
              <Bookmark className="w-10 h-10 text-slate-600 mx-auto" />
              <p className="text-sm font-semibold text-slate-300">No bookmarked questions yet</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Tap the bookmark icon during any quiz to save questions for later review.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {bookmarkedQuestions.map((q) => (
                <div key={q.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 bg-amber-400/10 px-2.5 py-0.5 rounded-md border border-amber-400/20">
                      {q.category.replace('_', ' & ')}
                    </span>
                    <button
                      onClick={() => handleRemoveBookmark(q.id)}
                      className="text-slate-500 hover:text-rose-400 p-1"
                      title="Remove Bookmark"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="text-sm font-semibold text-slate-100">{q.question}</p>

                  <div className="text-xs bg-slate-800/60 p-3 rounded-xl border border-slate-700/60 space-y-1">
                    <p className="text-emerald-400 font-bold">Answer: {q.correct_answer}</p>
                    <p className="text-slate-300 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Mistake Review Tab View */}
      {activeTab === 'mistakes' && (
        <div className="space-y-4">
          {mistakeQuestions.length > 0 && (
            <button
              onClick={() =>
                onStartQuiz({
                  mode: 'practice',
                  questionCount: mistakeQuestions.length
                })
              }
              className="w-full py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-rose-400 font-bold text-xs flex items-center justify-center space-x-2 border border-slate-700"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>PRACTICE MISTAKE QUESTIONS</span>
            </button>
          )}

          {mistakeQuestions.length === 0 ? (
            <div className="p-12 text-center bg-slate-900 rounded-3xl border border-slate-800 space-y-3">
              <CheckCircle2 className="w-10 h-10 text-emerald-500 mx-auto" />
              <p className="text-sm font-semibold text-slate-300">No pending mistakes!</p>
              <p className="text-xs text-slate-500 max-w-xs mx-auto">
                Questions you answer incorrectly during quizzes will automatically appear here until you master them.
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {mistakeQuestions.map((q) => (
                <div key={q.id} className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-3">
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-rose-400 bg-rose-400/10 px-2.5 py-0.5 rounded-md border border-rose-400/20">
                      Weak Area: {q.subcategory}
                    </span>
                  </div>

                  <p className="text-sm font-semibold text-slate-100">{q.question}</p>

                  <div className="text-xs bg-slate-800/60 p-3 rounded-xl border border-slate-700/60 space-y-1">
                    <p className="text-emerald-400 font-bold">Correct Answer: {q.correct_answer}</p>
                    <p className="text-slate-300 leading-relaxed">{q.explanation}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
