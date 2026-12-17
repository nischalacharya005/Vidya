import React, { useState, useEffect } from 'react';
import { QrCode, Zap, CheckCircle2, Trophy, Clock, ArrowLeft, Volume2, Users } from 'lucide-react';
import { LiveSessionState, Question } from '../../types';
import { wsClient } from '../../services/websocketClient';
import { QuizEngine } from '../../services/quizEngine';

interface ParticipantJoinClientProps {
  onBack: () => void;
  initialCode?: string;
}

export const ParticipantJoinClient: React.FC<ParticipantJoinClientProps> = ({
  onBack,
  initialCode
}) => {
  const [sessionCode, setSessionCode] = useState<string>(initialCode || '482917');
  const [participantName, setParticipantName] = useState<string>('Aarav');
  const [selectedTeamId, setSelectedTeamId] = useState<string>('t_1');
  const [isJoined, setIsJoined] = useState<boolean>(false);

  const [liveState, setLiveState] = useState<LiveSessionState | null>(null);
  const [hasBuzzed, setHasBuzzed] = useState<boolean>(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);

  useEffect(() => {
    wsClient.connect();
    const unsubscribe = wsClient.subscribeState((state) => {
      setLiveState(state);
    });
    return () => unsubscribe();
  }, []);

  const handleJoin = () => {
    if (!sessionCode.trim() || !participantName.trim()) {
      alert('Please enter session code and participant name.');
      return;
    }

    wsClient.joinSession(sessionCode, participantName, selectedTeamId);
    setIsJoined(true);
  };

  const handleBuzz = () => {
    if (hasBuzzed) return;
    setHasBuzzed(true);
    wsClient.pressBuzz(participantName, selectedTeamId, 'Team Everest');
  };

  const handleAnswer = (optionKey: string) => {
    setSelectedAnswer(optionKey);
    wsClient.submitAnswer(participantName, selectedTeamId, optionKey);
  };

  // Reset buzz/answer on new question
  useEffect(() => {
    setHasBuzzed(false);
    setSelectedAnswer(null);
  }, [liveState?.currentQuestionIndex]);

  if (!isJoined) {
    return (
      <div className="max-w-md mx-auto space-y-6 pb-24">
        <button
          onClick={onBack}
          className="text-xs font-bold text-slate-400 hover:text-white flex items-center space-x-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 space-y-6 shadow-xl text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-purple-600 to-indigo-600 text-white flex items-center justify-center mx-auto shadow-lg shadow-purple-500/20">
            <QrCode className="w-8 h-8" />
          </div>

          <div>
            <h1 className="text-2xl font-extrabold text-white">Join Live Quiz</h1>
            <p className="text-xs text-slate-400 mt-1">Enter host session code to participate & buzz in live.</p>
          </div>

          <div className="space-y-4 text-left">
            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-semibold uppercase">6-Digit Session Code</label>
              <input
                type="text"
                value={sessionCode}
                onChange={(e) => setSessionCode(e.target.value)}
                placeholder="e.g. 482917"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-3 text-lg font-mono font-bold text-amber-400 text-center tracking-widest focus:outline-none focus:border-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs text-slate-400 font-semibold uppercase">Your Name</label>
              <input
                type="text"
                value={participantName}
                onChange={(e) => setParticipantName(e.target.value)}
                placeholder="Enter your name"
                className="w-full bg-slate-800 border border-slate-700 rounded-xl px-4 py-2.5 text-sm text-slate-100"
              />
            </div>
          </div>

          <button
            onClick={handleJoin}
            className="w-full py-4 rounded-xl bg-gradient-to-r from-purple-600 via-indigo-600 to-blue-600 text-white font-extrabold text-sm shadow-lg shadow-purple-500/20 hover:scale-[1.01] transition-transform"
          >
            ENTER LIVE SESSION NOW
          </button>
        </div>
      </div>
    );
  }

  const currentQuestionId = liveState?.programTitle ? 'q_1' : undefined;
  const currentQuestion: Question | undefined = QuizEngine.getAllQuestions()[0];

  return (
    <div className="max-w-md mx-auto space-y-6 pb-24">
      {/* Top Joined Header */}
      <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 flex items-center justify-between text-xs">
        <div>
          <p className="font-bold text-white">{liveState?.programTitle || 'Live Competition'}</p>
          <p className="text-[10px] text-amber-400">Participant: {participantName}</p>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 font-bold border border-emerald-500/30">
          Connected Live
        </span>
      </div>

      {/* Main Interactive Screen */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6 shadow-xl text-center">
        {/* Countdown Timer */}
        {liveState?.timerRunning && (
          <div className="inline-flex items-center space-x-2 bg-slate-800 px-4 py-2 rounded-xl text-amber-400 font-mono font-bold text-sm">
            <Clock className="w-4 h-4" />
            <span>{liveState.timerSec}s Remaining</span>
          </div>
        )}

        {/* BUZZER ROUND HUGE BUTTON */}
        <div className="py-4 space-y-4">
          <button
            disabled={hasBuzzed || liveState?.status !== 'question_active'}
            onClick={handleBuzz}
            className={`w-48 h-48 rounded-full mx-auto flex flex-col items-center justify-center font-black text-2xl shadow-2xl transition-all border-4 ${
              hasBuzzed
                ? 'bg-emerald-600 border-emerald-400 text-white scale-95 shadow-emerald-500/30'
                : 'bg-gradient-to-b from-rose-500 via-red-600 to-rose-700 border-rose-400 text-white hover:scale-105 active:scale-95 shadow-rose-600/40 animate-pulse'
            }`}
          >
            <Zap className="w-12 h-12 mb-1 fill-current" />
            <span>{hasBuzzed ? 'BUZZED IN!' : 'BUZZ NOW'}</span>
          </button>
          <p className="text-xs text-slate-400">
            {hasBuzzed
              ? 'Your buzz timestamp recorded! Waiting for host adjudication.'
              : 'Tap instantly when you know the answer!'}
          </p>
        </div>

        {/* MCQ Option Selectors */}
        {currentQuestion && (
          <div className="space-y-2 pt-2 border-t border-slate-800">
            <p className="text-xs font-bold text-slate-300 uppercase text-left mb-2">Select Answer Option</p>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {['A', 'B', 'C', 'D'].map((opt) => (
                <button
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className={`p-3 rounded-xl border font-bold transition-all ${
                    selectedAnswer === opt
                      ? 'bg-amber-500 text-slate-950 border-amber-400'
                      : 'bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-700'
                  }`}
                >
                  Option {opt}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
