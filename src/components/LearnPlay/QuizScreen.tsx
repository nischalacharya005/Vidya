import React, { useState, useEffect } from 'react';
import { Bookmark, Clock, ArrowRight, CheckCircle2, XCircle, HelpCircle, Sparkles } from 'lucide-react';
import { Question, QuizConfig, QuizResult, QuestionAnswer } from '../../types';
import { StorageService } from '../../services/storage';

interface QuizScreenProps {
  questions: Question[];
  config: QuizConfig;
  onFinishQuiz: (result: QuizResult) => void;
  onExitQuiz: () => void;
}

export const QuizScreen: React.FC<QuizScreenProps> = ({
  questions,
  config,
  onFinishQuiz,
  onExitQuiz
}) => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isAnswered, setIsAnswered] = useState<boolean>(false);
  const [answers, setAnswers] = useState<QuestionAnswer[]>([]);
  const [startTime, setStartTime] = useState<number>(Date.now());
  const [questionStartTime, setQuestionStartTime] = useState<number>(Date.now());
  const [timerSec, setTimerSec] = useState<number>(config.timePerQuestionSec || 0);
  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);

  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    if (currentQuestion) {
      setIsBookmarked(StorageService.isBookmarked(currentQuestion.id));
      setSelectedOption(null);
      setIsAnswered(false);
      setQuestionStartTime(Date.now());
      if (config.timePerQuestionSec) {
        setTimerSec(config.timePerQuestionSec);
      }
    }
  }, [currentIndex, currentQuestion]);

  // Timer effect for timed mode
  useEffect(() => {
    if (config.timePerQuestionSec && !isAnswered && timerSec > 0) {
      const timer = setInterval(() => {
        setTimerSec((prev) => {
          if (prev <= 1) {
            clearInterval(timer);
            // Time expired, auto select no answer / mark wrong
            handleSelectOption('NONE');
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [config.timePerQuestionSec, isAnswered, timerSec]);

  if (!currentQuestion) {
    return (
      <div className="p-8 text-center text-slate-300 space-y-4">
        <p>No questions available for this configuration.</p>
        <button
          onClick={onExitQuiz}
          className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold"
        >
          Return Home
        </button>
      </div>
    );
  }

  const handleSelectOption = (optionKey: string) => {
    if (isAnswered) return;

    setSelectedOption(optionKey);
    setIsAnswered(true);

    const isCorrect = optionKey === currentQuestion.correct_answer;
    const timeSpent = Math.round((Date.now() - questionStartTime) / 1000);

    const newAnswer: QuestionAnswer = {
      questionId: currentQuestion.id,
      selectedOption: optionKey,
      isCorrect,
      timeSpentSec: timeSpent
    };

    setAnswers((prev) => [...prev, newAnswer]);
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex((prev) => prev + 1);
    } else {
      // Complete quiz
      const totalTime = Math.round((Date.now() - startTime) / 1000);
      const correctCount = answers.filter((a) => a.isCorrect).length;
      const total = questions.length;
      const score = Math.round((correctCount / total) * 1000);
      const accuracy = Math.round((correctCount / total) * 100);

      const result: QuizResult = {
        id: `res_${Date.now()}`,
        timestamp: Date.now(),
        mode: config.mode,
        category: config.category || 'General Knowledge',
        score,
        totalQuestions: total,
        correctCount,
        incorrectCount: total - correctCount,
        accuracy,
        timeTakenSeconds: totalTime,
        answers
      };

      StorageService.saveQuizResult(result);
      onFinishQuiz(result);
    }
  };

  const handleToggleBookmark = () => {
    const updated = StorageService.toggleBookmark(currentQuestion.id);
    setIsBookmarked(updated);
  };

  const options = [
    { key: 'A', text: currentQuestion.option_a },
    { key: 'B', text: currentQuestion.option_b },
    { key: 'C', text: currentQuestion.option_c },
    { key: 'D', text: currentQuestion.option_d }
  ];

  const progressPercent = Math.round(((currentIndex + 1) / questions.length) * 100);

  return (
    <div className="max-w-2xl mx-auto space-y-6 pb-24">
      {/* Quiz Header Bar */}
      <div className="bg-slate-900 rounded-2xl p-4 border border-slate-800 space-y-3 shadow-md">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-xs font-bold text-amber-400 uppercase tracking-wider bg-amber-400/10 px-2.5 py-1 rounded-lg border border-amber-400/20">
              {currentQuestion.category.replace('_', ' & ')}
            </span>
            <span className="text-xs font-semibold text-slate-400">
              Question {currentIndex + 1} of {questions.length}
            </span>
          </div>

          <div className="flex items-center space-x-3">
            {config.timePerQuestionSec && (
              <div className={`flex items-center space-x-1.5 px-3 py-1 rounded-lg font-mono text-xs font-bold ${
                timerSec <= 5 ? 'bg-rose-500/20 text-rose-400 animate-pulse' : 'bg-slate-800 text-slate-300'
              }`}>
                <Clock className="w-3.5 h-3.5" />
                <span>{timerSec}s</span>
              </div>
            )}

            <button
              onClick={handleToggleBookmark}
              className={`p-2 rounded-xl transition-colors ${
                isBookmarked ? 'bg-amber-500/20 text-amber-400' : 'bg-slate-800 text-slate-400 hover:text-white'
              }`}
              title="Bookmark Question"
            >
              <Bookmark className={`w-4 h-4 ${isBookmarked ? 'fill-current' : ''}`} />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-800 rounded-full h-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-amber-500 to-orange-500 h-full transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Main Question Card */}
      <div className="bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 space-y-6 shadow-xl">
        <div className="space-y-2">
          <div className="flex items-center space-x-2 text-xs font-medium text-slate-400">
            <span>{currentQuestion.subcategory}</span>
            <span>•</span>
            <span className="capitalize">{currentQuestion.difficulty} Difficulty</span>
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-slate-100 leading-relaxed">
            {currentQuestion.question}
          </h2>
        </div>

        {/* Answer Options */}
        <div className="space-y-3">
          {options.map((opt) => {
            const isSelected = selectedOption === opt.key;
            const isCorrect = opt.key === currentQuestion.correct_answer;

            let btnStyle = 'bg-slate-800/80 border-slate-700/80 text-slate-200 hover:bg-slate-800 hover:border-slate-600';

            if (isAnswered) {
              if (isCorrect) {
                btnStyle = 'bg-emerald-500/15 border-emerald-500/60 text-emerald-300 font-bold';
              } else if (isSelected) {
                btnStyle = 'bg-rose-500/15 border-rose-500/60 text-rose-300 font-bold';
              } else {
                btnStyle = 'bg-slate-800/40 border-slate-800 text-slate-500 opacity-60';
              }
            }

            return (
              <button
                key={opt.key}
                disabled={isAnswered}
                onClick={() => handleSelectOption(opt.key)}
                className={`w-full p-4 rounded-2xl border text-left flex items-start space-x-3 transition-all ${btnStyle}`}
              >
                <span className={`w-7 h-7 rounded-xl flex items-center justify-center font-bold text-xs shrink-0 ${
                  isAnswered && isCorrect
                    ? 'bg-emerald-500 text-slate-950'
                    : isAnswered && isSelected
                    ? 'bg-rose-500 text-slate-950'
                    : 'bg-slate-700/60 text-slate-300'
                }`}>
                  {opt.key}
                </span>
                <span className="text-sm pt-0.5 leading-snug font-medium flex-1">
                  {opt.text}
                </span>
                {isAnswered && isCorrect && (
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 self-center" />
                )}
                {isAnswered && isSelected && !isCorrect && (
                  <XCircle className="w-5 h-5 text-rose-400 shrink-0 self-center" />
                )}
              </button>
            );
          })}
        </div>

        {/* Deep Educational Explanation Box */}
        {isAnswered && (
          <div className="rounded-2xl bg-slate-800/80 p-5 border border-slate-700/80 space-y-2 animate-fadeIn">
            <div className="flex items-center space-x-2 text-amber-400 font-bold text-xs">
              <Sparkles className="w-4 h-4" />
              <span>EDUCATIONAL EXPLANATION</span>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              {currentQuestion.explanation}
            </p>
          </div>
        )}

        {/* Action Controls */}
        <div className="pt-2 flex items-center justify-between border-t border-slate-800">
          <button
            onClick={onExitQuiz}
            className="text-xs font-semibold text-slate-400 hover:text-slate-200"
          >
            Quit Quiz
          </button>

          {isAnswered && (
            <button
              onClick={handleNext}
              className="px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 font-extrabold text-xs sm:text-sm flex items-center space-x-2 shadow-lg shadow-amber-500/20 hover:scale-[1.02] transition-transform"
            >
              <span>{currentIndex < questions.length - 1 ? 'Next Question' : 'Finish Quiz'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
