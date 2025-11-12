import React, { useState, useRef } from 'react';
import { Lock, Unlock, Eye, Sparkles, Star } from 'lucide-react';
import { Fish } from '@/lib/types';

interface FishCardProps {
  fish: Fish;
  index: number;
  onView?: (fish: Fish) => void;
}

export const FishCard: React.FC<FishCardProps> = ({ fish, index, onView }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);
  const [rippleCoords, setRippleCoords] = useState<{ x: number; y: number } | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current || !isHovered) return;
    
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    const rotateX = (y - centerY) / 15;
    const rotateY = (centerX - x) / 15;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(20px)`;
  };

  const handleMouseLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)';
    setIsHovered(false);
  };

  const handleClick = (e: React.MouseEvent) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setRippleCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    
    setTimeout(() => setRippleCoords(null), 600);
    
    if (fish.isUnlocked) {
      setIsFlipped(!isFlipped);
    }
  };

  const handleViewClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onView && fish.isUnlocked) {
      onView(fish);
    }
  };

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-slate-600 to-slate-700';
      case 'rare': return 'from-blue-600 to-blue-700';
      case 'epic': return 'from-purple-600 to-purple-700';
      case 'legendary': return 'from-orange-600 to-orange-700';
      default: return 'from-slate-600 to-slate-700';
    }
  };

  const getRarityGlow = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'shadow-slate-500/20';
      case 'rare': return 'shadow-blue-500/30 hover:shadow-glow-bio';
      case 'epic': return 'shadow-purple-500/40 hover:shadow-glow-bio';
      case 'legendary': return 'shadow-orange-500/50 hover:shadow-orange-500/60';
      default: return 'shadow-slate-500/20';
    }
  };

  const getRarityStars = (rarity: string) => {
    switch (rarity) {
      case 'common': return 1;
      case 'rare': return 2;
      case 'epic': return 3;
      case 'legendary': return 4;
      default: return 1;
    }
  };

  return (
    <div
      ref={cardRef}
      className={`
        relative group cursor-pointer transition-all duration-600 ease-spring
        ${isHovered ? 'z-20 scale-105' : 'z-10'}
        ${!fish.isUnlocked ? 'opacity-75 grayscale-[0.3] hover:grayscale-0 hover:opacity-100' : ''}
        gpu-accelerated preserve-3d
      `}
      style={{
        animationDelay: `${index * 100}ms`,
        transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0px)',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
    >
      {/* Card Container with enhanced glass morphism */}
      <div className={`
        relative w-full h-96 rounded-4xl overflow-hidden
        glass-ocean backdrop-blur-xl
        border border-slate-700/30 hover:border-teal-luminous/40
        transition-all duration-600 ease-ocean
        ${isHovered ? `${getRarityGlow(fish.rarity)} depth-2xl` : 'shadow-depth-xl'}
        ${fish.rarity === 'legendary' ? 'animate-pulse-glow' : ''}
      `}>
        
        {/* Animated gradient border for legendary fish */}
        {fish.rarity === 'legendary' && (
          <div className="absolute inset-0 rounded-4xl opacity-60 bg-gradient-to-r from-coral-warm via-coral-bright to-coral-soft bg-size-200 animate-gradient-shift" style={{ padding: '2px' }}>
            <div className="w-full h-full bg-midnight-blue rounded-4xl" />
          </div>
        )}

        {/* Ripple effect */}
        {rippleCoords && (
          <div
            className="absolute bg-teal-luminous/30 rounded-full animate-ripple pointer-events-none"
            style={{
              left: rippleCoords.x - 2,
              top: rippleCoords.y - 2,
              width: 4,
              height: 4,
            }}
          />
        )}

        {/* Content */}
        <div className="relative z-10 p-8 h-full flex flex-col">
          {/* Header with enhanced layout */}
          <div className="flex items-start justify-between mb-6">
            <div className="flex-1">
              <h3 className="text-xl font-bold text-white mb-2 truncate font-love-ya">
                {fish.name}
              </h3>
              <p className="text-sm text-slate-400 truncate font-sans-clean">
                {fish.species}
              </p>
              
              {/* Rarity stars */}
              <div className="flex items-center mt-2 space-x-1">
                {[...Array(getRarityStars(fish.rarity))].map((_, i) => (
                  <Star 
                    key={i} 
                    className={`w-3 h-3 ${fish.isUnlocked ? 'text-yellow-400 fill-current' : 'text-slate-600'}`} 
                  />
                ))}
              </div>
            </div>
            
            {/* Enhanced lock/unlock status */}
            <div className={`
              p-3 rounded-2xl transition-all duration-400
              ${fish.isUnlocked 
                ? 'bg-teal-luminous/20 text-teal-luminous shadow-glow-teal' 
                : 'bg-slate-700/50 text-slate-500'
              }
            `}>
              {fish.isUnlocked ? (
                <Unlock className="w-5 h-5" />
              ) : (
                <Lock className="w-5 h-5 animate-pulse" />
              )}
            </div>
          </div>

          {/* Fish representation with unique colors and FIXED EYES */}
          <div className="flex-1 flex items-center justify-center mb-6 relative">
            {fish.isUnlocked ? (
              <div className="relative group/fish">
                {/* Main fish shape with unique gradient */}
                <div 
                  className="w-32 h-20 rounded-full opacity-90 animate-float shadow-lg transition-all duration-600"
                  style={{
                    background: `linear-gradient(135deg, ${fish.colors.primary}, ${fish.colors.secondary})`,
                    boxShadow: `0 0 20px ${fish.colors.glow}40`,
                  }}
                />
                
                {/* Animated tail with complementary colors */}
                <div 
                  className="absolute top-4 -right-2 w-16 h-12 rounded-full opacity-70 transform rotate-45 animate-float animation-delay-300 group-hover/fish:rotate-50 transition-transform duration-400"
                  style={{
                    background: `linear-gradient(135deg, ${fish.colors.secondary}, ${fish.colors.accent})`,
                  }}
                />
                
                {/* FIXED Eye positioning - moved to proper location on fish body */}
                <div className="absolute top-6 right-6 w-4 h-4 bg-white rounded-full animate-pulse">
                  <div className="absolute top-1 left-1 w-2 h-2 bg-deep-navy rounded-full" />
                  {/* Eye highlight */}
                  <div className="absolute top-0.5 left-0.5 w-1 h-1 bg-white rounded-full opacity-80" />
                </div>
                
                {/* FIXED Fins with proper positioning */}
                <div 
                  className="absolute top-2 right-4 w-8 h-6 rounded-full opacity-60 transform -rotate-12"
                  style={{ backgroundColor: fish.colors.accent }}
                />
                <div 
                  className="absolute bottom-2 right-6 w-6 h-4 rounded-full opacity-60 transform rotate-12"
                  style={{ backgroundColor: fish.colors.accent }}
                />
                
                {/* Particle effects for rare fish */}
                {fish.rarity !== 'common' && (
                  <>
                    <Sparkles className="absolute -top-2 -right-2 w-4 h-4 text-yellow-400 animate-pulse" />
                    <Sparkles className="absolute -bottom-2 -left-2 w-3 h-3 text-coral-warm animate-pulse animation-delay-500" />
                  </>
                )}
                
                {/* Swimming trail effect with fish colors */}
                <div className="absolute inset-0 overflow-hidden rounded-full">
                  {[...Array(3)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-2 h-2 rounded-full animate-bubble-rise opacity-0 group-hover/fish:opacity-100"
                      style={{
                        backgroundColor: `${fish.colors.primary}60`,
                        left: `${20 + i * 10}%`,
                        animationDelay: `${i * 0.3}s`,
                      }}
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="relative">
                {/* Locked silhouette with scan effect */}
                <div className="w-32 h-20 bg-slate-600/30 rounded-full relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-teal-luminous/20 to-transparent animate-scan" />
                  <div className="absolute inset-0 shimmer-loading rounded-full" />
                </div>
                <Lock className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 text-slate-500 animate-pulse" />
              </div>
            )}
          </div>

          {/* Enhanced rarity badge */}
          <div className={`
            inline-flex items-center justify-center px-4 py-2 rounded-full text-sm font-medium mb-4
            bg-gradient-to-r ${getRarityColor(fish.rarity)} text-white
            shadow-depth-xl hover:scale-105 transition-transform duration-300
          `}>
            <span className="mr-2">{fish.rarity.charAt(0).toUpperCase() + fish.rarity.slice(1)}</span>
            {fish.rarity === 'legendary' && <Sparkles className="w-3 h-3" />}
          </div>

          {/* Price display */}
          {fish.price && fish.isUnlocked && (
            <div className="text-center mb-4">
              <span className="text-2xl font-bold text-coral-warm">${fish.price}</span>
            </div>
          )}

          {/* Description with better typography */}
          <p className="text-sm text-slate-400 line-clamp-3 flex-1 font-sans-clean leading-relaxed">
            {fish.isUnlocked ? fish.description : 'Discover this species to learn more about its unique characteristics and habitat...'}
          </p>

          {/* View button - only shows for unlocked fish */}
          {fish.isUnlocked && (
            <div
              className={`
                absolute bottom-6 left-6 right-6 flex items-center justify-center transition-all duration-300
                ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}
              `}
            >
              <button 
                onClick={handleViewClick}
                className="relative flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-teal-luminous to-bio-blue text-white rounded-2xl hover:scale-105 transition-all duration-300 font-semibold shadow-md"
              >
                <span className="absolute -inset-0.5 bg-gradient-to-br from-teal-luminous/40 to-bio-blue/40 rounded-2xl blur-sm opacity-20 group-hover:opacity-50 transition duration-300" />
                <span className="relative z-10 flex items-center space-x-2 cursor-pointer">
                  <Eye className="w-5 h-5" />
                  <span>View Details</span>
                </span>
              </button>
            </div>
          )}

          {/* Locked fish overlay - shows "Adopt to Unlock" when hovered */}
          {!fish.isUnlocked && (
            <div
              className={`
                absolute bottom-6 left-6 right-6 flex items-center justify-center transition-all duration-300
                ${isHovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'}
              `}
            >
              <div className="flex items-center space-x-2 px-6 py-3 bg-slate-800/90 text-slate-300 rounded-2xl border border-slate-600 backdrop-blur-sm">
                <Lock className="w-4 h-4" />
                <span className="text-sm font-medium">Adopt to Unlock</span>
              </div>
            </div>
          )}
        </div>

        {/* Hover effects overlay */}
        {isHovered && (
          <>
            {/* Subtle glow overlay */}
            <div className="absolute inset-0 bg-gradient-to-r from-teal-luminous/5 to-bio-blue/5 rounded-4xl pointer-events-none transition-opacity duration-600" />
            
            {/* Floating particles */}
            <div className="absolute top-6 left-6 w-1 h-1 bg-teal-luminous rounded-full animate-ping" />
            <div className="absolute top-12 right-8 w-1 h-1 bg-bio-blue rounded-full animate-ping animation-delay-300" />
            <div className="absolute bottom-8 left-12 w-1 h-1 bg-coral-warm rounded-full animate-ping animation-delay-600" />
          </>
        )}
      </div>
    </div>
  );
};