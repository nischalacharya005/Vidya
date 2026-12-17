import React from 'react';
import { Trophy, Award, Download, Printer, ArrowLeft, Share2 } from 'lucide-react';
import { SavedEventResult } from '../../types';

interface EventResultsViewProps {
  event: SavedEventResult;
  onBack: () => void;
}

export const EventResultsView: React.FC<EventResultsViewProps> = ({ event, onBack }) => {
  const handlePrintReport = () => {
    window.print();
  };

  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(event, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `event_report_${event.eventName.replace(/\s+/g, '_')}.json`;
    a.click();
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-24 print:p-0">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4 print:hidden">
        <button
          onClick={onBack}
          className="text-xs font-bold text-slate-400 hover:text-white flex items-center space-x-1"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Dashboard</span>
        </button>

        <div className="flex items-center space-x-2">
          <button
            onClick={handleExportJSON}
            className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center space-x-1 border border-slate-700"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON</span>
          </button>

          <button
            onClick={handlePrintReport}
            className="px-4 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs flex items-center space-x-1 shadow-md shadow-amber-500/20"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>
        </div>
      </div>

      {/* Main Report Document */}
      <div className="bg-slate-900 rounded-3xl p-8 border border-slate-800 space-y-8 print:bg-white print:text-black print:border-none print:shadow-none">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-400 bg-amber-400/10 px-3 py-1 rounded-full border border-amber-400/20 print:border-slate-300 print:text-slate-800">
            Official Championship Report
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white print:text-black">{event.programTitle}</h1>
          <p className="text-xs text-slate-400 print:text-slate-600">
            {event.eventName} • {event.date} • {event.venue}
          </p>
        </div>

        {/* Podium Standings */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
          {event.rankings.slice(0, 3).map((rk, idx) => (
            <div
              key={rk.teamId}
              className={`p-6 rounded-2xl border text-center space-y-2 relative overflow-hidden ${
                idx === 0
                  ? 'bg-amber-500/10 border-amber-500/50 text-amber-300 print:bg-slate-100 print:text-black'
                  : 'bg-slate-800/60 border-slate-700/60 text-slate-200 print:bg-slate-50 print:text-black'
              }`}
            >
              <div className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 font-black text-lg flex items-center justify-center mx-auto shadow-md">
                #{rk.rank}
              </div>
              <h3 className="font-extrabold text-base print:text-black">{rk.teamName}</h3>
              <p className="text-xs text-slate-400 print:text-slate-600">{rk.members.join(', ')}</p>
              <p className="text-xl font-extrabold text-amber-400 print:text-black pt-2">{rk.score} Points</p>
            </div>
          ))}
        </div>

        {/* Full Team Standings Table */}
        <div className="space-y-3 pt-4 border-t border-slate-800 print:border-slate-300">
          <h2 className="text-sm font-bold text-white uppercase tracking-wider print:text-black">
            Complete Team Ranking
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-slate-800 text-slate-400 print:border-slate-300 print:text-slate-700">
                  <th className="py-2 px-3">Rank</th>
                  <th className="py-2 px-3">Team Name</th>
                  <th className="py-2 px-3">Members</th>
                  <th className="py-2 px-3 text-right">Total Score</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/60 print:divide-slate-200">
                {event.rankings.map((rk) => (
                  <tr key={rk.teamId} className="text-slate-200 print:text-black">
                    <td className="py-3 px-3 font-bold text-amber-400 print:text-black">#{rk.rank}</td>
                    <td className="py-3 px-3 font-bold">{rk.teamName}</td>
                    <td className="py-3 px-3 text-slate-400 print:text-slate-600">{rk.members.join(', ')}</td>
                    <td className="py-3 px-3 text-right font-extrabold text-amber-400 print:text-black">{rk.score} pts</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};
