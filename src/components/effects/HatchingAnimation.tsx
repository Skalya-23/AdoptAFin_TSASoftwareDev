import React, { useState, useEffect, useRef } from 'react';
import { Egg, Creature } from '@/lib/types';
import { creatures } from '@/lib/creatures';

interface HatchingAnimationProps {
  egg: Egg;
  onComplete: (creature: Creature) => void;
  onClose: () => void;
}

type HatchPhase = 'shaking' | 'cracking' | 'hatching' | 'revealing' | 'celebrating';

const HatchingAnimation: React.FC<HatchingAnimationProps> = ({ egg, onComplete, onClose }) => {
  const [phase, setPhase] = useState<HatchPhase>('shaking');
  const [crackProgress, setCrackProgress] = useState(0);
  const [hatchedCreature, setHatchedCreature] = useState<Creature | null>(null);
  const [showFlash, setShowFlash] = useState(false);
  const [shakeIntensity, setShakeIntensity] = useState(1);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const selectCreature = (): Creature => {
    const random = Math.random() * 100;
    let selectedRarity: 'common' | 'rare' | 'epic' | 'legendary' = 'common';

    console.log(`your egg: ${JSON.stringify(egg)}`);
    console.log(`your egg has hatch chances: ${JSON.stringify(egg.hatchChances)}`);

    if (random <= egg.hatchChances.legendary) {
      selectedRarity = 'legendary';
    } else if (random <= egg.hatchChances.legendary + egg.hatchChances.epic) {
      selectedRarity = 'epic';
    } else if (random <= egg.hatchChances.legendary + egg.hatchChances.epic + egg.hatchChances.rare) {
      selectedRarity = 'rare';
    }

    const availableCreatures = creatures.filter(c => c.rarity === selectedRarity);
    const randomCreature = availableCreatures[Math.floor(Math.random() * availableCreatures.length)];
    
    return {
      ...randomCreature,
      discoveredAt: new Date(),
      isNew: true
    };
  };

  useEffect(() => {
    const runAnimation = () => {
      switch (phase) {
        case 'shaking':
          // Gradually increase shake intensity
          const shakeInterval = setInterval(() => {
            setShakeIntensity(prev => Math.min(prev + 0.3, 3));
          }, 100);
          
          timeoutRef.current = setTimeout(() => {
            clearInterval(shakeInterval);
            setPhase('cracking');
            // Start crack progression with sound effect simulation
            let progress = 0;
            const crackInterval = setInterval(() => {
              progress += 20;
              setCrackProgress(progress);
              if (progress >= 100) {
                clearInterval(crackInterval);
              }
            }, 40);
          }, 1000);
          break;

        case 'cracking':
          timeoutRef.current = setTimeout(() => {
            setPhase('hatching');
          }, 1200);
          break;

        case 'hatching':
          timeoutRef.current = setTimeout(() => {
            const creature = selectCreature();
            setHatchedCreature(creature);
            setShowFlash(true);
            setTimeout(() => setShowFlash(false), 300);
            setPhase('revealing');
          }, 1000);
          break;

        case 'revealing':
          timeoutRef.current = setTimeout(() => {
            setPhase('celebrating');
          }, 1000);
          break;

        case 'celebrating':
          timeoutRef.current = setTimeout(() => {
            if (hatchedCreature) {
              onComplete(hatchedCreature);
            }
          }, 800);
          break;
      }
    };

    runAnimation();
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [phase, hatchedCreature, onComplete]);

  const getEggStyles = () => {
    switch (egg.rarity) {
      case 'legendary':
        return {
          outerGlow: 'absolute -inset-24 bg-gradient-radial from-yellow-300/50 via-orange-400/40 to-red-500/30 rounded-full blur-3xl animate-pulse-epic',
          eggBase: 'bg-gradient-to-b from-yellow-200/95 via-orange-100/98 to-red-50/95',
          innerCore: 'absolute inset-6 bg-gradient-radial from-yellow-300/90 via-orange-200/70 to-transparent animate-pulse-core-epic',
          veins: 'absolute top-12 left-8 w-24 h-2 bg-gradient-to-r from-yellow-400/95 via-orange-300/90 to-red-400/80 rounded-full blur-sm animate-pulse-vein-epic glow-legendary',
          energyCore: 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-16 h-16 bg-gradient-radial from-white/90 via-yellow-200/80 to-orange-300/70 rounded-full blur-lg animate-pulse-energy-epic glow-legendary-intense',
          textColor: 'text-yellow-300',
          particles: 'from-yellow-400/80 to-orange-500/60'
        };
      case 'epic':
        return {
          outerGlow: 'absolute -inset-20 bg-gradient-radial from-purple-400/45 via-violet-500/35 to-blue-600/25 rounded-full blur-3xl animate-pulse-intense',
          eggBase: 'bg-gradient-to-b from-purple-200/90 via-violet-100/95 to-blue-50/90',
          innerCore: 'absolute inset-5 bg-gradient-radial from-purple-300/80 via-violet-200/60 to-transparent animate-pulse-core',
          veins: 'absolute top-10 left-7 w-20 h-1.5 bg-gradient-to-r from-purple-400/85 via-violet-300/80 to-blue-400/70 rounded-full blur-sm animate-pulse-vein glow-epic',
          energyCore: 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-gradient-radial from-white/80 via-purple-200/70 to-violet-300/60 rounded-full blur-lg animate-pulse-energy glow-epic-intense',
          textColor: 'text-purple-300',
          particles: 'from-purple-400/70 to-violet-500/50'
        };
      case 'rare':
        return {
          outerGlow: 'absolute -inset-16 bg-gradient-radial from-teal-400/40 via-cyan-500/30 to-blue-600/20 rounded-full blur-2xl animate-pulse-gentle',
          eggBase: 'bg-gradient-to-b from-teal-100/85 via-cyan-50/90 to-blue-50/85',
          innerCore: 'absolute inset-4 bg-gradient-radial from-teal-200/70 via-cyan-100/50 to-transparent animate-pulse-core',
          veins: 'absolute top-9 left-6 w-18 h-1 bg-gradient-to-r from-teal-400/80 via-cyan-300/70 to-blue-400/60 rounded-full blur-sm animate-pulse-vein glow-cyan',
          energyCore: 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-gradient-radial from-white/70 via-teal-200/60 to-cyan-300/50 rounded-full blur-md animate-pulse-energy glow-cyan-intense',
          textColor: 'text-teal-300',
          particles: 'from-teal-400/60 to-cyan-500/40'
        };
      default:
        return {
          outerGlow: 'absolute -inset-12 bg-gradient-radial from-cyan-300/35 via-blue-400/25 to-slate-500/15 rounded-full blur-xl animate-pulse-gentle',
          eggBase: 'bg-gradient-to-b from-cyan-50/80 via-blue-25/85 to-slate-50/80',
          innerCore: 'absolute inset-3 bg-gradient-radial from-cyan-100/60 via-blue-50/40 to-transparent animate-pulse-core',
          veins: 'absolute top-8 left-5 w-16 h-0.5 bg-gradient-to-r from-cyan-300/70 via-blue-200/60 to-slate-300/50 rounded-full blur-sm animate-pulse-vein',
          energyCore: 'absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 bg-gradient-radial from-white/60 via-cyan-200/50 to-blue-300/40 rounded-full blur-md animate-pulse-energy',
          textColor: 'text-cyan-300',
          particles: 'from-cyan-400/50 to-blue-500/30'
        };
    }
  };

  const styles = getEggStyles();

  const getPhaseClasses = () => {
    switch (phase) {
      case 'shaking':
        return `animate-shake-intense`;
      case 'cracking':
        return 'animate-pulse-intense';
      case 'hatching':
        return 'animate-shake-epic';
      default:
        return '';
    }
  };

  const getRarityGlow = (rarity: string) => {
    switch (rarity) {
      case 'legendary':
        return 'text-yellow-300 drop-shadow-2xl';
      case 'epic':
        return 'text-purple-300 drop-shadow-2xl';
      case 'rare':
        return 'text-teal-300 drop-shadow-xl';
      default:
        return 'text-cyan-300 drop-shadow-lg';
    }
  };

  const renderCreatureFish = (creature: Creature) => {
    // Find the corresponding fish data for colors
    const fishColors = {
      primary: creature.rarity === 'legendary' ? '#F59E0B' : 
               creature.rarity === 'epic' ? '#8B5CF6' :
               creature.rarity === 'rare' ? '#14B8A6' : '#06B6D4',
      secondary: creature.rarity === 'legendary' ? '#EF4444' : 
                creature.rarity === 'epic' ? '#A855F7' :
                creature.rarity === 'rare' ? '#10B981' : '#0EA5E9',
      accent: creature.rarity === 'legendary' ? '#F97316' : 
             creature.rarity === 'epic' ? '#C084FC' :
             creature.rarity === 'rare' ? '#34D399' : '#38BDF8',
      glow: creature.rarity === 'legendary' ? '#FB923C' : 
           creature.rarity === 'epic' ? '#DDD6FE' :
           creature.rarity === 'rare' ? '#6EE7B7' : '#7DD3FC'
    };

    return (
      <div className="relative group/fish animate-emerge">
        {/* Main fish shape */}
        <div 
          className="w-24 h-16 rounded-full opacity-90 animate-float shadow-2xl transition-all duration-500"
          style={{
            background: `linear-gradient(135deg, ${fishColors.primary}, ${fishColors.secondary})`,
            boxShadow: `0 0 30px ${fishColors.glow}60`,
          }}
        />
        
        {/* Tail */}
        <div 
          className="absolute top-3 -right-1 w-12 h-8 rounded-full opacity-80 transform rotate-45 animate-float animation-delay-300"
          style={{
            background: `linear-gradient(135deg, ${fishColors.secondary}, ${fishColors.accent})`,
          }}
        />
        
        {/* Eye */}
        <div className="absolute top-4 right-4 w-3 h-3 bg-white rounded-full animate-pulse">
          <div className="absolute top-0.5 left-0.5 w-1.5 h-1.5 bg-slate-900 rounded-full" />
          <div className="absolute top-0 left-0 w-0.5 h-0.5 bg-white rounded-full opacity-80" />
        </div>
        
        {/* Fins */}
        <div 
          className="absolute top-1 right-3 w-6 h-4 rounded-full opacity-70 transform -rotate-12"
          style={{ backgroundColor: fishColors.accent }}
        />
        <div 
          className="absolute bottom-1 right-4 w-4 h-3 rounded-full opacity-70 transform rotate-12"
          style={{ backgroundColor: fishColors.accent }}
        />
        
        {/* Sparkle effects */}
        <div className="absolute -top-2 -right-2 w-3 h-3 text-yellow-400 animate-pulse">✨</div>
        <div className="absolute -bottom-2 -left-2 w-2 h-2 text-teal-400 animate-pulse animation-delay-500">✨</div>
      </div>
    );
  };

  return (
    <div className="fixed inset-0 bg-slate-900/98 backdrop-blur-lg z-50 flex items-center justify-center">
      {/* Enhanced Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-radial from-transparent via-blue-900/30 to-blue-950/50" />
        {/* More intense particle effects */}
        {[...Array(50)].map((_, i) => (
          <div
            key={i}
            className="absolute bg-white/60 rounded-full animate-pulse"
            style={{
              width: `${1 + Math.random() * 3}px`,
              height: `${1 + Math.random() * 3}px`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${2 + Math.random() * 3}s`,
            }}
          />
        ))}
        
        {/* Energy waves during intense phases */}
        {(phase === 'hatching' || phase === 'revealing') && (
          <div className="absolute inset-0">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className={`absolute inset-0 rounded-full border-2 border-gradient-to-r ${styles.particles} animate-ping`}
                style={{
                  animationDelay: `${i * 0.5}s`,
                  animationDuration: '2s',
                }}
              />
            ))}
          </div>
        )}
      </div>

      {/* Intense White Flash */}
      {showFlash && (
        <div className="fixed inset-0 z-50 pointer-events-none">
          <div className="absolute inset-0 bg-white animate-white-flash" />
          <div className="absolute inset-0 bg-gradient-radial from-white via-yellow-200/80 to-transparent animate-white-flash" />
        </div>
      )}

      <div className="relative z-10 text-center">
        {/* Enhanced Phase Text */}
        <div className="mb-12">
          <h2 className={`text-3xl font-bold mb-4 ${styles.textColor} animate-pulse`}>
            {phase === 'shaking' && 'The egg trembles with life...'}
            {phase === 'cracking' && 'Ancient magic breaks free!'}
            {phase === 'hatching' && 'A legendary creature emerges!'}
            {phase === 'revealing' && 'Behold your new companion!'}
            {phase === 'celebrating' && 'A bond is formed!'}
          </h2>
          
          {/* Progress indicator */}
          <div className="w-64 h-2 bg-slate-700 rounded-full mx-auto overflow-hidden">
            <div 
              className={`h-full bg-gradient-to-r ${styles.particles} transition-all duration-500`}
              style={{ 
                width: `${phase === 'shaking' ? 20 : 
                         phase === 'cracking' ? 40 : 
                         phase === 'hatching' ? 70 : 
                         phase === 'revealing' ? 90 : 100}%` 
              }}
            />
          </div>
        </div>

        {/* Egg or Creature Display */}
        <div className="flex justify-center mb-12">
          {phase !== 'revealing' && phase !== 'celebrating' ? (
            // Enhanced Egg Display
            <div className={`relative ${getPhaseClasses()}`} style={{ transform: `scale(${shakeIntensity})` }}>
              <div className={styles.outerGlow} />
              
              {/* Secondary glow ring */}
              <div className="absolute -inset-12 bg-gradient-radial from-white/20 via-transparent to-transparent rounded-full blur-2xl animate-pulse-slow" />
              
              <div 
                className={`${styles.eggBase} shadow-2xl border-2 border-white/50 relative overflow-hidden`}
                style={{
                  width: '240px',
                  height: '300px',
                  borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                  filter: 'drop-shadow(0 0 20px rgba(255,255,255,0.3))',
                }}
              >
                <div 
                  className={styles.innerCore}
                  style={{
                    borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%',
                  }}
                />
                <div className={styles.veins} />
                <div className={styles.energyCore} />

                {/* Multiple crack patterns */}
                {(phase === 'cracking' || phase === 'hatching') && (
                  <div className="absolute inset-0">
                    <svg 
                      className="absolute inset-0 w-full h-full" 
                      viewBox="0 0 240 300"
                      style={{ borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }}
                    >
                      {/* Main crack */}
                      <path
                        d="M120 50 Q125 90 115 130 L120 170 Q125 210 115 250 L120 280"
                        stroke="rgba(34, 211, 238, 0.9)"
                        strokeWidth="4"
                        fill="none"
                        strokeDasharray="220"
                        strokeDashoffset={220 - (crackProgress * 2.2)}
                        className="animate-draw-crack-glow"
                      />
                      {/* Secondary cracks */}
                      <path
                        d="M80 100 Q100 120 90 140"
                        stroke="rgba(34, 211, 238, 0.7)"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="60"
                        strokeDashoffset={60 - (crackProgress * 0.6)}
                        className="animate-draw-crack-glow"
                        style={{ animationDelay: '0.5s' }}
                      />
                      <path
                        d="M160 120 Q140 140 150 160"
                        stroke="rgba(34, 211, 238, 0.7)"
                        strokeWidth="2"
                        fill="none"
                        strokeDasharray="60"
                        strokeDashoffset={60 - (crackProgress * 0.6)}
                        className="animate-draw-crack-glow"
                        style={{ animationDelay: '0.8s' }}
                      />
                    </svg>
                  </div>
                )}

                {/* Energy burst effect during hatching */}
                {phase === 'hatching' && (
                  <div className="absolute inset-0 overflow-hidden" style={{ borderRadius: '50% 50% 50% 50% / 60% 60% 40% 40%' }}>
                    {[...Array(8)].map((_, i) => (
                      <div
                        key={i}
                        className={`absolute w-1 h-8 bg-gradient-to-t ${styles.particles} animate-pulse`}
                        style={{
                          left: '50%',
                          top: '50%',
                          transform: `translate(-50%, -50%) rotate(${i * 45}deg)`,
                          transformOrigin: '50% 100px',
                          animationDelay: `${i * 0.1}s`,
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            // Enhanced Creature Display
            hatchedCreature && (
              <div className="animate-emerge">
                <div className="bg-slate-800/90 backdrop-blur-xl rounded-3xl p-10 border-2 border-slate-700/50 max-w-lg shadow-2xl">
                  <div className="text-center space-y-6">
                    {/* Creature Fish Representation */}
                    <div className="flex justify-center mb-6">
                      {renderCreatureFish(hatchedCreature)}
                    </div>
                    
                    <h3 className={`text-3xl font-bold ${getRarityGlow(hatchedCreature.rarity)} animate-pulse`}>
                      {hatchedCreature.name}
                    </h3>
                    
                    <div className={`inline-block px-6 py-3 rounded-full text-lg font-bold border-2 ${
                      hatchedCreature.rarity === 'legendary' ? 'bg-yellow-400/30 text-yellow-200 border-yellow-400/50 shadow-yellow-400/50' :
                      hatchedCreature.rarity === 'epic' ? 'bg-purple-400/30 text-purple-200 border-purple-400/50 shadow-purple-400/50' :
                      hatchedCreature.rarity === 'rare' ? 'bg-teal-400/30 text-teal-200 border-teal-400/50 shadow-teal-400/50' :
                      'bg-cyan-400/30 text-cyan-200 border-cyan-400/50 shadow-cyan-400/50'
                    } shadow-lg`}>
                      {hatchedCreature.rarity.toUpperCase()}
                    </div>
                    
                    <p className="text-white/90 text-lg leading-relaxed">
                      {hatchedCreature.description}
                    </p>
                    
                    <div className="text-white/70 space-y-2">
                      <div className="text-base"><strong>Habitat:</strong> {hatchedCreature.habitat}</div>
                      <div className="text-base"><strong>Size:</strong> {hatchedCreature.size}</div>
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </div>

        {/* Enhanced Continue Button */}
        {phase === 'celebrating' && (
          <button
            onClick={onClose}
            className="bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 hover:from-cyan-400 hover:via-blue-400 hover:to-purple-400 text-white font-bold py-4 px-12 rounded-2xl transition-all duration-300 transform hover:scale-110 shadow-2xl text-lg"
          >
            Welcome to Your Collection!
          </button>
        )}
      </div>
    </div>
  );
};

export default HatchingAnimation;