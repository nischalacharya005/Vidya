import React, { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { 
  Play, 
  Pause, 
  ArrowRight, 
  Lock, 
  Eye, 
  Award, 
  Users, 
  Clock, 
  Monitor, 
  Zap, 
  QrCode, 
  CheckCircle2, 
  XCircle, 
  Plus, 
  Minus,
  ArrowLeft,
  Volume2
} from 'lucide-react';
import { QuizProgram, LiveSessionState, Question } from '../../types';
import { wsClient } from '../../services/websocketClient';
import { QuizEngine } from '../../services/quizEngine';

interface LiveHostScreenProps {
  program: QuizProgram;
  sessionCode: string;
  onOpenPresentationMode: () => void;
  onExitHost: () => void;
}

export const LiveHostScreen: React.FC<LiveHostScreenProps> = ({
  program,
  sessionCode,
  onOpenPresentationMode,
  onExitHost
}) => {
  const [liveState, setLiveState] = useState<LiveSessionState | null>(null);
  const [showQRModal, setShowQRModal] = useState<boolean>(false);

  useEffect(() => {
    wsClient.createSession(sessionCode, program);
    const unsubscribe = wsClient.subscribeState((state) => {
      setLiveState(state);
    });
    return () => unsubscribe();
  }, [program, sessionCode]);

  // Host Timer ticker
  useEffect(() => {
    if (liveState?.timerRunning && liveState.timerSec > 0) {
      const timer = setInterval(() => {
        const nextTimer = liveState.timerSec - 1;
        wsClient.sendHostAction('update_timer', {
          timerSec: nextTimer,
          timerRunning: nextTimer > 0
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [liveState?.timerRunning, liveState?.timerSec]);

  if (!liveState) {
    return (
      <div className="p-8 text-center text-slate-300">
        Initializing Live Host Session...
      </div>
    );
  }

  const currentRound = program.rounds[liveState.currentRoundIndex];
  const questionId = currentRound?.questionIds[liveState.currentQuestionIndex];
  const currentQuestion: Question | undefined = questionId ? QuizEngine.getQuestionById(questionId) : undefined;

  const joinUrl = `${window.location.protocol}//${window.location.host}?join=${sessionCode}`;

  const handleStartQuestion = () => {
    wsClient.sendHostAction('set_status', { status: 'question_active' });
    wsClient.sendHostAction('update_timer', {
      timerSec: currentRound?.timeLimitSec || 30,
      timerRunning: true
    });
  };

  const handleLockResponses = () => {
    wsClient.sendHostAction('set_status', { status: 'question_locked' });
    wsClient.sendHostAction('update_timer', {
      timerSec: liveState.timerSec,
      timerRunning: false
    });
  };

  const handleRevealAnswer = () => {
    wsClient.sendHostAction('set_status', { status: 'answer_revealed' });
  };

  const handleNextQuestion = () => {
    wsClient.sendHostAction('next_question');
  };

  const handleAwardPoints = (teamId: string, pts: number) => {
    wsClient.sendHostAction('award_points', { teamId, points: pts });
  };

  return (
    <div className="space-y-6 pb-24 max-w-5xl mx-auto">
      {/* Top Controller Bar */}
      <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 flex flex-wrap items-center justify-between gap-3 shadow-lg">
        <div className="flex items-center space-x-3">
          <button
            onClick={onExitHost}
            className="p-2 rounded-xl bg-slate-800 text-slate-400 hover:text-white"
            title="Exit Host"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <div className="flex items-center space-x-2">
              <h2 className="font-bold text-white text-base">{program.title}</h2>
              <span className="px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 font-mono text-xs font-bold border border-purple-500/30">
                CODE: {sessionCode}
              </span>
            </div>
            <p className="text-[11px] text-slate-400">
              {currentRound?.title || 'Round Active'} • Question {liveState.currentQuestionIndex + 1}/{currentRound?.questionIds.length || 0}
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-2">
          <button
            onClick={() => setShowQRModal(true)}
            className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1.5 border border-slate-700"
          >
            <QrCode className="w-4 h-4 text-purple-400" />
            <span>Show QR</span>
          </button>

          <button
            onClick={onOpenPresentationMode}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-xs font-extrabold flex items-center space-x-1.5 shadow-md shadow-purple-600/20"
          >
            <Monitor className="w-4 h-4" />
            <span>PROJECTOR MODE</span>
          </button>
        </div>
      </div>

      {/* Main Grid: Question Controller vs Live Standings */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Question Reveal Engine */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Question Display Box */}
          <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6 shadow-xl relative">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20">
                {currentRound?.type.toUpperCase()} ROUND
              </span>

              <div className="flex items-center space-x-2">
                <Clock className="w-4 h-4 text-slate-400" />
                <span className={`font-mono font-extrabold text-sm ${
                  liveState.timerSec <= 5 ? 'text-rose-400 animate-pulse' : 'text-slate-200'
                }`}>
                  {liveState.timerSec}s
                </span>
              </div>
            </div>

            {currentQuestion ? (
              <div className="space-y-4">
                <h3 className="text-lg sm:text-xl font-bold text-slate-100 leading-relaxed">
                  {currentQuestion.question}
                </h3>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className={`p-3 rounded-xl border ${
                    liveState.status === 'answer_revealed' && currentQuestion.correct_answer === 'A'
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold'
                      : 'bg-slate-800/60 border-slate-700/60 text-slate-300'
                  }`}>
                    A: {currentQuestion.option_a}
                  </div>
                  <div className={`p-3 rounded-xl border ${
                    liveState.status === 'answer_revealed' && currentQuestion.correct_answer === 'B'
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold'
                      : 'bg-slate-800/60 border-slate-700/60 text-slate-300'
                  }`}>
                    B: {currentQuestion.option_b}
                  </div>
                  <div className={`p-3 rounded-xl border ${
                    liveState.status === 'answer_revealed' && currentQuestion.correct_answer === 'C'
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold'
                      : 'bg-slate-800/60 border-slate-700/60 text-slate-300'
                  }`}>
                    C: {currentQuestion.option_c}
                  </div>
                  <div className={`p-3 rounded-xl border ${
                    liveState.status === 'answer_revealed' && currentQuestion.correct_answer === 'D'
                      ? 'bg-emerald-500/20 border-emerald-500 text-emerald-300 font-bold'
                      : 'bg-slate-800/60 border-slate-700/60 text-slate-300'
                  }`}>
                    D: {currentQuestion.option_d}
                  </div>
                </div>

                {liveState.status === 'answer_revealed' && (
                  <div className="p-4 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-slate-300 space-y-1">
                    <p className="text-amber-400 font-bold">Correct Answer: {currentQuestion.correct_answer}</p>
                    <p>{currentQuestion.explanation}</p>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-400">No question assigned for this slot.</p>
            )}

            {/* Sequence Control Buttons */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-4 border-t border-slate-800">
              <button
                onClick={handleStartQuestion}
                className="py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs flex items-center justify-center space-x-1 shadow-md shadow-amber-500/20"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start / Resume</span>
              </button>

              <button
                onClick={handleLockResponses}
                className="py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center space-x-1 border border-slate-700"
              >
                <Lock className="w-4 h-4 text-rose-400" />
                <span>Lock Responses</span>
              </button>

              <button
                onClick={handleRevealAnswer}
                className="py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center space-x-1 border border-slate-700"
              >
                <Eye className="w-4 h-4 text-emerald-400" />
                <span>Reveal Answer</span>
              </button>

              <button
                onClick={handleNextQuestion}
                className="py-3 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-bold text-xs flex items-center justify-center space-x-1 shadow-md shadow-purple-600/20"
              >
                <span>Next Question</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Buzzer Round Adjudicator Queue */}
          {currentRound?.type === 'buzzer' && (
            <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2 text-rose-400 font-bold text-xs uppercase tracking-wider">
                  <Zap className="w-4 h-4" />
                  <span>Buzzer Queue (Millisecond Timestamped)</span>
                </div>
                <span className="text-xs text-slate-400">{liveState.buzzes.length} Buzzes Recorded</span>
              </div>

              {liveState.buzzes.length === 0 ? (
                <div className="p-6 text-center text-xs text-slate-500 bg-slate-800/40 rounded-xl border border-slate-700/40">
                  Waiting for teams to buzz in...
                </div>
              ) : (
                <div className="space-y-2">
                  {liveState.buzzes.map((b, idx) => (
                    <div key={idx} className="p-3 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-between text-xs">
                      <div className="flex items-center space-x-3">
                        <span className={`w-6 h-6 rounded-full flex items-center justify-center font-bold ${
                          idx === 0 ? 'bg-amber-400 text-slate-950' : 'bg-slate-700 text-slate-300'
                        }`}>
                          #{idx + 1}
                        </span>
                        <div>
                          <p className="font-bold text-slate-100">{b.teamName}</p>
                          <p className="text-[10px] text-slate-400">Response time: {b.responseTimeSec}s</p>
                        </div>
                      </div>

                      <div className="flex items-center space-x-2">
                        <button
                          onClick={() => handleAwardPoints(b.teamId, currentRound.pointsPerQuestion)}
                          className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-400 font-bold hover:bg-emerald-500/30"
                        >
                          +{currentRound.pointsPerQuestion}
                        </button>
                        <button
                          onClick={() => handleAwardPoints(b.teamId, -currentRound.negativePointsPerQuestion)}
                          className="px-2.5 py-1 rounded-lg bg-rose-500/20 text-rose-400 font-bold hover:bg-rose-500/30"
                        >
                          -{currentRound.negativePointsPerQuestion}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Right Col: Live Standings & Score Overrides */}
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 shadow-lg">
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center space-x-2">
                <Award className="w-4 h-4 text-amber-400" />
                <span>Live Standings</span>
              </h3>
            </div>

            <div className="space-y-3">
              {program.teams.map((t) => {
                const score = liveState.scores[t.id] || 0;
                return (
                  <div key={t.id} className="p-3.5 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between">
                    <div>
                      <p className="font-bold text-slate-100 text-sm">{t.name}</p>
                      <p className="text-[10px] text-slate-400">{t.members.join(', ')}</p>
                    </div>

                    <div className="flex items-center space-x-2">
                      <span className="font-extrabold text-amber-400 text-base">{score} pts</span>
                      <div className="flex flex-col space-y-1">
                        <button
                          onClick={() => handleAwardPoints(t.id, 5)}
                          className="p-1 rounded bg-slate-700 hover:bg-slate-600 text-xs text-slate-300"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleAwardPoints(t.id, -5)}
                          className="p-1 rounded bg-slate-700 hover:bg-slate-600 text-xs text-slate-300"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Connected Participants Count */}
          <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center space-x-2">
              <Users className="w-4 h-4 text-cyan-400" />
              <span>Connected Participants</span>
            </div>
            <span className="font-bold text-white bg-slate-800 px-2.5 py-0.5 rounded-full">
              {liveState.connectedParticipants.length} Connected
            </span>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 p-8 rounded-3xl border border-slate-800 max-w-sm w-full space-y-6 text-center">
            <div>
              <h3 className="text-xl font-bold text-white">Join Live Session</h3>
              <p className="text-xs text-slate-400 mt-1">Scan QR or enter session code below</p>
            </div>

            <div className="bg-white p-4 rounded-2xl inline-block mx-auto shadow-xl">
              <QRCodeSVG value={joinUrl} size={180} />
            </div>

            <div className="bg-slate-800 p-3 rounded-xl border border-slate-700">
              <p className="text-[10px] text-slate-400 uppercase font-bold">Session Code</p>
              <p className="text-3xl font-extrabold text-amber-400 font-mono tracking-widest">{sessionCode}</p>
            </div>

            <button
              onClick={() => setShowQRModal(false)}
              className="w-full py-3 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs"
            >
              Close QR Modal
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
