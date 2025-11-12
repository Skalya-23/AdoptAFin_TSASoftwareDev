import React, { useState, useEffect } from 'react';
import { Brain, Trophy, Star, RotateCcw, Timer, Coins, X } from 'lucide-react';
import { MemoryCard, GameStats } from '@/lib/types';
import { fishData } from '@/lib/fishData';

interface MemoryGameProps {
  gameStats: GameStats;
  onUpdateStats: (stats: Partial<GameStats>) => void;
  onEarnPoints: (points: number) => void;
  onReturnToHub: () => void;
}

export const MemoryGame: React.FC<MemoryGameProps> = ({ gameStats, onUpdateStats, onEarnPoints, onReturnToHub }) => {
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [flippedCards, setFlippedCards] = useState<string[]>([]);
  const [matchedPairs, setMatchedPairs] = useState(0);
  const [moves, setMoves] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [gameComplete, setGameComplete] = useState(false);
  const [isGameActive, setIsGameActive] = useState(false);
  const [showPointsAnimation, setShowPointsAnimation] = useState(false);
  const [earnedPoints, setEarnedPoints] = useState(0);
  const [totalEarned, setTotalEarned] = useState(0);

  useEffect(() => {
    initializeGame();
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isGameActive && !gameComplete) {
      interval = setInterval(() => {
        setTimeElapsed(time => time + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isGameActive, gameComplete]);

  const initializeGame = () => {
    // FIXED: Create exactly 16 cards (8 pairs) for proper memory game
    const selectedFish = fishData.slice(0, 8); // Select first 8 fish for pairs
    const gameCards: MemoryCard[] = [];

    // Create 2 cards for each of the 8 fish = 16 cards total
    selectedFish.forEach((fish) => {
      // First card of the pair
      gameCards.push({
        id: `${fish.id}-card-1`,
        fishId: fish.id,
        fishName: fish.name,
        fishImage: fish.realImage,
        isFlipped: false,
        isMatched: false
      });
      
      // Second card of the pair
      gameCards.push({
        id: `${fish.id}-card-2`,
        fishId: fish.id,
        fishName: fish.name,
        fishImage: fish.realImage,
        isFlipped: false,
        isMatched: false
      });
    });

    // Shuffle all 16 cards
    const shuffledCards = gameCards.sort(() => Math.random() - 0.5);
    setCards(shuffledCards);
    setFlippedCards([]);
    setMatchedPairs(0);
    setMoves(0);
    setTimeElapsed(0);
    setGameComplete(false);
    setIsGameActive(false);
    setTotalEarned(0);
    
    console.log('🎮 MEMORY GAME: Initialized with', shuffledCards.length, 'cards (8 pairs)');
  };

  const showCasinoAnimation = (points: number) => {
    setEarnedPoints(points);
    setTotalEarned(prev => prev + points);
    setShowPointsAnimation(true);
    
    setTimeout(() => {
      setShowPointsAnimation(false);
    }, 3000);
  };

  const handleCardClick = (cardId: string) => {
    if (!isGameActive) setIsGameActive(true);
    
    const card = cards.find(c => c.id === cardId);
    if (!card || card.isFlipped || card.isMatched || flippedCards.length >= 2) return;

    const newFlippedCards = [...flippedCards, cardId];
    setFlippedCards(newFlippedCards);

    // Update card state
    setCards(prev => prev.map(c => 
      c.id === cardId ? { ...c, isFlipped: true } : c
    ));

    if (newFlippedCards.length === 2) {
      setMoves(prev => prev + 1);
      
      const [firstCardId, secondCardId] = newFlippedCards;
      const firstCard = cards.find(c => c.id === firstCardId);
      const secondCard = cards.find(c => c.id === secondCardId);

      if (firstCard && secondCard && firstCard.fishId === secondCard.fishId) {
        // Match found!
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            c.id === firstCardId || c.id === secondCardId 
              ? { ...c, isMatched: true } 
              : c
          ));
          setMatchedPairs(prev => prev + 1);
          setFlippedCards([]);
          
          // Award points for match with casino animation
          const basePoints = 50;
          const speedBonus = timeElapsed < 30 ? 25 : timeElapsed < 60 ? 15 : 5;
          const moveBonus = moves < 10 ? 20 : moves < 15 ? 10 : 0;
          const points = basePoints + speedBonus + moveBonus;
          
          onEarnPoints(points);
          showCasinoAnimation(points);

          // Check if game is complete (8 pairs matched)
          if (matchedPairs + 1 >= 8) {
            setGameComplete(true);
            setIsGameActive(false);
            
            // Calculate final bonus
            const perfectBonus = moves <= 16 ? 100 : 0;
            const timeBonus = timeElapsed < 120 ? 50 : 0;
            const finalBonus = perfectBonus + timeBonus;
            
            if (finalBonus > 0) {
              setTimeout(() => {
                onEarnPoints(finalBonus);
                showCasinoAnimation(finalBonus);
              }, 1000);
            }
            
            const finalScore = (matchedPairs + 1) * 50 + finalBonus;
            
            onUpdateStats({
              memoryScore: Math.max(gameStats.memoryScore, finalScore),
              gamesPlayed: gameStats.gamesPlayed + 1,
              perfectScores: gameStats.perfectScores + (moves <= 16 ? 1 : 0)
            });
          }
        }, 1000);
      } else {
        // No match
        setTimeout(() => {
          setCards(prev => prev.map(c => 
            c.id === firstCardId || c.id === secondCardId 
              ? { ...c, isFlipped: false } 
              : c
          ));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const convertPointsToDollars = (points: number) => {
    return (points / 200).toFixed(2);
  };

  const handleExitGame = () => {
    setGameComplete(false);
    initializeGame();
    onReturnToHub();
  };

  if (gameComplete) {
    const finalScore = totalEarned;
    const dollarsEarned = convertPointsToDollars(finalScore);
    
    return (
      <div className="min-h-screen pt-12 pb-16">
        <div className="max-w-4xl mx-auto px-4 text-center space-y-8">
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
          
          <h2 className="text-5xl font-bold text-white mb-8">Memory Master!</h2>
          
          <div className="bg-gradient-to-r from-green-900/40 to-emerald-900/40 rounded-3xl p-8 border-2 border-green-500/30 shadow-2xl">
            <div className="text-6xl font-bold text-green-400 mb-4 animate-pulse">
              ${dollarsEarned}
            </div>
            <div className="text-2xl text-green-300 mb-2">Total Earnings!</div>
            <div className="text-lg text-slate-300">
              {finalScore} Points = ${dollarsEarned} USD
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
              <div className="text-3xl font-bold text-teal-400 mb-2">{moves}</div>
              <div className="text-slate-300">Total Moves</div>
              <div className="text-sm text-slate-400 mt-1">
                {moves <= 16 ? '🏆 Perfect!' : moves <= 20 ? '⭐ Great!' : '👍 Good!'}
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
              <div className="text-3xl font-bold text-blue-400 mb-2">{formatTime(timeElapsed)}</div>
              <div className="text-slate-300">Time Taken</div>
              <div className="text-sm text-slate-400 mt-1">
                {timeElapsed < 120 ? '⚡ Lightning Fast!' : timeElapsed < 180 ? '🚀 Speedy!' : '🐢 Steady!'}
              </div>
            </div>
            <div className="bg-slate-800/50 rounded-2xl p-6 border border-slate-700/50">
              <div className="text-3xl font-bold text-purple-400 mb-2">{matchedPairs}</div>
              <div className="text-slate-300">Pairs Matched</div>
              <div className="text-sm text-slate-400 mt-1">Perfect Score!</div>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={initializeGame}
              className="flex items-center space-x-3 px-8 py-4 bg-gradient-to-r from-teal-500 to-blue-600 text-white rounded-2xl hover:scale-105 transition-all duration-200 text-lg font-semibold shadow-lg"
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

  return (
    <div className="min-h-screen pt-32 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center space-x-6">
            <Brain className="w-10 h-10 text-purple-400" />
            <div>
              <h2 className="text-3xl font-bold text-white font-love-ya">Memory Challenge</h2>
              <p className="text-slate-400 text-lg mt-2">Match 8 pairs of sea creatures (16 cards total)</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-8">
            <div className="text-center">
              <div className="text-2xl font-bold text-white">{moves}</div>
              <div className="text-sm text-slate-400">Moves</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-teal-400">{matchedPairs}/8</div>
              <div className="text-sm text-slate-400">Pairs</div>
            </div>
            <div className="flex items-center space-x-2 text-blue-400">
              <Timer className="w-5 h-5" />
              <span className="font-mono text-xl">{formatTime(timeElapsed)}</span>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">${convertPointsToDollars(totalEarned)}</div>
              <div className="text-sm text-slate-400">Earned</div>
            </div>
            <button
              onClick={handleExitGame}
              className="flex items-center space-x-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-slate-300 hover:text-white rounded-lg transition-all duration-200"
            >
              <X className="w-4 h-4" />
              <span>Exit</span>
            </button>
          </div>
        </div>

        {/* FIXED: 4x4 Grid for 16 cards */}
        <div className="grid grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
          {cards.map(card => (
            <div
              key={card.id}
              onClick={() => handleCardClick(card.id)}
              className={`
                relative aspect-square rounded-2xl cursor-pointer transition-all duration-300 transform
                ${card.isFlipped || card.isMatched ? 'scale-105' : 'hover:scale-105'}
                ${card.isMatched ? 'opacity-75' : ''}
              `}
            >
              <div className={`
                absolute inset-0 rounded-2xl transition-transform duration-500 preserve-3d
                ${card.isFlipped || card.isMatched ? 'rotate-y-180' : ''}
              `}>
                {/* Card Back */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-700 to-slate-800 border-2 border-slate-600 flex items-center justify-center backface-hidden">
                  <div className="text-6xl opacity-50">🌊</div>
                </div>
                
                {/* Card Front */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-teal-500/50 rotate-y-180 backface-hidden overflow-hidden">
                  <img
                    src={card.fishImage}
                    alt={card.fishName}
                    className="w-full h-full object-cover"
                    onError={(e) => {
                      e.currentTarget.src = 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=200&h=200&fit=crop';
                    }}
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-3">
                    <div className="text-white text-sm font-medium truncate">{card.fishName}</div>
                  </div>
                  
                  {card.isMatched && (
                    <div className="absolute inset-0 bg-green-500/20 flex items-center justify-center">
                      <div className="bg-green-500 rounded-full p-3">
                        <Star className="w-8 h-8 text-white" />
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center text-slate-400 text-lg max-w-2xl mx-auto">
          Click cards to flip them and find matching pairs. You need to match all 8 pairs (16 cards total) to win! 
          Earn points for each match and bonus points for speed and efficiency!
        </div>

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
                <div className="text-lg text-slate-300">
                  Total: ${convertPointsToDollars(totalEarned)}
                </div>
                <div className="flex items-center justify-center space-x-2 text-yellow-400">
                  <Coins className="w-6 h-6 animate-spin" />
                  <span className="text-lg font-medium">Ka-Ching!</span>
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