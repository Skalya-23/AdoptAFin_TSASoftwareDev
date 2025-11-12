import React, { useState } from 'react';
import { Package, Sparkles, Zap, ArrowLeft, Eye, Star } from 'lucide-react';
import { EggType } from '@/lib/types';

interface EggCollectionPageProps {
  ownedEggs: EggType[];
  onHatchEgg: (egg: EggType) => void;
  onBackToShop: () => void;
}

export const EggCollectionPage: React.FC<EggCollectionPageProps> = ({ 
  ownedEggs, 
  onHatchEgg, 
  onBackToShop 
}) => {
  // const [selectedEgg, setSelectedEgg] = useState<EggType | null>(null);
  const [showDropRates, setShowDropRates] = useState<string | null>(null);

  // ENHANCED: Different egg colors based on rarity and type
  const getEggColors = (egg: EggType) => {
    // Base colors by rarity
    const rarityColors = {
      common: { base: '#6B7280', accent: '#9CA3AF', glow: '#D1D5DB' },
      rare: { base: '#2563EB', accent: '#3B82F6', glow: '#93C5FD' },
      epic: { base: '#7C3AED', accent: '#8B5CF6', glow: '#C4B5FD' },
      legendary: { base: '#F59E0B', accent: '#F97316', glow: '#FCD34D' }
    };

    // Type-specific color modifications
    const typeModifications = {
      'Coral Reef Egg': { base: '#F97316', accent: '#FB923C', glow: '#FDBA74' },
      'Deep Ocean Egg': { base: '#1E40AF', accent: '#3B82F6', glow: '#60A5FA' },
      'Tropical Paradise Egg': { base: '#059669', accent: '#10B981', glow: '#6EE7B7' },
      'Apex Predator Egg': { base: '#DC2626', accent: '#EF4444', glow: '#FCA5A5' },
      'Ocean Giant Egg': { base: '#7C2D12', accent: '#EA580C', glow: '#FB923C' },
      'Ancient Fossil Egg': { base: '#4C1D95', accent: '#7C3AED', glow: '#A78BFA' },
      'Sea Turtle Egg': { base: '#166534', accent: '#16A34A', glow: '#86EFAC' },
      'Game Fish Egg': { base: '#BE185D', accent: '#EC4899', glow: '#F9A8D4' },
      'Royal Crown Egg': { base: '#B45309', accent: '#D97706', glow: '#FCD34D' },
      'Explorer Gear Egg': { base: '#374151', accent: '#6B7280', glow: '#D1D5DB' },
      'Fashion Collection Egg': { base: '#BE185D', accent: '#EC4899', glow: '#F9A8D4' }
    };

    const baseColors = rarityColors[egg.rarity];
    const typeColors = typeModifications[egg.name as keyof typeof typeModifications];

    return typeColors || baseColors;
  };

  const getRarityGlow = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'shadow-gray-500/20';
      case 'rare': return 'shadow-blue-500/30';
      case 'epic': return 'shadow-purple-500/40';
      case 'legendary': return 'shadow-orange-500/50';
      default: return 'shadow-gray-500/20';
    }
  };

  const groupedEggs = ownedEggs.reduce((acc, egg) => {
    const key = `${egg.name}-${egg.rarity}`;
    if (!acc[key]) {
      acc[key] = { egg, count: 0 };
    }
    acc[key].count++;
    return acc;
  }, {} as Record<string, { egg: EggType; count: number }>);

  const uniqueEggs = Object.values(groupedEggs);

  if (ownedEggs.length === 0) {
    return (
      <section className="min-h-screen py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                My Egg Collection
              </span>
            </h2>
          </div>

          <div className="text-center">
            <div className="text-8xl mb-6 opacity-50">🥚</div>
            <h3 className="text-3xl font-bold text-slate-300 mb-4">No eggs in your collection</h3>
            <p className="text-slate-400 mb-8 text-lg">
              Purchase eggs from the shop to start building your collection and discover amazing sea creatures!
            </p>
            <button
              onClick={onBackToShop}
              className="px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-semibold rounded-full hover:scale-105 transition-transform duration-200 shadow-lg"
            >
              <Package className="w-5 h-5 inline mr-2" />
              Visit Egg Shop
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              <span className="bg-gradient-to-r from-orange-400 to-yellow-400 bg-clip-text text-transparent">
                My Egg Collection
              </span>
            </h2>
            <p className="text-xl text-slate-400">
              You have {ownedEggs.length} egg{ownedEggs.length !== 1 ? 's' : ''} ready to hatch
            </p>
          </div>
          
          <button
            onClick={onBackToShop}
            className="flex items-center space-x-2 px-6 py-3 bg-slate-700 hover:bg-slate-600 text-white rounded-xl transition-colors duration-200"
          >
            <ArrowLeft className="w-5 h-5" />
            <span>Back to Shop</span>
          </button>
        </div>

        {/* Collection Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 text-center">
            <div className="text-3xl font-bold text-orange-400 mb-2">{ownedEggs.length}</div>
            <div className="text-slate-300">Total Eggs</div>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 text-center">
            <div className="text-3xl font-bold text-yellow-400 mb-2">{uniqueEggs.length}</div>
            <div className="text-slate-300">Unique Types</div>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 text-center">
            <div className="text-3xl font-bold text-purple-400 mb-2">
              {ownedEggs.filter(egg => egg.rarity === 'legendary' || egg.rarity === 'epic').length}
            </div>
            <div className="text-slate-300">Epic+ Eggs</div>
          </div>
          <div className="bg-slate-800/50 rounded-xl p-6 border border-slate-700/50 text-center">
            <div className="text-3xl font-bold text-teal-400 mb-2">∞</div>
            <div className="text-slate-300">Possibilities</div>
          </div>
        </div>

        {/* ENHANCED: Egg Grid with different colors */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {uniqueEggs.map(({ egg, count }, index) => {
            console.log(egg)
            const eggColors = getEggColors(egg);
            
            return (
              <div
                key={`${egg.id}-${index}`}
                className={`group relative bg-gradient-to-br from-slate-800/90 to-slate-900/90 rounded-2xl border overflow-hidden hover:scale-105 transition-all duration-300 hover:shadow-2xl border-slate-700/50 ${getRarityGlow(egg.rarity)}`}
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Rarity Border with egg-specific colors */}
                <div className={`
                  absolute inset-0 rounded-2xl opacity-50
                  ${egg.rarity === 'legendary' ? 'animate-pulse' : ''}
                `} style={{ 
                  padding: '2px',
                  background: `linear-gradient(135deg, ${eggColors.base}, ${eggColors.accent})`
                }}>
                  <div className="w-full h-full bg-slate-900 rounded-2xl" />
                </div>

                {/* Count Badge */}
                {count > 1 && (
                  <div className="absolute top-4 right-4 bg-teal-500 text-white text-sm font-bold rounded-full w-8 h-8 flex items-center justify-center z-20">
                    {count}
                  </div>
                )}

                <div className="relative z-10 p-6">
                  {/* ENHANCED: Egg Display with unique colors */}
                  <div className="flex items-center justify-center mb-6 relative">
                    <div className={`
                      w-32 h-40 rounded-full shadow-lg relative overflow-hidden animate-float
                    `} style={{
                      background: `linear-gradient(to bottom, ${eggColors.base}, ${eggColors.accent})`
                    }}>
                      {/* Egg pattern with type-specific details */}
                      <div 
                        className="absolute inset-2 rounded-full opacity-30"
                        style={{ background: `linear-gradient(to bottom, ${eggColors.glow}, transparent)` }}
                      />
                      
                      {/* Type-specific patterns */}
                      {egg.name.includes('Coral') && (
                        <>
                          <div className="absolute top-6 left-6 w-4 h-4 rounded-full bg-orange-300/60" />
                          <div className="absolute top-12 right-8 w-2 h-2 rounded-full bg-red-300/60" />
                          <div className="absolute bottom-8 left-10 w-3 h-3 rounded-full bg-yellow-300/60" />
                        </>
                      )}
                      
                      {egg.name.includes('Deep') && (
                        <>
                          <div className="absolute top-8 left-8 w-3 h-3 rounded-full bg-cyan-300/60" />
                          <div className="absolute top-16 right-6 w-2 h-2 rounded-full bg-blue-300/60" />
                          <div className="absolute bottom-10 left-12 w-1 h-1 rounded-full bg-white/80" />
                        </>
                      )}
                      
                      {egg.name.includes('Royal') && (
                        <>
                          <div className="absolute top-6 left-1/2 transform -translate-x-1/2 w-6 h-4 bg-yellow-400/80 rounded-t-lg" />
                          <div className="absolute top-8 left-1/2 transform -translate-x-1/2 w-2 h-2 rounded-full bg-red-400/80" />
                        </>
                      )}
                      
                      {egg.name.includes('Ancient') && (
                        <>
                          <div className="absolute top-10 left-8 w-8 h-1 bg-purple-300/60 rounded-full" />
                          <div className="absolute top-14 left-10 w-6 h-1 bg-indigo-300/60 rounded-full" />
                          <div className="absolute top-18 left-12 w-4 h-1 bg-violet-300/60 rounded-full" />
                        </>
                      )}
                      
                      {/* Default pattern for other types */}
                      {!egg.name.match(/(Coral|Deep|Royal|Ancient)/) && (
                        <>
                          <div className="absolute top-6 left-6 w-4 h-4 rounded-full bg-white/30" />
                          <div className="absolute top-12 right-8 w-2 h-2 rounded-full bg-white/20" />
                        </>
                      )}
                      
                      {/* Hover wobble effect */}
                      <div className="absolute inset-0 group-hover:animate-wobble" />
                      
                      {/* Rarity sparkles */}
                      {egg.rarity === 'legendary' && (
                        <>
                          <Sparkles className="absolute top-2 right-2 w-4 h-4 text-orange-300 animate-pulse" />
                          <Sparkles className="absolute bottom-4 left-3 w-3 h-3 text-yellow-300 animate-pulse animation-delay-300" />
                        </>
                      )}
                      {egg.rarity === 'epic' && (
                        <Sparkles className="absolute top-3 right-3 w-3 h-3 text-purple-300 animate-pulse" />
                      )}
                    </div>
                  </div>

                  {/* Egg Info */}
                  <div className="text-center mb-6">
                    <h3 className="text-xl font-bold text-white mb-2">{egg.name}</h3>
                    <div className={`
                      inline-flex items-center px-3 py-1 rounded-full text-sm font-medium mb-3 text-white
                    `} style={{
                      background: `linear-gradient(135deg, ${eggColors.base}, ${eggColors.accent})`
                    }}>
                      {egg.rarity.charAt(0).toUpperCase() + egg.rarity.slice(1)}
                    </div>
                    <p className="text-sm text-slate-400 leading-relaxed">
                      {egg.description}
                    </p>
                  </div>

                  {/* Drop Rates */}
                  <div className="mb-6">
                    <button
                      onClick={() => setShowDropRates(showDropRates === egg.id ? null : egg.id)}
                      className="w-full text-sm text-slate-400 hover:text-teal-400 transition-colors duration-200 mb-2 flex items-center justify-center space-x-2"
                    >
                      <Eye className="w-4 h-4" />
                      <span>{showDropRates === egg.id ? 'Hide' : 'Show'} Hatch Chances</span>
                    </button>
                    
                    {showDropRates === egg.id && (
                      <div className="space-y-2 animate-fade-in">
                        {Object.entries(egg.hatchChances).map(([rarity, chance]) => (
                          <div key={rarity} className="flex items-center justify-between text-xs">
                            <div className="flex items-center space-x-2">
                              <Star className={`w-3 h-3 ${
                                rarity === 'legendary' ? 'text-orange-400' :
                                rarity === 'epic' ? 'text-purple-400' :
                                rarity === 'rare' ? 'text-blue-400' : 'text-gray-400'
                              }`} />
                              <span className="text-slate-300 capitalize">{rarity}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              <div className="w-16 h-1 bg-slate-700 rounded-full overflow-hidden">
                                <div 
                                  className="h-full"
                                  style={{ 
                                    width: `${chance}%`,
                                    background: `linear-gradient(135deg, ${eggColors.base}, ${eggColors.accent})`
                                  }}
                                />
                              </div>
                              <span className="text-slate-400 w-8">{chance}%</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Hatch Button */}
                  <button
                    onClick={() => onHatchEgg(ownedEggs.find(e => e.name === egg.name && e.rarity === egg.rarity)!)}
                    className={`w-full flex items-center justify-center space-x-2 px-4 py-3 font-semibold rounded-full transition-all duration-200 text-white hover:scale-105 hover:shadow-lg`}
                    style={{
                      background: `linear-gradient(135deg, ${eggColors.base}, ${eggColors.accent})`
                    }}
                  >
                    <Zap className="w-4 h-4" />
                    <span>Hatch Now!</span>
                    <Sparkles className="w-4 h-4" />
                  </button>
                </div>

                {/* Hover Effects */}
                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/5 to-blue-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl pointer-events-none" />
              </div>
            );
          })}
        </div>

        {/* Collection Tips */}
        <div className="mt-16 bg-gradient-to-r from-teal-900/30 to-blue-900/30 rounded-2xl p-8 border border-teal-500/20">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">🥚 Collection Tips</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div>
                <h4 className="text-lg font-semibold text-teal-400 mb-2">Timing is Everything</h4>
                <p className="text-slate-300 text-sm">
                  Hatch your eggs when you&apos;re ready to welcome new creatures to your aquarium. Each egg is unique!
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-blue-400 mb-2">Rarity Matters</h4>
                <p className="text-slate-300 text-sm">
                  Higher rarity eggs have better chances of producing rare and legendary creatures. Save them for special moments!
                </p>
              </div>
              <div>
                <h4 className="text-lg font-semibold text-purple-400 mb-2">Build Your Collection</h4>
                <p className="text-slate-300 text-sm">
                  Collect different types of eggs to discover the full variety of sea creatures available in AquaVerse.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};