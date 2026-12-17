import React, { useState } from 'react';
import { Sun, Moon, Volume2, VolumeX, Download, Upload, Trash2, ShieldCheck, Sparkles, AlertTriangle } from 'lucide-react';
import { StorageService, AppSettings } from '../../services/storage';

interface SettingsScreenProps {
  settings: AppSettings;
  onUpdateSettings: (newSettings: AppSettings) => void;
  onResetData: () => void;
}

export const SettingsScreen: React.FC<SettingsScreenProps> = ({
  settings,
  onUpdateSettings,
  onResetData
}) => {
  const [showConfirmReset, setShowConfirmReset] = useState<boolean>(false);

  const handleExportData = () => {
    const data = {
      stats: StorageService.getStats(),
      bookmarks: StorageService.getBookmarks(),
      history: StorageService.getQuizResults(),
      programs: StorageService.getPrograms(),
      events: StorageService.getSavedEvents(),
      exportedAt: new Date().toISOString()
    };

    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `vidya_backup_${Date.now()}.json`;
    a.click();
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        if (data.stats) StorageService.saveStats(data.stats);
        alert('Data imported successfully!');
        window.location.reload();
      } catch (err) {
        alert('Failed to parse import file.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 pb-24 max-w-xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight">Settings & Preferences</h1>
        <p className="text-xs text-slate-400">100% offline app preferences & local data controls.</p>
      </div>

      {/* Appearance */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Appearance & Sound</h2>

        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-200">Theme Mode</span>
          <div className="flex bg-slate-800 p-1 rounded-xl">
            {(['light', 'dark', 'system'] as const).map((mode) => (
              <button
                key={mode}
                onClick={() => onUpdateSettings({ ...settings, theme: mode })}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold capitalize transition-all ${
                  settings.theme === mode
                    ? 'bg-amber-500 text-slate-950 shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-between pt-2 border-t border-slate-800">
          <span className="text-sm font-semibold text-slate-200">Audio Effects</span>
          <button
            onClick={() => onUpdateSettings({ ...settings, soundEnabled: !settings.soundEnabled })}
            className={`p-2 rounded-xl transition-colors ${
              settings.soundEnabled ? 'bg-emerald-500/20 text-emerald-400' : 'bg-slate-800 text-slate-500'
            }`}
          >
            {settings.soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Quiz Default Settings */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Default Quiz Timers</h2>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-semibold">
            <span className="text-slate-200">Timer per Question</span>
            <span className="text-amber-400 font-bold">{settings.defaultDurationSec} seconds</span>
          </div>
          <input
            type="range"
            min="10"
            max="60"
            step="5"
            value={settings.defaultDurationSec}
            onChange={(e) => onUpdateSettings({ ...settings, defaultDurationSec: Number(e.target.value) })}
            className="w-full accent-amber-500 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* Data Backup & Reset */}
      <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-4">
        <h2 className="text-xs font-bold uppercase tracking-wider text-slate-400">Data Management</h2>

        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleExportData}
            className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center space-x-2 border border-slate-700"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>Export Backup</span>
          </button>

          <label className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs flex items-center justify-center space-x-2 border border-slate-700 cursor-pointer">
            <Upload className="w-4 h-4 text-emerald-400" />
            <span>Import Backup</span>
            <input type="file" accept=".json" onChange={handleImportData} className="hidden" />
          </label>
        </div>

        <div className="pt-2 border-t border-slate-800">
          <button
            onClick={() => setShowConfirmReset(true)}
            className="w-full py-3 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 font-bold text-xs flex items-center justify-center space-x-2 border border-rose-500/20"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset All Local Data</span>
          </button>
        </div>
      </div>

      {/* Confirmation Modal */}
      {showConfirmReset && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 p-6 rounded-3xl border border-slate-800 max-w-sm w-full space-y-4 text-center">
            <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-400 flex items-center justify-center mx-auto">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Reset All App Data?</h3>
            <p className="text-xs text-slate-400">
              This will permanently erase your stats, bookmarks, quiz history, and saved Quiz Master programs from this device.
            </p>
            <div className="grid grid-cols-2 gap-3 pt-2">
              <button
                onClick={() => setShowConfirmReset(false)}
                className="py-2.5 rounded-xl bg-slate-800 text-slate-300 font-bold text-xs"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  onResetData();
                  setShowConfirmReset(false);
                }}
                className="py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs shadow-lg shadow-rose-600/20"
              >
                Reset Data
              </button>
            </div>
          </div>
        </div>
      )}

      {/* About App */}
      <div className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 text-center space-y-2">
        <div className="flex items-center justify-center space-x-2 text-amber-400 font-bold text-sm">
          <ShieldCheck className="w-4 h-4" />
          <span>Vidya — 100% Offline & Ad-Free</span>
        </div>
        <p className="text-xs text-slate-500">
          No Accounts • Zero Tracking • Zero Internet Required
        </p>
      </div>
    </div>
  );
};
