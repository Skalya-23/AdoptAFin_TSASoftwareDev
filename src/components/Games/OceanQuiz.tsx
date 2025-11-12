import React, { useState, useEffect } from 'react';
import { Brain, Trophy, Star, ArrowRight, RotateCcw, CheckCircle, XCircle, Coins, X } from 'lucide-react';
import { QuizQuestion, GameStats } from '@/lib/types';
import { quizQuestions } from '@/lib/gameData';

interface OceanQuizProps {
  gameStats: GameStats;
  onUpdateStats: (stats: Partial<GameStats>) => void;
  onEarnPoints: (points: number) => void;
  onReturnToHub: () => void;
}

export const OceanQuiz: React.FC<OceanQuizProps> = ({ gameStats, onUpdateStats, onEarnPoints, onReturnToHub }) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [timeLeft, setTimeLeft] = useState(30);
  const [isTimerActive, setIsTimerActive] = useState(false);
  const [showPointsAnimation, setShowPointsAnimation] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);

  useEffect(() => {
    startNewGame();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      handleTimeUp();
    }
    return () => clearInterval(interval);
  }, [isTimerActive, timeLeft]);

  const startNewGame = () => {
    const shuffled = [...quizQuestions].sort(() => Math.random() - 0.5).slice(0, 5);
    setQuestions(shuffled);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setGameComplete(false);
    setTimeLeft(30);
    setIsTimerActive(true);
  };

  const showCasinoAnimation = (points: number) => {
    setEarnedPoints(points);
    setShowPointsAnimation(true);
    
    setTimeout(() => {
      setShowPointsAnimation(false);
    }, 2500);
  };

  const handleTimeUp = () => {
    setIsTimerActive(false);
    setSelectedAnswer(-1); // Indicate time's up
    setShowResult(true);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null || !isTimerActive) return;
    
    setSelectedAnswer(answerIndex);
    setIsTimerActive(false);
    setShowResult(true);
  };

  const handleNextQuestion = () => {
    const question = questions[currentQuestion];
    const isCorrect = selectedAnswer === question.correctAnswer;
    
    if (isCorrect) {
      const speedBonus = timeLeft > 20 ? 15 : timeLeft > 10 ? 10 : 5;
      const points = question.points + speedBonus;
      setScore(prev => prev + points);
      onEarnPoints(points);
      showCasinoAnimation(points);
    }

    if (currentQuestion + 1 >= questions.length) {
      setGameComplete(true);
      const finalScore = score + (isCorrect ? question.points : 0);
      const isPerfect = finalScore === questions.reduce((sum, q) => sum + q.points, 0);
      
      onUpdateStats({
        quizScore: Math.max(gameStats.quizScore, finalScore),
        gamesPlayed: gameStats.gamesPlayed + 1,
        perfectScores: gameStats.perfectScores + (isPerfect ? 1 : 0)
      });
    } else {
      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
      setTimeLeft(30);
      setIsTimerActive(true);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'text-green-400 bg-green-400/20';
      case 'medium': return 'text-yellow-400 bg-yellow-400/20';
      case 'hard': return 'text-red-400 bg-red-400/20';
      default: return 'text-slate-400 bg-slate-400/20';
    }
  };

  const getTimerColor = () => {
    if (timeLeft > 20) return 'text-green-400';
    if (timeLeft > 10) return 'text-yellow-400';
    return 'text-red-400';
  };

  const convertPointsToDollars = (points: number) => {
    return (points / 200).toFixed(2);
  };

  const handleExitGame = () => {
    // Reset game state and return to hub
    setGameComplete(false);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuestions([]);
    setTimeLeft(30);
    setIsTimerActive(false);
    onReturnToHub();
  };

  if (gameComplete) {
    const dollarsEarned = convertPointsToDollars(score);
    
    return (
      <div className="min-h-screen pt-32 pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
          {/* Exit Button */}
          <div className="flex justify-end mb-4">
            <button
              onClick={handleExitGame}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white rounded-lg transition-all duration-200"
            >
              <X className="w-4 h-4" />
              <span>Exit Game</span>
            </button>
          </div>

          <div className="relative">
            <Trophy className="w-24 h-24 text-yellow-400 mx-auto animate-bounce" />
            <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full p-3">
              <Star className="w-8 h-8 text-white animate-spin" />
            </div>
          </div>
          
          <h2 className="text-5xl font-bold text-white mb-8">Quiz Complete!</h2>
          
          <div className="bg-gradient-to-r from-green-900/40 to-emerald-900/40 rounded-3xl p-8 border-2 border-green-500/30 shadow-2xl">
            <div className="text-6xl font-bold text-green-400 mb-4 animate-pulse">
              ${dollarsEarned}
            </div>
            <div className="text-2xl text-green-300 mb-2">Total Earnings!</div>
            <div className="text-lg text-slate-300">
              {score} Points = ${dollarsEarned} USD
            </div>
            <div className="text-sm text-slate-400 mt-2">
              {Math.round((score / questions.reduce((sum, q) => sum + q.points, 0)) * 100)}% Accuracy
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={startNewGame}
              className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-2xl hover:scale-105 transition-all duration-200 text-lg font-semibold"
            >
              <RotateCcw className="w-6 h-6" />
              <span>Play Again</span>
            </button>
            
            <button
              onClick={handleExitGame}
              className="flex items-center space-x-3 px-8 py-4 bg-slate-700 hover:bg-slate-600 text-white rounded-2xl transition-all duration-200 text-lg font-semibold"
            >
              <X className="w-6 h-6" />
              <span>Back to Games</span>
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (questions.length === 0) return <div>Loading...</div>;

  const question = questions[currentQuestion];

  return (
    <div className="min-h-screen pt-12 pb-16">
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Brain className="w-10 h-10 text-teal-400" />
            <div>
              <h2 className="text-3xl font-bold text-white font-love-ya">Ocean Knowledge Quiz</h2>
              <p className="text-slate-400 text-lg">Question {currentQuestion + 1} of {questions.length}</p>
            </div>
          </div>
          
          <div className="text-right space-y-2">
            <div className={`text-3xl font-bold ${getTimerColor()}`}>{timeLeft}s</div>
            <div className="text-sm text-slate-400">Time Left</div>
            <div className="text-xl font-bold text-green-400">${convertPointsToDollars(score)}</div>
            <div className="text-sm text-slate-400">Earned</div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-700 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-teal-500 to-blue-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
          />
        </div>

        {/* Question Card */}
        <div className="bg-slate-800/50 rounded-3xl p-10 border border-slate-700/50">
          <div className="flex items-center justify-between mb-8">
            <div className={`px-4 py-2 rounded-full text-sm font-medium ${getDifficultyColor(question.difficulty)}`}>
              {question.difficulty.toUpperCase()} • {question.points} pts
            </div>
          </div>

          <h3 className="text-2xl font-bold text-white mb-8 leading-relaxed font-love-ya">{question.question}</h3>

          <div className="grid gap-4">
            {question.options.map((option, index) => {
              let buttonClass = "w-full p-6 text-left rounded-2xl border transition-all duration-200 text-lg ";
              
              if (showResult) {
                if (index === question.correctAnswer) {
                  buttonClass += "bg-green-500/20 border-green-500 text-green-300";
                } else if (index === selectedAnswer && selectedAnswer !== question.correctAnswer) {
                  buttonClass += "bg-red-500/20 border-red-500 text-red-300";
                } else {
                  buttonClass += "bg-slate-700/50 border-slate-600 text-slate-400";
                }
              } else {
                buttonClass += "bg-slate-700/50 border-slate-600 text-white hover:bg-slate-600/50 hover:border-teal-500";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult || !isTimerActive}
                  className={buttonClass}
                >
                  <div className="flex items-center justify-between">
                    <span>{option}</span>
                    {showResult && index === question.correctAnswer && (
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    )}
                    {showResult && index === selectedAnswer && selectedAnswer !== question.correctAnswer && (
                      <XCircle className="w-6 h-6 text-red-400" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {showResult && (
            <div className="mt-8 p-6 bg-teal-900/20 rounded-2xl border border-teal-500/20">
              <p className="text-teal-300 font-medium mb-3 text-lg">
                {selectedAnswer === question.correctAnswer ? '🎉 Correct!' : 
                 selectedAnswer === -1 ? '⏰ Time\'s up!' : '❌ Incorrect'}
              </p>
              <p className="text-slate-300 leading-relaxed">{question.explanation}</p>
            </div>
          )}
        </div>

        {showResult && (
          <button
            onClick={handleNextQuestion}
            className="w-full flex items-center justify-center space-x-3 py-6 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-2xl hover:scale-105 transition-all duration-200 text-lg font-semibold"
          >
            <span>{currentQuestion + 1 >= questions.length ? 'Finish Quiz' : 'Next Question'}</span>
            <ArrowRight className="w-6 h-6" />
          </button>
        )}

        {/* Casino-style Points Animation */}
        {showPointsAnimation && (
          <div className="fixed inset-0 flex items-center justify-center z-50 pointer-events-none">
            <div className="bg-gradient-to-r from-green-900/95 to-emerald-900/95 backdrop-blur-xl rounded-3xl border-2 border-green-500/50 p-8 animate-scale-in shadow-2xl">
              <div className="text-center space-y-4">
                <div className="text-6xl animate-bounce">💰</div>
                <div className="text-4xl font-bold text-green-400 animate-pulse">
                  +{earnedPoints} Points!
                </div>
                <div className="text-2xl text-green-300">
                  = +${convertPointsToDollars(earnedPoints)}
                </div>
                <div className="flex items-center justify-center space-x-2 text-yellow-400">
                  <Coins className="w-6 h-6 animate-spin" />
                  <span className="text-lg font-medium">Correct!</span>
                  <Coins className="w-6 h-6 animate-spin" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};