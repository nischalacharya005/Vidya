import React, { useState } from 'react';
import { Plus, Trash2, Save, ArrowLeft, Users, BookOpen, Clock, HelpCircle, CheckCircle2 } from 'lucide-react';
import { QuizProgram, QuizRound, Team, Question, RoundType } from '../../types';
import { StorageService } from '../../services/storage';
import { QuizEngine } from '../../services/quizEngine';

interface QuizProgramBuilderProps {
  initialProgram?: QuizProgram;
  onSave: (program: QuizProgram) => void;
  onCancel: () => void;
}

export const QuizProgramBuilder: React.FC<QuizProgramBuilderProps> = ({
  initialProgram,
  onSave,
  onCancel
}) => {
  const [title, setTitle] = useState(initialProgram?.title || 'National Science & Tech Quiz');
  const [eventName, setEventName] = useState(initialProgram?.eventName || 'Annual Inter-House Championship');
  const [organizer, setOrganizer] = useState(initialProgram?.organizer || 'Quiz Club');
  const [venue, setVenue] = useState(initialProgram?.venue || 'Main Auditorium');
  const [description, setDescription] = useState(initialProgram?.description || 'Competitive quiz event covering science, technology, economics, and geography.');

  const [rounds, setRounds] = useState<QuizRound[]>(
    initialProgram?.rounds || [
      {
        id: 'r_1',
        title: 'Round 1 — General Science & Tech',
        type: 'mcq',
        questionIds: QuizEngine.getAllQuestions().slice(0, 5).map((q) => q.id),
        pointsPerQuestion: 10,
        negativePointsPerQuestion: 0,
        timeLimitSec: 30
      },
      {
        id: 'r_2',
        title: 'Round 2 — Rapid Fire',
        type: 'rapid_fire',
        questionIds: QuizEngine.getAllQuestions().slice(5, 10).map((q) => q.id),
        pointsPerQuestion: 10,
        negativePointsPerQuestion: 5,
        timeLimitSec: 15
      },
      {
        id: 'r_3',
        title: 'Round 3 — Buzzer Round',
        type: 'buzzer',
        questionIds: QuizEngine.getAllQuestions().slice(10, 15).map((q) => q.id),
        pointsPerQuestion: 20,
        negativePointsPerQuestion: 10,
        timeLimitSec: 20
      }
    ]
  );

  const [teams, setTeams] = useState<Team[]>(
    initialProgram?.teams || [
      { id: 't_1', name: 'Team Everest', members: ['Aarav', 'Maya'], score: 0, roundScores: {} },
      { id: 't_2', name: 'Team Annapurna', members: ['Siddharth', 'Priya'], score: 0, roundScores: {} },
      { id: 't_3', name: 'Team Machhapuchhre', members: ['Rohan', 'Kriti'], score: 0, roundScores: {} }
    ]
  );

  const [showQuestionSelectorRoundId, setShowQuestionSelectorRoundId] = useState<string | null>(null);

  const handleAddRound = () => {
    const newRound: QuizRound = {
      id: `r_${Date.now()}`,
      title: `Round ${rounds.length + 1} — New Round`,
      type: 'mcq',
      questionIds: QuizEngine.getAllQuestions().slice(0, 5).map((q) => q.id),
      pointsPerQuestion: 10,
      negativePointsPerQuestion: 0,
      timeLimitSec: 30
    };
    setRounds([...rounds, newRound]);
  };

  const handleRemoveRound = (roundId: string) => {
    setRounds(rounds.filter((r) => r.id !== roundId));
  };

  const handleAddTeam = () => {
    const newTeam: Team = {
      id: `t_${Date.now()}`,
      name: `Team ${teams.length + 1}`,
      members: ['Member 1', 'Member 2'],
      score: 0,
      roundScores: {}
    };
    setTeams([...teams, newTeam]);
  };

  const handleRemoveTeam = (teamId: string) => {
    setTeams(teams.filter((t) => t.id !== teamId));
  };

  const handleSaveProgram = () => {
    if (!title.trim()) {
      alert('Please enter a program title.');
      return;
    }

    const program: QuizProgram = {
      id: initialProgram?.id || `prog_${Date.now()}`,
      title,
      eventName,
      organizer,
      date: new Date().toLocaleDateString(),
      venue,
      description,
      rounds,
      teams,
      createdAt: initialProgram?.createdAt || Date.now(),
      updatedAt: Date.now()
    };

    StorageService.saveProgram(program);
    onSave(program);
  };

  return (
    <div className="space-y-8 pb-24 max-w-4xl mx-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <button
          onClick={onCancel}
          className="text-xs font-bold text-slate-400 hover:text-white flex items-center space-x-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <button
          onClick={handleSaveProgram}
          className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs flex items-center space-x-2 shadow-lg shadow-amber-500/20"
        >
          <Save className="w-4 h-4" />
          <span>SAVE PROGRAM</span>
        </button>
      </div>

      {/* Program Info */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-sm font-bold text-white uppercase tracking-wider">Competition Basic Details</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label className="text-xs text-slate-400 font-semibold">Quiz Program Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-400 font-semibold">Event Name / Championship</label>
            <input
              type="text"
              value={eventName}
              onChange={(e) => setEventName(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-400 font-semibold">Organizer</label>
            <input
              type="text"
              value={organizer}
              onChange={(e) => setOrganizer(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs text-slate-400 font-semibold">Venue</label>
            <input
              type="text"
              value={venue}
              onChange={(e) => setVenue(e.target.value)}
              className="w-full bg-slate-800 border border-slate-700 rounded-xl px-3 py-2 text-sm text-slate-100"
            />
          </div>
        </div>
      </div>

      {/* Teams Configurator */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Teams & Participants</h2>
          <button
            onClick={handleAddTeam}
            className="text-xs font-bold text-amber-400 hover:underline flex items-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Team</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {teams.map((t, idx) => (
            <div key={t.id} className="p-4 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-2">
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={t.name}
                  onChange={(e) => {
                    const updated = [...teams];
                    updated[idx].name = e.target.value;
                    setTeams(updated);
                  }}
                  className="bg-transparent font-bold text-sm text-amber-400 focus:outline-none border-b border-slate-600"
                />
                <button
                  onClick={() => handleRemoveTeam(t.id)}
                  className="text-slate-500 hover:text-rose-400"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <input
                type="text"
                placeholder="Member names separated by comma"
                value={t.members.join(', ')}
                onChange={(e) => {
                  const updated = [...teams];
                  updated[idx].members = e.target.value.split(',').map((m) => m.trim());
                  setTeams(updated);
                }}
                className="w-full bg-slate-900/60 border border-slate-700/60 rounded-lg px-2.5 py-1 text-xs text-slate-300"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Rounds Configurator */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider">Competition Rounds</h2>
          <button
            onClick={handleAddRound}
            className="text-xs font-bold text-amber-400 hover:underline flex items-center space-x-1"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Round</span>
          </button>
        </div>

        <div className="space-y-4">
          {rounds.map((r, idx) => (
            <div key={r.id} className="p-5 rounded-xl bg-slate-800/80 border border-slate-700/80 space-y-3">
              <div className="flex items-center justify-between">
                <input
                  type="text"
                  value={r.title}
                  onChange={(e) => {
                    const updated = [...rounds];
                    updated[idx].title = e.target.value;
                    setRounds(updated);
                  }}
                  className="bg-transparent font-bold text-slate-100 text-sm focus:outline-none border-b border-slate-600 w-2/3"
                />
                <button
                  onClick={() => handleRemoveRound(r.id)}
                  className="text-slate-500 hover:text-rose-400"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                <div>
                  <label className="text-slate-400 block mb-1">Round Format</label>
                  <select
                    value={r.type}
                    onChange={(e) => {
                      const updated = [...rounds];
                      updated[idx].type = e.target.value as RoundType;
                      setRounds(updated);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-1.5 text-slate-200"
                  >
                    <option value="mcq">Multiple Choice</option>
                    <option value="rapid_fire">Rapid Fire</option>
                    <option value="buzzer">Buzzer Round</option>
                    <option value="true_false">True / False</option>
                    <option value="short_answer">Short Answer</option>
                  </select>
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Points / Question</label>
                  <input
                    type="number"
                    value={r.pointsPerQuestion}
                    onChange={(e) => {
                      const updated = [...rounds];
                      updated[idx].pointsPerQuestion = Number(e.target.value);
                      setRounds(updated);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-1.5 text-slate-200"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Negative Penalty</label>
                  <input
                    type="number"
                    value={r.negativePointsPerQuestion}
                    onChange={(e) => {
                      const updated = [...rounds];
                      updated[idx].negativePointsPerQuestion = Number(e.target.value);
                      setRounds(updated);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-1.5 text-slate-200"
                  />
                </div>

                <div>
                  <label className="text-slate-400 block mb-1">Timer (sec)</label>
                  <input
                    type="number"
                    value={r.timeLimitSec}
                    onChange={(e) => {
                      const updated = [...rounds];
                      updated[idx].timeLimitSec = Number(e.target.value);
                      setRounds(updated);
                    }}
                    className="w-full bg-slate-900 border border-slate-700 rounded-lg p-1.5 text-slate-200"
                  />
                </div>
              </div>

              <div className="pt-2 text-xs text-slate-400 flex items-center justify-between border-t border-slate-700/60">
                <span>{r.questionIds.length} Questions Assigned</span>
                <button
                  onClick={() => setShowQuestionSelectorRoundId(r.id)}
                  className="text-amber-400 font-bold hover:underline"
                >
                  Manage Questions ({r.questionIds.length})
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
