import React, { useState } from 'react';
import { 
  Search, 
  Filter, 
  Play, 
  CheckCircle2, 
  ChevronRight, 
  Atom, 
  TrendingUp, 
  Globe, 
  Landmark, 
  Palette, 
  Compass, 
  BookOpen, 
  ScrollText, 
  Sparkles,
  Shield,
  Crown,
  Award,
  Zap,
  ChevronDown,
  Layers,
  MapPin
} from 'lucide-react';
import { CATEGORIES } from '../../data/categories';
import { 
  ALL_HISTORY_NOTES, 
  WORLD_HISTORY_NOTES, 
  NEPAL_HISTORY_NOTES, 
  SOUTH_ASIAN_HISTORY_NOTES,
  HistoryNoteItem 
} from '../../data/historyNotes';
import { QuizEngine } from '../../services/quizEngine';
import { QuizConfig, Difficulty, Question } from '../../types';

interface ExploreScreenProps {
  onStartQuiz: (config: QuizConfig) => void;
  selectedCategoryId?: string;
}

export const ExploreScreen: React.FC<ExploreScreenProps> = ({
  onStartQuiz,
  selectedCategoryId
}) => {
  const [activeTab, setActiveTab] = useState<'categories' | 'history_notes'>('categories');
  const [historyRegionFilter, setHistoryRegionFilter] = useState<'all' | 'world' | 'nepal' | 'south_asia'>('all');
  const [historySearch, setHistorySearch] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>(selectedCategoryId || 'all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedSubcategory, setSelectedSubcategory] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [questionCount, setQuestionCount] = useState<number>(10);
  const [expandedNoteId, setExpandedNoteId] = useState<string | null>('world_mesopotamia');

  const searchResults: Question[] = searchQuery.trim().length > 0
    ? QuizEngine.searchQuestions(searchQuery)
    : [];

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

  const getNoteIcon = (iconName: string) => {
    switch (iconName) {
      case 'Crown': return Crown;
      case 'Shield': return Shield;
      case 'Landmark': return Landmark;
      case 'Sparkles': return Sparkles;
      case 'Award': return Award;
      case 'Zap': return Zap;
      case 'Globe': return Globe;
      case 'Palette': return Palette;
      case 'Compass': return Compass;
      default: return ScrollText;
    }
  };

  const filteredHistoryNotes = ALL_HISTORY_NOTES.filter((note) => {
    const matchesRegion = historyRegionFilter === 'all' || note.region === historyRegionFilter;
    if (!matchesRegion) return false;

    if (historySearch.trim().length === 0) return true;
    const q = historySearch.toLowerCase();
    return (
      note.title.toLowerCase().includes(q) ||
      note.era.toLowerCase().includes(q) ||
      note.nepaliSummary.toLowerCase().includes(q) ||
      note.importantFigures.some((fig) => fig.toLowerCase().includes(q)) ||
      note.keyFacts.some((fact) => fact.toLowerCase().includes(q)) ||
      note.keyReforms.some((ref) => ref.toLowerCase().includes(q))
    );
  });

  const currentCategoryObj = CATEGORIES.find((c) => c.id === activeCategory);

  return (
    <div className="space-y-6 pb-24">
      {/* Top Search & Navigation Bar */}
      <div className="space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-white tracking-tight">Explore & Offline Knowledge</h1>
            <p className="text-xs text-slate-400">Search world history, ancient civilizations, Nepal heritage, and competitive GK.</p>
          </div>
          
          {/* Section Toggle Pill */}
          <div className="flex bg-slate-900 p-1 rounded-xl border border-slate-800 self-start sm:self-auto shadow-inner">
            <button
              onClick={() => setActiveTab('categories')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'categories'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Layers className="w-3.5 h-3.5" />
              <span>Categories & Quizzes</span>
            </button>
            <button
              onClick={() => setActiveTab('history_notes')}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                activeTab === 'history_notes'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>History Master Notes</span>
            </button>
          </div>
        </div>
        
        <div className="relative pt-1">
          <Search className="absolute left-4 top-4.5 w-5 h-5 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search thousands of questions: 'Mesopotamia', 'Alexander', 'Manadeva', 'Industrial Revolution', 'Stalingrad', 'Quantum'..."
            className="w-full bg-slate-900 border border-slate-700/80 rounded-2xl pl-12 pr-4 py-3 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 transition-all shadow-inner"
          />
        </div>
      </div>

      {/* Global Question Search Results Display */}
      {searchQuery.trim().length > 0 ? (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200">
              Found {searchResults.length} matching questions
            </h3>
            <button
              onClick={() => setSearchQuery('')}
              className="text-xs text-amber-400 hover:underline"
            >
              Clear Search
            </button>
          </div>

          <div className="space-y-3">
            {searchResults.map((q) => (
              <div key={q.id} className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-semibold uppercase">
                    {q.category.replace('_', ' & ')}
                  </span>
                  <span className="text-slate-500 font-mono">{q.difficulty}</span>
                </div>
                <p className="text-sm font-semibold text-slate-200">{q.question}</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs pt-1">
                  <div className={`p-2 rounded-lg border ${q.correct_answer === 'A' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-bold' : 'bg-slate-800/40 border-slate-800 text-slate-400'}`}>A) {q.option_a}</div>
                  <div className={`p-2 rounded-lg border ${q.correct_answer === 'B' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-bold' : 'bg-slate-800/40 border-slate-800 text-slate-400'}`}>B) {q.option_b}</div>
                  <div className={`p-2 rounded-lg border ${q.correct_answer === 'C' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-bold' : 'bg-slate-800/40 border-slate-800 text-slate-400'}`}>C) {q.option_c}</div>
                  <div className={`p-2 rounded-lg border ${q.correct_answer === 'D' ? 'bg-emerald-500/10 border-emerald-500/40 text-emerald-300 font-bold' : 'bg-slate-800/40 border-slate-800 text-slate-400'}`}>D) {q.option_d}</div>
                </div>
                <p className="text-xs text-slate-400 bg-slate-800/50 p-2.5 rounded-lg border border-slate-700/50 leading-relaxed">
                  <span className="text-amber-400 font-semibold">Explanation: </span>
                  {q.explanation}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : activeTab === 'history_notes' ? (
        /* COMPREHENSIVE WORLD & REGIONAL HISTORY STUDY NOTES */
        <div className="space-y-6">
          {/* Header Banner */}
          <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-950/50 via-slate-900 to-slate-900 border border-amber-500/30 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2 text-amber-400 font-bold text-sm">
                <ScrollText className="w-5 h-5" />
                <span>विश्व तथा नेपालको इतिहास ज्ञानकोष (World & Regional History Encyclopedia)</span>
              </div>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                {ALL_HISTORY_NOTES.length} Eras
              </span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              In-depth historical notes covering world civilizations (Mesopotamia, Egypt, Greece, Rome, China), medieval & Islamic golden ages, global revolutions, world wars, the Cold War, alongside ancient to modern Nepal and South Asian milestones.
            </p>

            {/* Region Filter Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              <button
                onClick={() => setHistoryRegionFilter('all')}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  historyRegionFilter === 'all'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700'
                }`}
              >
                All History ({ALL_HISTORY_NOTES.length})
              </button>
              <button
                onClick={() => setHistoryRegionFilter('world')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  historyRegionFilter === 'world'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>World History ({WORLD_HISTORY_NOTES.length})</span>
              </button>
              <button
                onClick={() => setHistoryRegionFilter('nepal')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  historyRegionFilter === 'nepal'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700'
                }`}
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>Nepal History ({NEPAL_HISTORY_NOTES.length})</span>
              </button>
              <button
                onClick={() => setHistoryRegionFilter('south_asia')}
                className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                  historyRegionFilter === 'south_asia'
                    ? 'bg-amber-500 text-slate-950 shadow-md'
                    : 'bg-slate-800/80 text-slate-300 hover:text-white border border-slate-700'
                }`}
              >
                <Landmark className="w-3.5 h-3.5" />
                <span>South Asia ({SOUTH_ASIAN_HISTORY_NOTES.length})</span>
              </button>
            </div>
          </div>

          {/* Quick Note Filter / Search */}
          <div className="relative">
            <Search className="absolute left-3.5 top-3.5 w-4 h-4 text-slate-400" />
            <input
              type="text"
              value={historySearch}
              onChange={(e) => setHistorySearch(e.target.value)}
              placeholder="Filter eras or topics (e.g. 'Egypt', 'Gutenberg', 'Stalingrad', 'Licchavi', 'Malla', 'Cold War')..."
              className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-amber-500"
            />
          </div>

          {/* History Notes List */}
          <div className="space-y-4">
            {filteredHistoryNotes.map((note) => {
              const Icon = getNoteIcon(note.iconName);
              const isExpanded = expandedNoteId === note.id;

              return (
                <div
                  key={note.id}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isExpanded 
                      ? 'bg-slate-900 border-amber-500/40 shadow-lg' 
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div
                    onClick={() => setExpandedNoteId(isExpanded ? null : note.id)}
                    className="p-5 flex items-center justify-between cursor-pointer select-none"
                  >
                    <div className="flex items-center space-x-3.5">
                      <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center shrink-0 border border-amber-500/20">
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                            note.region === 'world' 
                              ? 'bg-blue-500/10 text-blue-400 border border-blue-500/20' 
                              : note.region === 'nepal'
                              ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                              : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                          }`}>
                            {note.region === 'world' ? 'World History' : note.region === 'nepal' ? 'Nepal History' : 'South Asia'}
                          </span>
                          <span className="text-[11px] font-semibold text-slate-400">
                            {note.period}
                          </span>
                        </div>
                        <h3 className="text-base font-extrabold text-white mt-1">
                          {note.title}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center space-x-3">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onStartQuiz({
                            mode: 'classic',
                            category: 'history',
                            subcategory: note.subcategory,
                            questionCount: 10
                          });
                        }}
                        className="hidden sm:inline-flex items-center space-x-1 px-3 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 transition-colors shadow-sm"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Test This Era</span>
                      </button>
                      <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform ${isExpanded ? 'rotate-180 text-amber-400' : ''}`} />
                    </div>
                  </div>

                  {isExpanded && (
                    <div className="px-5 pb-5 pt-1 space-y-4 border-t border-slate-800 text-sm">
                      {/* Summary Box */}
                      <div className="p-3.5 rounded-xl bg-amber-500/5 border border-amber-500/20 text-xs text-amber-200/90 leading-relaxed">
                        <span className="font-bold text-amber-400 block mb-1">सारांश (Key Summary):</span>
                        {note.nepaliSummary}
                      </div>

                      {/* Key Facts Bullet points */}
                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">Key Historical Milestones & Facts:</h4>
                        <ul className="space-y-2 text-xs text-slate-300">
                          {note.keyFacts.map((fact, idx) => (
                            <li key={idx} className="flex items-start space-x-2">
                              <span className="text-amber-400 font-bold">•</span>
                              <span className="leading-relaxed">{fact}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Figures & Reforms Grid */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                        <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/40">
                          <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Key Historical Figures:</span>
                          <div className="flex flex-wrap gap-1.5">
                            {note.importantFigures.map((fig, idx) => (
                              <span key={idx} className="text-[11px] bg-slate-700/60 text-slate-200 px-2 py-0.5 rounded-md">
                                {fig}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div className="bg-slate-800/40 p-3 rounded-xl border border-slate-700/40">
                          <span className="text-[11px] font-bold text-slate-400 uppercase block mb-1">Key Institutional Reforms & Legacies:</span>
                          <div className="flex flex-wrap gap-1.5">
                            {note.keyReforms.map((ref, idx) => (
                              <span key={idx} className="text-[11px] bg-amber-500/10 text-amber-300 px-2 py-0.5 rounded-md border border-amber-500/20">
                                {ref}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>

                      {/* Mobile action button */}
                      <button
                        onClick={() => {
                          onStartQuiz({
                            mode: 'classic',
                            category: 'history',
                            subcategory: note.subcategory,
                            questionCount: 10
                          });
                        }}
                        className="w-full sm:hidden py-3 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs flex items-center justify-center space-x-2 shadow-md"
                      >
                        <Play className="w-4 h-4 fill-current" />
                        <span>START QUIZ ON THIS ERA (10 QUESTIONS)</span>
                      </button>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        /* Category Taxonomy Explorer */
        <div className="space-y-6">
          {/* Category Tabs Pill */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
            <button
              onClick={() => {
                setActiveCategory('all');
                setSelectedSubcategory('all');
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                activeCategory === 'all'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
              }`}
            >
              All Knowledge
            </button>
            {CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  setActiveCategory(cat.id);
                  setSelectedSubcategory('all');
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                  activeCategory === cat.id
                    ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat.name}
              </button>
            ))}
          </div>

          {/* Detailed Subcategory & Configurator */}
          <div className="p-6 rounded-2xl bg-slate-900 border border-slate-800 space-y-6">
            <div>
              <h2 className="text-lg font-bold text-white">
                {currentCategoryObj ? currentCategoryObj.name : 'All Categories'} Configuration
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                {currentCategoryObj ? currentCategoryObj.description : 'Select a topic and customize difficulty & length.'}
              </p>
            </div>

            {/* Subcategory Grid */}
            {currentCategoryObj && (
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Select Topic / Subcategory
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <button
                    onClick={() => setSelectedSubcategory('all')}
                    className={`p-3 rounded-xl text-left text-xs font-semibold transition-all border ${
                      selectedSubcategory === 'all'
                        ? 'bg-amber-500/10 border-amber-500/50 text-amber-400'
                        : 'bg-slate-800/40 border-slate-700/50 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    All Subcategories
                  </button>
                  {currentCategoryObj.subcategories.map((sub) => (
                    <button
                      key={sub}
                      onClick={() => setSelectedSubcategory(sub)}
                      className={`p-3 rounded-xl text-left text-xs font-semibold transition-all border ${
                        selectedSubcategory === sub
                          ? 'bg-amber-500/10 border-amber-500/50 text-amber-400'
                          : 'bg-slate-800/40 border-slate-700/50 text-slate-300 hover:bg-slate-800'
                      }`}
                    >
                      {sub}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Difficulty Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Difficulty Level
              </label>
              <div className="grid grid-cols-4 gap-2">
                {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
                  <button
                    key={diff}
                    onClick={() => setSelectedDifficulty(diff)}
                    className={`py-2.5 rounded-xl text-xs font-bold capitalize transition-all border ${
                      selectedDifficulty === diff
                        ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md'
                        : 'bg-slate-800/40 border-slate-700/50 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {diff}
                  </button>
                ))}
              </div>
            </div>

            {/* Question Count Selector */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                Number of Questions
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[5, 10, 15, 20].map((count) => (
                  <button
                    key={count}
                    onClick={() => setQuestionCount(count)}
                    className={`py-2.5 rounded-xl text-xs font-bold transition-all border ${
                      questionCount === count
                        ? 'bg-amber-500 text-slate-950 border-amber-500 shadow-md'
                        : 'bg-slate-800/40 border-slate-700/50 text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {count} Qs
                  </button>
                ))}
              </div>
            </div>

            {/* Start Test Action */}
            <button
              onClick={() =>
                onStartQuiz({
                  mode: 'classic',
                  category: activeCategory,
                  subcategory: selectedSubcategory,
                  difficulty: selectedDifficulty,
                  questionCount: questionCount
                })
              }
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-extrabold text-sm flex items-center justify-center space-x-2 shadow-lg shadow-amber-500/20 hover:brightness-110 active:scale-[0.99] transition-all"
            >
              <Play className="w-4 h-4 fill-current" />
              <span>START CUSTOM TEST</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
