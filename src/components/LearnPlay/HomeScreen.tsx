import React, { useState } from 'react';
import { 
  Play, 
  Crown, 
  Calendar, 
  Zap, 
  Target, 
  Award, 
  ArrowRight,
  Atom,
  TrendingUp,
  Globe,
  Landmark,
  Palette,
  Compass,
  Clock,
  Shuffle,
  Terminal,
  Copy,
  Check,
  Code2,
  X
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { UserStats, QuizConfig } from '../../types';

interface HomeScreenProps {
  stats: UserStats;
  onStartQuiz: (config: QuizConfig) => void;
  onGoToQuizMaster: () => void;
  onSelectCategory: (categoryId: string) => void;
}

export const HomeScreen: React.FC<HomeScreenProps> = ({
  stats,
  onStartQuiz,
  onGoToQuizMaster,
  onSelectCategory
}) => {
  const [showPythonModal, setShowPythonModal] = useState(false);
  const [copiedCommand, setCopiedCommand] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedCommand(text);
    setTimeout(() => setCopiedCommand(null), 2000);
  };
  const getCategoryIcon = (iconName: string) => {
    switch (iconName) {
      case 'Atom': return Atom;
      case 'TrendingUp': return TrendingUp;
      case 'Globe': return Globe;
      case 'Landmark': return Landmark;
      case 'Palette': return Palette;
      default: return Compass;
    }
  };

  const accuracy = stats.questionsAnswered > 0
    ? Math.round((stats.correctAnswers / stats.questionsAnswered) * 100)
    : 0;

  return (
    <div className="space-y-8 pb-24">
      {/* Hero Welcome & Dual Core Action Header */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 p-6 sm:p-8 border border-slate-700/60 shadow-xl">
        <div className="absolute -right-12 -top-12 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 space-y-6">
          {/* Core Unmistakable Actions: PLAY vs HOST */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            {/* Play Solo */}
            <button
              onClick={() => onStartQuiz({ mode: 'quick', questionCount: 10 })}
              className="group relative overflow-hidden p-5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-bold text-left shadow-lg shadow-amber-500/20 hover:shadow-amber-500/30 hover:scale-[1.02] transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 rounded-xl bg-slate-950/20 flex items-center justify-center text-slate-950">
                    <Play className="w-6 h-6 fill-current" />
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold tracking-tight">PLAY SOLO</h3>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>

            {/* Host Quiz Master */}
            <button
              onClick={onGoToQuizMaster}
              className="group relative overflow-hidden p-5 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white font-bold text-left shadow-lg shadow-purple-500/20 hover:shadow-purple-500/30 hover:scale-[1.02] transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div>
                    <h3 className="text-lg font-extrabold tracking-tight">HOST A QUIZ</h3>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Quick Quiz Modes Row */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <button
          onClick={() => onStartQuiz({ mode: 'daily', questionCount: 10 })}
          className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/50 transition-all text-left group"
        >
          <div className="w-9 h-9 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Calendar className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-200 text-sm">Daily Challenge</h4>
          <p className="text-[11px] text-slate-400">Offline daily set</p>
        </button>

        <button
          onClick={() => onStartQuiz({ mode: 'mixed', questionCount: 15 })}
          className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-cyan-500/50 transition-all text-left group"
        >
          <div className="w-9 h-9 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Shuffle className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-200 text-sm">Mixed Knowledge</h4>
          <p className="text-[11px] text-slate-400">All categories</p>
        </button>

        <button
          onClick={() => onStartQuiz({ mode: 'timed', questionCount: 10, timePerQuestionSec: 15 })}
          className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-rose-500/50 transition-all text-left group"
        >
          <div className="w-9 h-9 rounded-xl bg-rose-500/10 text-rose-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Clock className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-200 text-sm">Timed Quiz</h4>
          <p className="text-[11px] text-slate-400">15s per question</p>
        </button>

        <button
          onClick={() => onStartQuiz({ mode: 'challenge', questionCount: 15 })}
          className="p-4 rounded-2xl bg-slate-900 border border-slate-800 hover:border-emerald-500/50 transition-all text-left group"
        >
          <div className="w-9 h-9 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="font-bold text-slate-200 text-sm">Challenge Mode</h4>
          <p className="text-[11px] text-slate-400">Escalating difficulty</p>
        </button>
      </div>

      {/* Stats Overview Snapshot */}
      <div className="bg-slate-900/80 rounded-2xl p-5 border border-slate-800">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-4">
          Personal Learning Progress
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/50">
            <p className="text-[11px] text-slate-400 font-medium">Answered</p>
            <p className="text-xl font-extrabold text-white mt-0.5">{stats.questionsAnswered}</p>
          </div>
          <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/50">
            <p className="text-[11px] text-slate-400 font-medium">Accuracy</p>
            <p className="text-xl font-extrabold text-emerald-400 mt-0.5">{accuracy}%</p>
          </div>
          <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/50">
            <p className="text-[11px] text-slate-400 font-medium">Completed</p>
            <p className="text-xl font-extrabold text-amber-400 mt-0.5">{stats.quizzesCompleted}</p>
          </div>
          <div className="bg-slate-800/50 p-3.5 rounded-xl border border-slate-700/50">
            <p className="text-[11px] text-slate-400 font-medium">Best Score</p>
            <p className="text-xl font-extrabold text-purple-400 mt-0.5">{stats.bestScore}</p>
          </div>
        </div>
      </div>

      {/* Pure Python Edition Showcase Card */}
      <div className="bg-gradient-to-r from-emerald-950/40 via-slate-900 to-cyan-950/40 border border-emerald-500/30 rounded-2xl p-5 shadow-lg relative overflow-hidden">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 relative z-10">
          <div className="flex items-start space-x-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center shrink-0">
              <Terminal className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-sm font-bold text-white tracking-wide">Pure Python Edition</h3>
                <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full font-bold border border-emerald-500/30">
                  100% Python Standard Library
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-0.5">
                Run natively in terminal, host local quizzes, or launch the built-in pure Python web server with <code className="text-amber-300 bg-slate-800 px-1 py-0.5 rounded">python3 vidya.py</code>
              </p>
            </div>
          </div>
          <button
            onClick={() => setShowPythonModal(true)}
            className="w-full sm:w-auto px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold rounded-xl text-xs flex items-center justify-center space-x-2 transition-all shrink-0"
          >
            <Code2 className="w-4 h-4" />
            <span>Python Commands & Code</span>
          </button>
        </div>
      </div>

      {/* Category Grid */}
      <div className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {CATEGORIES.map((cat) => {
            const Icon = getCategoryIcon(cat.icon);
            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className="group p-5 rounded-2xl bg-slate-900 border border-slate-800 hover:border-amber-500/40 transition-all cursor-pointer hover:shadow-lg hover:shadow-amber-500/5"
              >
                <div className="flex items-start justify-between">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${cat.color} flex items-center justify-center text-white shadow-md mb-3 group-hover:scale-105 transition-transform overflow-hidden`}>
                    {cat.image ? (
                      <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    ) : (
                      <Icon className="w-6 h-6" />
                    )}
                  </div>
                </div>
                <h3 className="font-bold text-slate-100 text-base mb-1 group-hover:text-amber-300 transition-colors">
                  {cat.name}
                </h3>
                <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
                <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
                  <span>{cat.subcategories.length} Subtopics</span>
                  <span className="text-amber-400/80 font-medium group-hover:translate-x-1 transition-transform inline-flex items-center">
                    Explore <ArrowRight className="w-3 h-3 ml-1" />
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Python Edition Modal */}
      {showPythonModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl relative">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                  <Terminal className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">Vidya Python Edition (vidya.py)</h3>
                  <p className="text-xs text-slate-400">Zero dependencies • Works on standard Python 3.8+</p>
                </div>
              </div>
              <button
                onClick={() => setShowPythonModal(false)}
                className="text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">Terminal CLI Commands</h4>
              
              {[
                { cmd: 'python3 vidya.py', desc: 'Interactive terminal GUI menu with all quiz & study modes' },
                { cmd: 'python3 vidya.py --blitz', desc: 'Instantly launch 10-question rapid quiz' },
                { cmd: 'python3 vidya.py --survival', desc: 'Sudden death mode: keep answering until your first error' },
                { cmd: 'python3 vidya.py --host', desc: 'Quiz Master mode for offline multi-team competitions' },
                { cmd: 'python3 vidya.py --notes', desc: 'Browse Historical Encyclopedia and Loksewa study notes' },
                { cmd: 'python3 vidya.py --search "Mesopotamia"', desc: 'Search question bank by keyword or topic' },
                { cmd: 'python3 vidya.py --web', desc: 'Launch pure Python local HTTP web server at localhost:8080' }
              ].map((item, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-slate-950 border border-slate-800/80">
                  <div>
                    <code className="text-xs font-mono text-emerald-400">{item.cmd}</code>
                    <p className="text-[11px] text-slate-400 mt-0.5">{item.desc}</p>
                  </div>
                  <button
                    onClick={() => copyToClipboard(item.cmd)}
                    className="ml-3 p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-xs flex items-center space-x-1 shrink-0"
                  >
                    {copiedCommand === item.cmd ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-emerald-400 text-[10px]">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span className="text-[10px]">Copy</span>
                      </>
                    )}
                  </button>
                </div>
              ))}
            </div>

            <div className="bg-slate-950/60 p-4 rounded-xl border border-slate-800 text-xs text-slate-300 space-y-2">
              <div className="font-bold text-white flex items-center gap-2">
                <span>📁 Project Files</span>
              </div>
              <p className="text-slate-400">
                The Python codebase is located at <code className="text-amber-300">/vidya.py</code> and <code className="text-amber-300">/app.py</code> with questions in <code className="text-cyan-300">/questions.json</code> and notes in <code className="text-cyan-300">/history_notes.json</code>.
              </p>
            </div>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowPythonModal(false)}
                className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-xl text-xs transition-colors"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
