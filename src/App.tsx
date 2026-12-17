import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { BottomNav, TabType } from './components/BottomNav';
import { HomeScreen } from './components/LearnPlay/HomeScreen';
import { ExploreScreen } from './components/LearnPlay/ExploreScreen';
import { QuizScreen } from './components/LearnPlay/QuizScreen';
import { QuizResultsScreen } from './components/LearnPlay/QuizResultsScreen';
import { BookmarksScreen } from './components/LearnPlay/BookmarksScreen';
import { StatsScreen } from './components/LearnPlay/StatsScreen';
import { SettingsScreen } from './components/LearnPlay/SettingsScreen';

import { QuizMasterDashboard } from './components/QuizMaster/QuizMasterDashboard';
import { QuizProgramBuilder } from './components/QuizMaster/QuizProgramBuilder';
import { LiveHostScreen } from './components/QuizMaster/LiveHostScreen';
import { PresentationMode } from './components/QuizMaster/PresentationMode';
import { ParticipantJoinClient } from './components/QuizMaster/ParticipantJoinClient';
import { EventResultsView } from './components/QuizMaster/EventResultsView';

import { StorageService, AppSettings } from './services/storage';
import { QuizEngine } from './services/quizEngine';
import { QuizConfig, Question, QuizResult, QuizProgram, SavedEventResult } from './types';

