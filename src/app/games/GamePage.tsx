'use client';

import React, { useState } from 'react';
import { GameHub } from '@/components/Games/GameHub';
import { GameStats } from '@/lib/types';
import { NavbarWrapper } from '@/components/navbar-wrapper';

export const GamesPageComponent: React.FC = () => {
  const [gameStats, setGameStats] = useState<GameStats>({
    totalPoints: 5000,
    quizScore: 0,
    memoryScore: 0,
    identificationScore: 0,
    gamesPlayed: 0,
    perfectScores: 0
  });

  const handleUpdateStats = (stats: Partial<GameStats>) => {
    setGameStats(prev => ({ ...prev, ...stats }));
  };

  const handleEarnPoints = (points: number) => {
    setGameStats(prev => ({
      ...prev,
      totalPoints: prev.totalPoints + points
    }));
  };

  return (
    <>
      <div className="min-h-screen bg-slate-900 text-white p-6 pt-24">
        <GameHub
          gameStats={gameStats}
          onUpdateStats={handleUpdateStats}
          onEarnPoints={handleEarnPoints}
        />
      </div>
    </>
  );
};
