import React, { useState, useEffect } from 'react';
import { Eye, Trophy, Star, RotateCcw, CheckCircle, XCircle, Coins, X } from 'lucide-react';
// import { IdentificationChallenge, GameStats } from '../../types';
import { IdentificationChallenge, GameStats } from '@/lib/types';
import { identificationChallenges } from '@/lib/gameData';

interface IdentificationGameProps {
  gameStats: GameStats;
  onUpdateStats: (stats: Partial<GameStats>) => void;
  onEarnPoints: (points: number) => void;
  onReturnToHub: () => void;
}

export const IdentificationGame: React.FC<IdentificationGameProps> = ({ 
  gameStats, 
  onUpdateStats, 
  onEarnPoints,
  onReturnToHub
}) => {
  const [currentChallenge, setCurrentChallenge] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [challenges, setChallenges] = useState<IdentificationChallenge[]>([]);
  const [streak, setStreak] = useState(0);
  const [showPointsAnimation, setShowPointsAnimation] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const shuffled = [...identificationChallenges].sort(() => Math.random() - 0.5);
    setChallenges(shuffled);
    setCurrentChallenge(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setGameComplete(false);
    setStreak(0);
  };

  const showCasinoAnimation = (points: number) => {
    setEarnedPoints(points);
    setShowPointsAnimation(true);
    
    setTimeout(() => {
      setShowPointsAnimation(false);
    }, 2500);
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
  };

  const handleNextChallenge = () => {
    const challenge = challenges[currentChallenge];
    const isCorrect = selectedAnswer === challenge.correctAnswer;
    
    if (isCorrect) {
      const streakBonus = streak >= 3 ? 15 : streak >= 2 ? 10 : 0;
      const points = challenge.points + streakBonus;
      setScore(prev => prev + points);
      setStreak(prev => prev + 1);
      onEarnPoints(points);
      showCasinoAnimation(points);
    } else {
      setStreak(0);
    }

    if (currentChallenge + 1 >= challenges.length) {
      setGameComplete(true);
      const finalScore = score + (isCorrect ? challenge.points : 0);
      const isPerfect = finalScore === challenges.reduce((sum, c) => sum + c.points, 0);
      
      onUpdateStats({
        identificationScore: Math.max(gameStats.identificationScore, finalScore),
        gamesPlayed: gameStats.gamesPlayed + 1,
        perfectScores: gameStats.perfectScores + (isPerfect ? 1 : 0)
      });
    } else {
      setCurrentChallenge(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const convertPointsToDollars = (points: number) => {
    return (points / 200).toFixed(2);
  };

  const handleExitGame = () => {
    // Reset game state and return to hub
    setGameComplete(false);
    startNewGame();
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
          
          <h2 className="text-5xl font-bold text-white mb-8">Identification Expert!</h2>
          
          <div className="bg-gradient-to-r from-green-900/40 to-emerald-900/40 rounded-3xl p-8 border-2 border-green-500/30 shadow-2xl">
            <div className="text-6xl font-bold text-green-400 mb-4 animate-pulse">
              ${dollarsEarned}
            </div>
            <div className="text-2xl text-green-300 mb-2">Total Earnings!</div>
            <div className="text-lg text-slate-300">
              {score} Points = ${dollarsEarned} USD
            </div>
            <div className="text-sm text-slate-400 mt-2">
              {Math.round((score / challenges.reduce((sum, c) => sum + c.points, 0)) * 100)}% Accuracy
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={startNewGame}
              className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl hover:scale-105 transition-all duration-200 text-lg font-semibold"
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

  if (challenges.length === 0) return <div>Loading...</div>;

  const challenge = challenges[currentChallenge];

  return (
    <div className="min-h-screen pt-12 pb-16">
      <div className="max-w-4xl mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-6">
            <Eye className="w-10 h-10 text-orange-400" />
            <div>
              <h2 className="text-3xl font-bold text-white font-love-ya">Species Identification</h2>
              <p className="text-slate-400 text-lg">Challenge {currentChallenge + 1} of {challenges.length}</p>
            </div>
          </div>
          
          <div className="text-right space-y-2">
            <div className="text-2xl font-bold text-green-400">${convertPointsToDollars(score)}</div>
            <div className="text-sm text-slate-400">Earned</div>
            {streak > 0 && (
              <div className="text-lg text-yellow-400">🔥 {streak} streak!</div>
            )}
          </div>
        </div>

        {/* Progress Bar */}
        <div className="w-full bg-slate-700 rounded-full h-3">
          <div 
            className="bg-gradient-to-r from-orange-500 to-red-600 h-3 rounded-full transition-all duration-300"
            style={{ width: `${((currentChallenge + 1) / challenges.length) * 100}%` }}
          />
        </div>

        {/* Challenge Card */}
        <div className="bg-slate-800/50 rounded-3xl p-10 border border-slate-700/50">
          <h3 className="text-2xl font-bold text-white mb-8 text-center font-love-ya">
            What species is this?
          </h3>

          {/* Fish Image */}
          <div className="mb-10 flex justify-center">
            <div className="relative rounded-2xl overflow-hidden border-2 border-slate-700/50 shadow-2xl">
              <img
                src={challenge.fishImage}
                alt="Mystery sea creature"
                className="w-96 h-72 object-cover"
                onError={(e) => {
                  e.currentTarget.src = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=400&h=300&fit=crop';
                }}
              />
              <div className="absolute top-4 right-4 bg-orange-500/20 backdrop-blur-sm rounded-full px-4 py-2">
                <span className="text-orange-300 text-sm font-medium">{challenge.points} pts</span>
              </div>
            </div>
          </div>

          {/* Answer Options */}
          <div className="grid grid-cols-2 gap-6">
            {challenge.options.map((option, index) => {
              let buttonClass = "p-6 text-center rounded-2xl border transition-all duration-200 text-lg ";
              
              if (showResult) {
                if (index === challenge.correctAnswer) {
                  buttonClass += "bg-green-500/20 border-green-500 text-green-300";
                } else if (index === selectedAnswer && selectedAnswer !== challenge.correctAnswer) {
                  buttonClass += "bg-red-500/20 border-red-500 text-red-300";
                } else {
                  buttonClass += "bg-slate-700/50 border-slate-600 text-slate-400";
                }
              } else {
                buttonClass += "bg-slate-700/50 border-slate-600 text-white hover:bg-slate-600/50 hover:border-orange-500";
              }

              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(index)}
                  disabled={showResult}
                  className={buttonClass}
                >
                  <div className="flex items-center justify-center space-x-3">
                    <span className="font-medium">{option}</span>
                    {showResult && index === challenge.correctAnswer && (
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    )}
                    {showResult && index === selectedAnswer && selectedAnswer !== challenge.correctAnswer && (
                      <XCircle className="w-6 h-6 text-red-400" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {showResult && (
            <div className="mt-8 p-6 bg-orange-900/20 rounded-2xl border border-orange-500/20">
              <p className="text-orange-300 font-medium text-center text-lg">
                {selectedAnswer === challenge.correctAnswer ? 
                  `🎉 Correct! +${challenge.points + (streak >= 3 ? 15 : streak >= 2 ? 10 : 0)} points` : 
                  '❌ Incorrect! Study the species guide to improve your identification skills.'
                }
              </p>
            </div>
          )}
        </div>

        {showResult && (
          <button
            onClick={handleNextChallenge}
            className="w-full py-6 bg-gradient-to-r from-orange-500 to-red-600 text-white rounded-2xl hover:scale-105 transition-all duration-200 font-medium text-lg"
          >
            {currentChallenge + 1 >= challenges.length ? 'Finish Challenge' : 'Next Species'}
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
                  <span className="text-lg font-medium">Excellent!</span>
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