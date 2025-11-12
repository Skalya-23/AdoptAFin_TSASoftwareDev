import React, { useState } from 'react';
import { Brain, Eye, Gamepad2, Trophy, Star, Coins, DollarSign } from 'lucide-react';
import { GameStats } from '@/lib/types';
import { OceanQuiz } from './OceanQuiz';
import { MemoryGame } from './MemoryGame';
import { IdentificationGame } from './IdentificationGame';

interface GameHubProps {
  gameStats: GameStats;
  onUpdateStats: (stats: Partial<GameStats>) => void;
  onEarnPoints: (points: number) => void;
}

type GameType = 'hub' | 'quiz' | 'memory' | 'identification';

export const GameHub: React.FC<GameHubProps> = ({ gameStats, onUpdateStats, onEarnPoints }) => {
  const [currentGame, setCurrentGame] = useState<GameType>('hub');

  const convertPointsToDollars = (points: number) => {
    return (points / 200).toFixed(2);
  };

  const handleReturnToHub = () => {
    setCurrentGame('hub');
  };

  const games = [
    {
      id: 'quiz' as GameType,
      title: 'Ocean Knowledge Quiz',
      description: 'Test your marine biology knowledge with challenging questions',
      icon: Brain,
      color: 'from-teal-500 to-blue-600',
      points: '10-45 pts per question',
      difficulty: 'Easy to Hard',
      bestScore: gameStats.quizScore
    },
    {
      id: 'memory' as GameType,
      title: 'Memory Challenge',
      description: 'Match pairs of sea creatures to test your memory skills',
      icon: Gamepad2,
      color: 'from-purple-500 to-pink-600',
      points: '50-95 pts per match',
      difficulty: 'Medium',
      bestScore: gameStats.memoryScore
    },
    {
      id: 'identification' as GameType,
      title: 'Species Identification',
      description: 'Identify sea creatures from real photographs',
      icon: Eye,
      color: 'from-orange-500 to-red-600',
      points: '15-30 pts per correct ID',
      difficulty: 'Medium to Hard',
      bestScore: gameStats.identificationScore
    }
  ];

  if (currentGame !== 'hub') {
    return (
      <div className="space-y-6">
        {currentGame === 'quiz' && (
          <OceanQuiz 
            gameStats={gameStats} 
            onUpdateStats={onUpdateStats} 
            onEarnPoints={onEarnPoints}
            onReturnToHub={handleReturnToHub}
          />
        )}
        {currentGame === 'memory' && (
          <MemoryGame 
            gameStats={gameStats} 
            onUpdateStats={onUpdateStats} 
            onEarnPoints={onEarnPoints}
            onReturnToHub={handleReturnToHub}
          />
        )}
        {currentGame === 'identification' && (
          <IdentificationGame 
            gameStats={gameStats} 
            onUpdateStats={onUpdateStats} 
            onEarnPoints={onEarnPoints}
            onReturnToHub={handleReturnToHub}
          />
        )}
      </div>
    );
  }

  return (
    <section className="min-h-screen pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent font-love-ya">
              Game Hub
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Play fun games to earn points and unlock new sea creatures
          </p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 text-center">
            <DollarSign className="w-10 h-10 text-green-400 mx-auto mb-4" />
            <div className="text-3xl font-bold text-green-400">${convertPointsToDollars(gameStats.totalPoints)}</div>
            <div className="text-sm text-slate-400 mt-2">Total Earnings</div>
            <div className="text-xs text-slate-500 mt-1">{gameStats.totalPoints} points</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 text-center">
            <Trophy className="w-10 h-10 text-orange-400 mx-auto mb-4" />
            <div className="text-3xl font-bold text-white">{gameStats.gamesPlayed}</div>
            <div className="text-sm text-slate-400 mt-2">Games Played</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 text-center">
            <Star className="w-10 h-10 text-purple-400 mx-auto mb-4" />
            <div className="text-3xl font-bold text-white">{gameStats.perfectScores}</div>
            <div className="text-sm text-slate-400 mt-2">Perfect Scores</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 text-center">
            <Brain className="w-10 h-10 text-teal-400 mx-auto mb-4" />
            <div className="text-3xl font-bold text-white">
              {Math.max(gameStats.quizScore, gameStats.memoryScore, gameStats.identificationScore)}
            </div>
            <div className="text-sm text-slate-400 mt-2">Best Score</div>
          </div>
        </div>

        {/* Game Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-16">
          {games.map((game, index) => (
            <div
              key={game.id}
              className="group relative bg-gradient-to-br from-slate-800/90 to-slate-900/90 rounded-3xl border border-slate-700/50 overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-2xl cursor-pointer"
              style={{ animationDelay: `${index * 100}ms` }}
              onClick={() => setCurrentGame(game.id)}
            >
              {/* Gradient Border */}
              <div className={`absolute inset-0 rounded-3xl opacity-50 bg-gradient-to-r ${game.color}`} style={{ padding: '2px' }}>
                <div className="w-full h-full bg-slate-900 rounded-3xl" />
              </div>

              <div className="relative z-10 p-8">
                {/* Game Icon */}
                <div className="flex items-center justify-center mb-8">
                  <div className={`w-24 h-24 rounded-full bg-gradient-to-r ${game.color} flex items-center justify-center shadow-lg`}>
                    <game.icon className="w-12 h-12 text-white" />
                  </div>
                </div>

                {/* Game Info */}
                <div className="text-center mb-8">
                  <h3 className="text-2xl font-bold text-white mb-4 font-love-ya">{game.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{game.description}</p>
                </div>

                {/* Game Details */}
                <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Rewards:</span>
                    <span className="text-yellow-400 font-medium">{game.points}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Difficulty:</span>
                    <span className="text-white">{game.difficulty}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Best Score:</span>
                    <span className="text-teal-400 font-bold">{game.bestScore}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-400">Best Earnings:</span>
                    <span className="text-green-400 font-bold">${convertPointsToDollars(game.bestScore)}</span>
                  </div>
                </div>

                {/* Play Button */}
                <button className={`cursor-pointer w-full py-4 bg-gradient-to-r ${game.color} text-white font-semibold rounded-2xl hover:scale-105 transition-all duration-200 shadow-lg text-lg`}>
                  Play Now
                </button>
              </div>

              {/* Hover Effects */}
              <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl pointer-events-none" />
            </div>
          ))}
        </div>

        {/* Point Shop Teaser */}
        <div className="bg-gradient-to-r from-yellow-900/30 to-orange-900/30 rounded-3xl p-10 border border-yellow-500/20 text-center">
          <div className="flex items-center justify-center space-x-4 mb-6">
            <Coins className="w-16 h-16 text-yellow-400" />
            <DollarSign className="w-16 h-16 text-green-400" />
          </div>
          <h3 className="text-3xl font-bold text-white mb-6 font-love-ya">Earn Real Money Playing Games!</h3>
          <p className="text-slate-300 mb-8 max-w-3xl mx-auto text-lg leading-relaxed">
            Every 200 points you earn equals $1.00 USD! Play games to build your earnings, 
            then use your money to buy eggs and unlock amazing sea creatures for your collection.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-400 mb-2">200 pts</div>
              <div className="text-lg text-green-400 mb-1">= $1.00</div>
              <div className="text-sm text-slate-400">Base Conversion</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-400 mb-2">1000 pts</div>
              <div className="text-lg text-green-400 mb-1">= $5.00</div>
              <div className="text-sm text-slate-400">Buy Premium Eggs</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-400 mb-2">2000 pts</div>
              <div className="text-lg text-green-400 mb-1">= $10.00</div>
              <div className="text-sm text-slate-400">Legendary Creatures</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};