export function App() {
  // Navigation & Mode
  const [currentMode, setCurrentMode] = useState<'learn' | 'quizmaster' | 'participant'>('learn');
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [selectedCategoryExplorer, setSelectedCategoryExplorer] = useState<string | undefined>(undefined);

  // App Settings & Theme
  const [settings, setSettings] = useState<AppSettings>(StorageService.getSettings());

  // Solo Learn & Play State
  const [activeConfig, setActiveConfig] = useState<QuizConfig | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<Question[] | null>(null);
  const [quizResult, setQuizResult] = useState<QuizResult | null>(null);

  // Quiz Master State
  const [programs, setPrograms] = useState<QuizProgram[]>(StorageService.getPrograms());
  const [qmSubView, setQmSubView] = useState<'dashboard' | 'builder' | 'host' | 'presentation' | 'event_results'>('dashboard');
  const [editingProgram, setEditingProgram] = useState<QuizProgram | undefined>(undefined);
  const [activeHostProgram, setActiveHostProgram] = useState<QuizProgram | null>(null);
  const [hostSessionCode, setHostSessionCode] = useState<string>('482917');
  const [viewingEvent, setViewingEvent] = useState<SavedEventResult | null>(null);

  // Stats refresh key
  const [stats, setStats] = useState(StorageService.getStats());

  useEffect(() => {
    // Check if URL has ?join=123456
    const params = new URLSearchParams(window.location.search);
    const joinCode = params.get('join');
    if (joinCode) {
      setCurrentMode('participant');
    }
  }, []);

  const handleToggleTheme = () => {
    const nextTheme = settings.theme === 'dark' ? 'light' : 'dark';
    const updated = { ...settings, theme: nextTheme };
    StorageService.saveSettings(updated);
    setSettings(updated);
  };

  const handleStartQuiz = (config: QuizConfig) => {
    const questions = QuizEngine.createQuiz(config);
    setActiveConfig(config);
    setQuizQuestions(questions);
    setQuizResult(null);
  };

  const handleFinishQuiz = (result: QuizResult) => {
    setQuizResult(result);
    setQuizQuestions(null);
    setStats(StorageService.getStats());
  };

  const handleExitQuiz = () => {
    setActiveConfig(null);
    setQuizQuestions(null);
    setQuizResult(null);
  };

  const handleResetData = () => {
    StorageService.resetAllData();
    setSettings(StorageService.getSettings());
    setPrograms(StorageService.getPrograms());
    setStats(StorageService.getStats());
    handleExitQuiz();
  };

  return (
    <div className={`min-h-screen font-sans antialiased transition-colors duration-200 ${
      settings.theme === 'light' ? 'bg-slate-100 text-slate-900' : 'bg-slate-950 text-slate-100'
    }`}>
      {/* Presentation Mode overlay directly takes over full screen */}
      {currentMode === 'quizmaster' && qmSubView === 'presentation' && activeHostProgram && (
        <PresentationMode
          program={activeHostProgram}
          sessionCode={hostSessionCode}
          onExitPresentation={() => setQmSubView('host')}
        />
      )}

      {/* Main Top Navigation Bar */}
      {!(currentMode === 'quizmaster' && qmSubView === 'presentation') && (
        <Navbar
          currentMode={currentMode}
          onSwitchMode={(mode) => {
            setCurrentMode(mode);
            handleExitQuiz();
          }}
          settings={settings}
          onToggleTheme={handleToggleTheme}
        />
      )}

      {/* Main Content View Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        {/* ================= MODE 1: LEARN & PLAY ================= */}
        {currentMode === 'learn' && (
          <>
            {/* 1A. Active Quiz Playing Screen */}
            {quizQuestions && activeConfig && (
              <QuizScreen
                questions={quizQuestions}
                config={activeConfig}
                onFinishQuiz={handleFinishQuiz}
                onExitQuiz={handleExitQuiz}
              />
            )}

            {/* 1B. Quiz Result Screen */}
            {!quizQuestions && quizResult && activeConfig && (
              <QuizResultsScreen
                result={quizResult}
                onTryAgain={() => handleStartQuiz(activeConfig)}
                onNewQuiz={handleExitQuiz}
                onGoHome={() => {
                  handleExitQuiz();
                  setActiveTab('home');
                }}
              />
            )}

            {/* 1C. Normal Tabbed Navigation Views */}
            {!quizQuestions && !quizResult && (
              <>
                {activeTab === 'home' && (
                  <HomeScreen
                    stats={stats}
                    onStartQuiz={handleStartQuiz}
                    onGoToQuizMaster={() => setCurrentMode('quizmaster')}
                    onSelectCategory={(catId) => {
                      setSelectedCategoryExplorer(catId);
                      setActiveTab('explore');
                    }}
                  />
                )}

                {activeTab === 'explore' && (
                  <ExploreScreen
                    onStartQuiz={handleStartQuiz}
                    selectedCategoryId={selectedCategoryExplorer}
                  />
                )}

                {activeTab === 'bookmarks' && (
                  <BookmarksScreen onStartQuiz={handleStartQuiz} />
                )}

                {activeTab === 'stats' && <StatsScreen />}

                {activeTab === 'settings' && (
                  <SettingsScreen
                    settings={settings}
                    onUpdateSettings={(newSet) => {
                      StorageService.saveSettings(newSet);
                      setSettings(newSet);
                    }}
                    onResetData={handleResetData}
                  />
                )}
              </>
            )}

            {/* Bottom Tab Bar for Learn & Play */}
            {!quizQuestions && !quizResult && (
              <BottomNav activeTab={activeTab} onSelectTab={setActiveTab} />
            )}
          </>
        )}

        {/* ================= MODE 2: QUIZ MASTER HOST ================= */}
        {currentMode === 'quizmaster' && qmSubView !== 'presentation' && (
          <>
            {qmSubView === 'dashboard' && (
              <QuizMasterDashboard
                programs={programs}
                onCreateProgram={() => {
                  setEditingProgram(undefined);
                  setQmSubView('builder');
                }}
                onEditProgram={(prog) => {
                  setEditingProgram(prog);
                  setQmSubView('builder');
                }}
                onHostProgram={(prog) => {
                  setActiveHostProgram(prog);
                  setHostSessionCode(`${Math.floor(100000 + Math.random() * 900000)}`);
                  setQmSubView('host');
                }}
                onOpenJoinClient={() => setCurrentMode('participant')}
                onViewEventResults={(ev) => {
                  setViewingEvent(ev);
                  setQmSubView('event_results');
                }}
                onDeleteProgram={(progId) => {
                  StorageService.deleteProgram(progId);
                  setPrograms(StorageService.getPrograms());
                }}
              />
            )}

            {qmSubView === 'builder' && (
              <QuizProgramBuilder
                initialProgram={editingProgram}
                onSave={(saved) => {
                  setPrograms(StorageService.getPrograms());
                  setQmSubView('dashboard');
                }}
                onCancel={() => setQmSubView('dashboard')}
              />
            )}

            {qmSubView === 'host' && activeHostProgram && (
              <LiveHostScreen
                program={activeHostProgram}
                sessionCode={hostSessionCode}
                onOpenPresentationMode={() => setQmSubView('presentation')}
                onExitHost={() => setQmSubView('dashboard')}
              />
            )}

            {qmSubView === 'event_results' && viewingEvent && (
              <EventResultsView
                event={viewingEvent}
                onBack={() => setQmSubView('dashboard')}
              />
            )}
          </>
        )}

        {/* ================= MODE 3: PARTICIPANT JOIN CLIENT ================= */}
        {currentMode === 'participant' && (
          <ParticipantJoinClient onBack={() => setCurrentMode('learn')} />
        )}
      </main>
    </div>
  );
}

export default App;
