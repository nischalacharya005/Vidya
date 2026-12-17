import React, { useState } from 'react';
import { Crown, Plus, Play, Users, Award, BookOpen, Download, Trash2, QrCode, Monitor } from 'lucide-react';
import { QuizProgram, SavedEventResult } from '../../types';
import { StorageService } from '../../services/storage';

interface QuizMasterDashboardProps {
  programs: QuizProgram[];
  onCreateProgram: () => void;
  onEditProgram: (program: QuizProgram) => void;
  onHostProgram: (program: QuizProgram) => void;
  onOpenJoinClient: () => void;
  onViewEventResults: (event: SavedEventResult) => void;
  onDeleteProgram: (programId: string) => void;
}

export const QuizMasterDashboard: React.FC<QuizMasterDashboardProps> = ({
  programs,
  onCreateProgram,
  onEditProgram,
  onHostProgram,
  onOpenJoinClient,
  onViewEventResults,
  onDeleteProgram
}) => {
  const savedEvents = StorageService.getSavedEvents();

  return (
    <div className="space-y-8 pb-24">
      {/* Header Banner */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 p-6 sm:p-8 border border-purple-800 shadow-2xl">
        <div className="relative z-10 space-y-4">
          <div className="flex items-center space-x-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-500/20 text-amber-400 flex items-center justify-center border border-amber-500/30">
              <Crown className="w-7 h-7" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-purple-300">
                Live Quiz Competition Host Engine
              </span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                Quiz Master Mode
              </h1>
            </div>
          </div>
          <p className="text-xs sm:text-sm text-purple-200 max-w-xl leading-relaxed">
            Turn your laptop or phone into a live quiz competition host with teams, rounds, buzzers, local Wi-Fi joining, and projectable live scoreboards.
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              onClick={onCreateProgram}
              className="px-5 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center space-x-2 shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-transform"
            >
              <Plus className="w-5 h-5 stroke-[3]" />
              <span>CREATE NEW QUIZ PROGRAM</span>
            </button>

            <button
              onClick={onOpenJoinClient}
              className="px-5 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-100 font-bold text-xs sm:text-sm flex items-center space-x-2 border border-slate-700 transition-colors"
            >
              <QrCode className="w-5 h-5 text-purple-400" />
              <span>JOIN LIVE SESSION (PARTICIPANT)</span>
            </button>
          </div>
        </div>
      </div>

      {/* Saved Quiz Programs List */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white tracking-tight">My Quiz Programs</h2>
          <span className="text-xs text-slate-400">{programs.length} Programs Saved</span>
        </div>

        {programs.length === 0 ? (
          <div className="p-12 text-center bg-slate-900 rounded-3xl border border-slate-800 space-y-4">
            <Crown className="w-12 h-12 text-purple-400/50 mx-auto" />
            <div className="space-y-1">
              <h3 className="text-base font-bold text-slate-200">No Quiz Programs Created Yet</h3>
              <p className="text-xs text-slate-400 max-w-md mx-auto">
                Create your first competition with custom rounds (MCQ, Rapid Fire, Buzzer), teams, and custom point values.
              </p>
            </div>
            <button
              onClick={onCreateProgram}
              className="px-4 py-2.5 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs inline-flex items-center space-x-2"
            >
              <Plus className="w-4 h-4 stroke-[3]" />
              <span>Create First Quiz Program</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {programs.map((prog) => (
              <div key={prog.id} className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4 flex flex-col justify-between shadow-lg">
                <div className="space-y-2">
                  <div className="flex items-start justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-purple-400 bg-purple-500/10 px-2.5 py-0.5 rounded-md border border-purple-500/20">
                      {prog.eventName || 'General Event'}
                    </span>
                    <button
                      onClick={() => onDeleteProgram(prog.id)}
                      className="text-slate-500 hover:text-rose-400 p-1"
                      title="Delete Program"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>

                  <h3 className="text-base font-bold text-slate-100">{prog.title}</h3>
                  <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed">
                    {prog.description || 'No description provided.'}
                  </p>

                  <div className="flex items-center space-x-4 text-xs text-slate-400 pt-2 border-t border-slate-800">
                    <span className="flex items-center space-x-1">
                      <BookOpen className="w-3.5 h-3.5 text-amber-400" />
                      <span>{prog.rounds.length} Rounds</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <Users className="w-3.5 h-3.5 text-cyan-400" />
                      <span>{prog.teams.length} Teams</span>
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-2">
                  <button
                    onClick={() => onEditProgram(prog)}
                    className="py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs"
                  >
                    Edit Program
                  </button>

                  <button
                    onClick={() => onHostProgram(prog)}
                    className="py-2.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white font-extrabold text-xs flex items-center justify-center space-x-1 shadow-md shadow-purple-600/20"
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>HOST LIVE</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Saved Event Results */}
      {savedEvents.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-white tracking-tight">Previous Competition Results</h2>
          <div className="space-y-2">
            {savedEvents.map((ev) => (
              <div
                key={ev.id}
                onClick={() => onViewEventResults(ev)}
                className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between cursor-pointer hover:border-purple-500/40 transition-colors"
              >
                <div>
                  <p className="font-bold text-slate-100 text-sm">{ev.programTitle}</p>
                  <p className="text-[11px] text-slate-400">{ev.eventName} • {ev.date}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="w-5 h-5 text-amber-400" />
                  <span className="text-xs font-bold text-amber-400">View Rankings</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
