import React, { useState, useEffect } from 'react';
import { Award, Clock, Minimize2, Trophy, Zap } from 'lucide-react';
import { QuizProgram, LiveSessionState, Question } from '../../types';
import { wsClient } from '../../services/websocketClient';
import { QuizEngine } from '../../services/quizEngine';

interface PresentationModeProps {
  program: QuizProgram;
  sessionCode: string;
  onExitPresentation: () => void;
}

export const PresentationMode: React.FC<PresentationModeProps> = ({
  program,
  sessionCode,
  onExitPresentation
}) => {
  const [liveState, setLiveState] = useState<LiveSessionState | null>(null);

  useEffect(() => {
    const unsubscribe = wsClient.subscribeState((state) => {
      setLiveState(state);
    });
    return () => unsubscribe();
  }, []);

  if (!liveState) {
    return <div className="p-12 text-center text-white text-2xl font-bold">Connecting Projector View...</div>;
  }

  const currentRound = program.rounds[liveState.currentRoundIndex];
  const questionId = currentRound?.questionIds[liveState.currentQuestionIndex];
  const currentQuestion: Question | undefined = questionId ? QuizEngine.getQuestionById(questionId) : undefined;

  // Rank teams by score
  const rankedTeams = [...program.teams].sort((a, b) => {
    const scoreA = liveState.scores[a.id] || 0;
    const scoreB = liveState.scores[b.id] || 0;
    return scoreB - scoreA;
  });

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 text-slate-100 flex flex-col justify-between p-8 sm:p-12 font-sans select-none overflow-hidden">
      {/* Top Projector Bar */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-6">
        <div>
          <span className="text-sm font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-4 py-1.5 rounded-full border border-amber-400/20">
            {program.eventName}
          </span>
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight mt-2">
            {program.title}
          </h1>
        </div>

        <div className="flex items-center space-x-6">
          <div className="text-right">
            <p className="text-xs uppercase font-bold text-slate-400">Join Code</p>
            <p className="text-2xl font-black text-amber-400 font-mono tracking-widest">{sessionCode}</p>
          </div>

          <button
            onClick={onExitPresentation}
            className="p-3 rounded-2xl bg-slate-900 text-slate-400 hover:text-white border border-slate-800"
            title="Exit Presentation Mode"
          >
            <Minimize2 className="w-6 h-6" />
          </button>
        </div>
      </div>

      {/* Main Center Stage: Huge Question & Timer */}
      <div className="my-auto max-w-5xl mx-auto w-full space-y-8 text-center">
        <div className="inline-flex items-center space-x-3 bg-slate-900 px-6 py-2 rounded-2xl border border-slate-800 text-slate-300 text-sm font-bold uppercase tracking-wider">
          <span>{currentRound?.title}</span>
          <span>•</span>
          <span className="text-amber-400">Question {liveState.currentQuestionIndex + 1}/{currentRound?.questionIds.length || 0}</span>
        </div>

        {/* Big Countdown Timer */}
        {liveState.timerRunning && (
          <div className="inline-flex items-center space-x-3 bg-slate-900/90 px-8 py-3 rounded-3xl border border-slate-800 shadow-2xl">
            <Clock className="w-8 h-8 text-amber-400 animate-spin" />
            <span className="text-5xl font-black text-white font-mono tracking-wider">{liveState.timerSec}s</span>
          </div>
        )}

        {/* Question Text */}
        <div className="bg-slate-900/90 rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl space-y-8">
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white leading-tight">
            {currentQuestion?.question || 'Waiting for Question...'}
          </h2>

          {/* Options Grid */}
          {currentQuestion && (
            <div className="grid grid-cols-2 gap-4 text-left">
              {[
                { key: 'A', text: currentQuestion.option_a },
                { key: 'B', text: currentQuestion.option_b },
                { key: 'C', text: currentQuestion.option_c },
                { key: 'D', text: currentQuestion.option_d }
              ].map((opt) => {
                const isCorrect = opt.key === currentQuestion.correct_answer;
                const isRevealed = liveState.status === 'answer_revealed';

                return (
                  <div
                    key={opt.key}
                    className={`p-5 rounded-2xl border text-lg font-bold transition-all ${
                      isRevealed && isCorrect
                        ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 scale-[1.02] shadow-lg shadow-emerald-500/20'
                        : 'bg-slate-800/80 border-slate-700/80 text-slate-200'
                    }`}
                  >
                    <span className="text-amber-400 mr-3">{opt.key}:</span>
                    {opt.text}
                  </div>
                );
              })}
            </div>
          )}

          {/* Answer Explanation Banner */}
          {liveState.status === 'answer_revealed' && currentQuestion && (
            <div className="p-6 rounded-2xl bg-slate-800/90 border border-slate-700 text-left text-sm text-slate-200 space-y-2 animate-fadeIn">
              <p className="text-amber-400 font-extrabold uppercase text-xs">Correct Answer: {currentQuestion.correct_answer}</p>
              <p className="leading-relaxed">{currentQuestion.explanation}</p>
            </div>
          )}
        </div>
      </div>

      {/* Bottom Ranked Live Scoreboard Banner */}
      <div className="border-t border-slate-800 pt-6">
        <div className="flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-amber-400 mb-3">
          <Trophy className="w-4 h-4" />
          <span>Live Projector Leaderboard</span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {rankedTeams.map((team, idx) => {
            const score = liveState.scores[team.id] || 0;
            return (
              <div
                key={team.id}
                className={`p-4 rounded-2xl border flex items-center justify-between transition-all ${
                  idx === 0
                    ? 'bg-amber-500/10 border-amber-500/40 text-amber-300'
                    : 'bg-slate-900 border-slate-800 text-slate-200'
                }`}
              >
                <div className="flex items-center space-x-3">
                  <span className="text-lg font-black text-amber-400">#{idx + 1}</span>
                  <div>
                    <p className="font-bold text-sm">{team.name}</p>
                    <p className="text-[10px] text-slate-400">{team.members.join(', ')}</p>
                  </div>
                </div>
                <span className="text-xl font-extrabold">{score} pts</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
