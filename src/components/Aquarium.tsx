"use client"

import React, { useEffect, useRef, useState } from 'react';
import { AdoptedFish, Fish } from '@/lib/types';
import { loveYaFont } from '@/lib/fonts';

interface AquariumProps {
  fish: AdoptedFish[];
}

interface AquariumFish {
  id: string;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetX: number;
  targetY: number;
  size: number;
  opacity: number;
  fish: AdoptedFish;
  lastDirectionChange: number;
  pulsePhase: number;
  trailParticles: TrailParticle[];
}

interface TrailParticle {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  type: string;
  color: string;
}

export const Aquarium: React.FC<AquariumProps> = ({ fish }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const aquariumFishRef = useRef<AquariumFish[]>([]);
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });
  const [debugInfo, setDebugInfo] = useState({ fishCount: 0, adoptedFish: [] as string[] });

  // CRITICAL: Log every time fish prop changes with detailed info
  const getSwimSpeed = (pattern: string) => {
    switch (pattern) {
      case 'energetic': return 2;
      case 'gentle': return 0.8;
      case 'graceful': return 1.2;
      default: return 1;
    }
  };

  const createAquariumFish = (fishData: AdoptedFish): AquariumFish => {
    const canvas = canvasRef.current;
    if (!canvas) return null!;

    const sizeMultiplier = fishData.size === 'small' ? 0.8 : fishData.size === 'large' ? 1.4 : 1;
    
    return {
      id: fishData.id.toString(),
      x: Math.random() * (canvas.width - 100) + 50,
      y: Math.random() * (canvas.height - 100) + 50,
      vx: 0,
      vy: 0,
      targetX: Math.random() * (canvas.width - 100) + 50,
      targetY: Math.random() * (canvas.height - 100) + 50,
      size: (15 + Math.random() * 10) * sizeMultiplier,
      opacity: 1,
      fish: fishData,
      lastDirectionChange: Date.now(),
      pulsePhase: 0,
      trailParticles: []
    };
  };

  useEffect(() => {
    // Initialize aquarium fish from adopted fish
    aquariumFishRef.current = fish.map(createAquariumFish).filter(Boolean);
  }, [fish]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      const container = canvas.parentElement;
      if (container) {
        const rect = container.getBoundingClientRect();
        canvas.width = rect.width;
        canvas.height = Math.max(400, rect.height);
        setCanvasSize({ width: canvas.width, height: canvas.height });
      }
    };

    const updateFish = () => {
      const now = Date.now();
      
      aquariumFishRef.current.forEach(aquariumFish => {
        const speed = getSwimSpeed(aquariumFish.fish.swim_pattern);
        
        // Change direction occasionally
        if (now - aquariumFish.lastDirectionChange > 3000 + Math.random() * 2000) {
          aquariumFish.targetX = Math.random() * (canvas.width - 100) + 50;
          aquariumFish.targetY = Math.random() * (canvas.height - 100) + 50;
          aquariumFish.lastDirectionChange = now;
        }

        // Move towards target
        const dx = aquariumFish.targetX - aquariumFish.x;
        const dy = aquariumFish.targetY - aquariumFish.y;
        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > 5) {
          aquariumFish.vx += (dx / distance) * 0.1 * speed;
          aquariumFish.vy += (dy / distance) * 0.1 * speed;
        }

        // Apply drag
        aquariumFish.vx *= 0.95;
        aquariumFish.vy *= 0.95;

        // Limit speed
        const maxSpeed = speed;
        const currentSpeed = Math.sqrt(aquariumFish.vx * aquariumFish.vx + aquariumFish.vy * aquariumFish.vy);
        if (currentSpeed > maxSpeed) {
          aquariumFish.vx = (aquariumFish.vx / currentSpeed) * maxSpeed;
          aquariumFish.vy = (aquariumFish.vy / currentSpeed) * maxSpeed;
        }

        // Update position
        aquariumFish.x += aquariumFish.vx;
        aquariumFish.y += aquariumFish.vy;

        // Boundary collision with gentle bounce
        const margin = aquariumFish.size;
        if (aquariumFish.x < margin) {
          aquariumFish.x = margin;
          aquariumFish.vx = Math.abs(aquariumFish.vx) * 0.5;
        }
        if (aquariumFish.x > canvas.width - margin) {
          aquariumFish.x = canvas.width - margin;
          aquariumFish.vx = -Math.abs(aquariumFish.vx) * 0.5;
        }
        if (aquariumFish.y < margin) {
          aquariumFish.y = margin;
          aquariumFish.vy = Math.abs(aquariumFish.vy) * 0.5;
        }
        if (aquariumFish.y > canvas.height - margin) {
          aquariumFish.y = canvas.height - margin;
          aquariumFish.vy = -Math.abs(aquariumFish.vy) * 0.5;
        }

        // Fish avoidance
        aquariumFishRef.current.forEach(otherFish => {
          if (otherFish.id !== aquariumFish.id) {
            const dx = otherFish.x - aquariumFish.x;
            const dy = otherFish.y - aquariumFish.y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const minDistance = aquariumFish.size + otherFish.size + 20;

            if (distance < minDistance && distance > 0) {
              const force = (minDistance - distance) / distance;
              aquariumFish.vx -= (dx / distance) * force * 0.1;
              aquariumFish.vy -= (dy / distance) * force * 0.1;
            }
          }
        });
      });
    };

    const drawFish = (aquariumFish: AquariumFish) => {
      ctx.save();

      // Calculate direction for fish orientation
      const angle = Math.atan2(aquariumFish.vy, aquariumFish.vx);

      ctx.translate(aquariumFish.x, aquariumFish.y);
      ctx.rotate(angle);
      
      // Use fish-specific colors with customization override
      const baseColors = aquariumFish.fish.colors;
      const customColors = aquariumFish.fish.customizations?.customColors || {};
      const colors = {
        primary: customColors.primary || baseColors.primary,
        secondary: customColors.secondary || baseColors.secondary,
        accent: customColors.accent || baseColors.accent,
        glow: customColors.glow || baseColors.glow,
      };

      // Fish body with gradient
      const bodyGradient = ctx.createLinearGradient(
        -aquariumFish.size,
        0,
        aquariumFish.size,
        0
      );
      bodyGradient.addColorStop(0, colors.primary);
      bodyGradient.addColorStop(0.5, colors.secondary);
      bodyGradient.addColorStop(1, colors.accent);

      ctx.fillStyle = bodyGradient;
      ctx.shadowBlur = 15;
      ctx.shadowColor = colors.glow;
      
      ctx.beginPath();
      ctx.ellipse(
        0,
        0,
        aquariumFish.size,
        aquariumFish.size * 0.6,
        0,
        0,
        Math.PI * 2
      );
      ctx.fill();
      
      // Fish tail with complementary colors
      ctx.fillStyle = colors.secondary;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      ctx.moveTo(-aquariumFish.size, 0);
      ctx.lineTo(-aquariumFish.size * 1.5, -aquariumFish.size * 0.4);
      ctx.lineTo(-aquariumFish.size * 1.8, 0);
      ctx.lineTo(-aquariumFish.size * 1.5, aquariumFish.size * 0.4);
      ctx.closePath();
      ctx.fill();

      // Fish fins
      ctx.fillStyle = colors.accent;
      ctx.shadowBlur = 5;
      ctx.beginPath();
      ctx.ellipse(
        aquariumFish.size * 0.2,
        -aquariumFish.size * 0.4,
        aquariumFish.size * 0.3,
        aquariumFish.size * 0.2,
        -0.3,
        0,
        Math.PI * 2
      );
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(
        aquariumFish.size * 0.2,
        aquariumFish.size * 0.4,
        aquariumFish.size * 0.3,
        aquariumFish.size * 0.2,
        0.3,
        0,
        Math.PI * 2
      );
      ctx.fill();
      
      // FIXED Fish eye - properly positioned and sized
      ctx.fillStyle = 'white';
      ctx.shadowBlur = 0;
      ctx.beginPath();
      ctx.arc(
        aquariumFish.size * 0.4,
        -aquariumFish.size * 0.15,
        aquariumFish.size * 0.12,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Eye pupil
      ctx.fillStyle = "black";
      ctx.beginPath();
      ctx.arc(
        aquariumFish.size * 0.42,
        -aquariumFish.size * 0.15,
        aquariumFish.size * 0.06,
        0,
        Math.PI * 2
      );
      ctx.fill();

      // Eye highlight
      ctx.fillStyle = "white";
      ctx.beginPath();
      ctx.arc(
        aquariumFish.size * 0.38,
        -aquariumFish.size * 0.18,
        aquariumFish.size * 0.02,
        0,
        Math.PI * 2
      );
      ctx.fill();
      
      // Draw customization accessories and hats
      const customizations = aquariumFish.fish.customizations;
      
      // Draw hat if present
      if (customizations?.hat) {
        ctx.save();
        ctx.shadowBlur = 0;
        const hatSize = aquariumFish.size * 0.8;
        const hatX = aquariumFish.size * 0.2;
        const hatY = -aquariumFish.size * 0.8;
        
        switch (customizations.hat.type) {
          case 'crown':
            // Crown base
            ctx.fillStyle = customizations.hat.color;
            ctx.fillRect(hatX - hatSize/2, hatY - hatSize/2 + 4, hatSize, hatSize/2);
            // Crown jewels
            ctx.fillStyle = customizations.hat.secondaryColor || '#FFD700';
            ctx.beginPath();
            ctx.arc(hatX, hatY - hatSize/4, hatSize/8 + 2, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(hatX - hatSize/3, hatY - hatSize/6 + 2, hatSize/12, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(hatX + hatSize/3, hatY - hatSize/6 + 2, hatSize/12, 0, Math.PI * 2);
            ctx.fill();
            break;
            
          case 'cap':
            // Cap main part
            ctx.fillStyle = customizations.hat.color;
            ctx.beginPath();
            ctx.arc(hatX, hatY, hatSize/2, 0, Math.PI, true);
            ctx.fill();
            // Cap visor
            ctx.fillStyle = customizations.hat.secondaryColor || '#1E40AF';
            ctx.fillRect(hatX - hatSize/1.5, hatY - hatSize/8 + 2, hatSize * 1.3, hatSize/6);
            break;
            
          case 'helmet':
            // Helmet
            ctx.fillStyle = customizations.hat.color;
            ctx.beginPath();
            ctx.arc(hatX, hatY, hatSize/2, 0, Math.PI * 2);
            ctx.fill();
            // Helmet shine
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.beginPath();
            ctx.arc(hatX - hatSize/6, hatY - hatSize/6 + 2, hatSize/8, 0, Math.PI * 2);
            ctx.fill();
            break;
            
          case 'headband':
            // Headband
            ctx.fillStyle = customizations.hat.color;
            ctx.fillRect(hatX - hatSize/1.2, hatY - hatSize/8, hatSize * 2.4, hatSize/4);
            break;
        }
        ctx.restore();
      }
      
      // Draw accessory if present
      if (customizations?.accessory) {
        ctx.save();
        ctx.shadowBlur = 0;
        const accessorySize = aquariumFish.size * 0.4;
        const accessoryX = aquariumFish.size * 0.6;
        const accessoryY = -aquariumFish.size * 0.3;
        
        switch (customizations.accessory.type) {
          case 'glasses':
            // Glasses frames - improved design
            ctx.strokeStyle = customizations.accessory.color;
            ctx.lineWidth = Math.max(2, aquariumFish.size * 0.08);
            // Left lens
            ctx.beginPath();
            ctx.arc(accessoryX - accessorySize/2, accessoryY, accessorySize/3, 0, Math.PI * 2);
            ctx.stroke();
            // Right lens
            ctx.beginPath();
            ctx.arc(accessoryX + accessorySize/2, accessoryY, accessorySize/3, 0, Math.PI * 2);
            ctx.stroke();
            // Bridge
            ctx.beginPath();
            ctx.moveTo(accessoryX - accessorySize/6, accessoryY);
            ctx.lineTo(accessoryX + accessorySize/6, accessoryY);
            ctx.stroke();
            // Lens reflections
            ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
            ctx.beginPath();
            ctx.arc(accessoryX - accessorySize/2 - accessorySize/8, accessoryY - accessorySize/8, accessorySize/12, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(accessoryX + accessorySize/2 - accessorySize/8, accessoryY - accessorySize/8, accessorySize/12, 0, Math.PI * 2);
            ctx.fill();
            break;
            
          case 'necklace':
            // Necklace chain - improved curved design
            ctx.strokeStyle = customizations.accessory.secondaryColor || customizations.accessory.color;
            ctx.lineWidth = Math.max(1, aquariumFish.size * 0.04);
            ctx.beginPath();
            // Draw curved chain around neck area
            for (let i = 0; i < 8; i++) {
              const angle = (Math.PI * 0.3) + (i / 7) * (Math.PI * 0.4);
              const chainX = accessoryX + Math.cos(angle) * accessorySize * 1.2;
              const chainY = accessoryY + Math.sin(angle) * accessorySize * 0.8;
              if (i === 0) {
                ctx.moveTo(chainX, chainY);
              } else {
                ctx.lineTo(chainX, chainY);
              }
            }
            ctx.stroke();
            // Necklace pendant
            ctx.fillStyle = customizations.accessory.color;
            ctx.beginPath();
            ctx.arc(accessoryX, accessoryY + accessorySize * 1.2, accessorySize/3, 0, Math.PI * 2);
            ctx.fill();
            // Pendant shine
            ctx.fillStyle = customizations.accessory.secondaryColor || 'rgba(255, 255, 255, 0.6)';
            ctx.beginPath();
            ctx.arc(accessoryX - accessorySize/8, accessoryY + accessorySize * 1.2 - accessorySize/8, accessorySize/10, 0, Math.PI * 2);
            ctx.fill();
            break;
            
          case 'bow':
            // Bow - improved symmetrical design
            ctx.fillStyle = customizations.accessory.color;
            // Left bow part
            ctx.beginPath();
            ctx.arc(accessoryX - accessorySize/3, accessoryY, accessorySize/4, 0, Math.PI * 2);
            ctx.fill();
            // Right bow part
            ctx.beginPath();
            ctx.arc(accessoryX + accessorySize/3, accessoryY, accessorySize/4, 0, Math.PI * 2);
            ctx.fill();
            // Bow center knot
            ctx.fillStyle = customizations.accessory.secondaryColor || '#000';
            ctx.fillRect(accessoryX - accessorySize/8, accessoryY - accessorySize/3, accessorySize/4, accessorySize * 0.6);
            // Bow highlight
            ctx.fillStyle = 'rgba(255, 255, 255, 0.3)';
            ctx.beginPath();
            ctx.arc(accessoryX - accessorySize/3 - accessorySize/12, accessoryY - accessorySize/12, accessorySize/16, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.arc(accessoryX + accessorySize/3 - accessorySize/12, accessoryY - accessorySize/12, accessorySize/16, 0, Math.PI * 2);
            ctx.fill();
            break;
            
          case 'scarf':
            // Scarf - improved flowing design
            ctx.fillStyle = customizations.accessory.color;
            // Main scarf band
            const scarfY = accessoryY + accessorySize/2;
            ctx.fillRect(accessoryX - accessorySize * 1.2, scarfY, accessorySize * 2.4, accessorySize/4);
            // Scarf pattern/texture
            ctx.fillStyle = customizations.accessory.secondaryColor || 'rgba(255, 255, 255, 0.2)';
            for (let i = 0; i < 4; i++) {
              const patternX = accessoryX - accessorySize + (i * accessorySize/2);
              ctx.fillRect(patternX, scarfY + accessorySize/16, accessorySize/8, accessorySize/8);
            }
            // Scarf ends (flowing effect)
            ctx.fillStyle = customizations.accessory.color;
            ctx.beginPath();
            ctx.moveTo(accessoryX - accessorySize * 1.2, scarfY + accessorySize/4);
            ctx.lineTo(accessoryX - accessorySize * 1.4, scarfY + accessorySize/2);
            ctx.lineTo(accessoryX - accessorySize * 1.1, scarfY + accessorySize/2);
            ctx.closePath();
            ctx.fill();
            ctx.beginPath();
            ctx.moveTo(accessoryX + accessorySize * 1.2, scarfY + accessorySize/4);
            ctx.lineTo(accessoryX + accessorySize * 1.4, scarfY + accessorySize/2);
            ctx.lineTo(accessoryX + accessorySize * 1.1, scarfY + accessorySize/2);
            ctx.closePath();
            ctx.fill();
            break;
            
          case 'fins':
            // Enhanced fins - magical golden fins
            console.log('DEBUG: Drawing fins accessory for fish:', aquariumFish.fish.name, 'with color:', customizations.accessory.color);
            ctx.save();
            ctx.shadowBlur = 5;
            ctx.shadowColor = customizations.accessory.color;
            
            // Enhanced top fin
            ctx.fillStyle = customizations.accessory.color;
            ctx.beginPath();
            ctx.ellipse(-aquariumFish.size * 0.2, -aquariumFish.size * 0.6, aquariumFish.size * 0.4, aquariumFish.size * 0.25, -0.3, 0, Math.PI * 2);
            ctx.fill();
            
            // Enhanced bottom fin
            ctx.beginPath();
            ctx.ellipse(-aquariumFish.size * 0.2, aquariumFish.size * 0.6, aquariumFish.size * 0.4, aquariumFish.size * 0.25, 0.3, 0, Math.PI * 2);
            ctx.fill();
            
            // Fin highlights/texture
            ctx.fillStyle = customizations.accessory.secondaryColor || 'rgba(255, 255, 255, 0.4)';
            ctx.beginPath();
            ctx.ellipse(-aquariumFish.size * 0.3, -aquariumFish.size * 0.6, aquariumFish.size * 0.15, aquariumFish.size * 0.1, -0.3, 0, Math.PI * 2);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(-aquariumFish.size * 0.3, aquariumFish.size * 0.6, aquariumFish.size * 0.15, aquariumFish.size * 0.1, 0.3, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.restore();
            break;
        }
        ctx.restore();
      }
      
      ctx.restore();
    };

    const draw = () => {
      // Clear canvas with gradient background
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "#1e293b");
      gradient.addColorStop(0.5, "#0f172a");
      gradient.addColorStop(1, "#020617");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Draw bubbles
      ctx.fillStyle = 'rgba(20, 184, 166, 0.1)';
      for (let i = 0; i < 10; i++) {
        const x = (Date.now() * 0.01 + i * 100) % canvas.width;
        const y = ((Date.now() * 0.005 + i * 50) % canvas.height);
        const size = 2 + Math.sin(Date.now() * 0.01 + i) * 2;
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw fish
      aquariumFishRef.current.forEach(drawFish);
    };

    const animate = () => {
      updateFish();
      draw();
      animationRef.current = requestAnimationFrame(animate);
    };

    resizeCanvas();
    animate();

    window.addEventListener("resize", resizeCanvas);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [fish]);

  return (
    <section className={`min-h-screen pt-24 pb-16 ${loveYaFont.className}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 font-love-ya">
            <span className="bg-gradient-to-r from-teal-400 to-blue-400 bg-clip-text text-transparent">
              My Aquarium
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Watch your customized sea creatures swim peacefully in their digital
            habitat
          </p>
        </div>

        {/* ENHANCED DEBUG INFO - SHOWS REAL-TIME FISH COUNT */}
        <div className="mb-8 bg-slate-800/50 rounded-xl p-4 border border-slate-700/50">
          <h3 className="text-lg font-bold text-white mb-2">
            🔍 REAL-TIME AQUARIUM STATUS
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div>
              <span className="text-slate-400">Fish Prop Count:</span>
              <span className="text-teal-400 font-bold ml-2 animate-pulse">
                {fish.length}
              </span>
            </div>
            <div>
              <span className="text-slate-400">Swimming Fish Count:</span>
              <span className="text-blue-400 font-bold ml-2 animate-pulse">
                {aquariumFishRef.current.length}
              </span>
            </div>
            <div>
              <span className="text-slate-400">Status:</span>
              <span
                className={`font-bold ml-2 ${
                  fish.length === aquariumFishRef.current.length
                    ? "text-green-400"
                    : "text-red-400"
                }`}
              >
                {fish.length === aquariumFishRef.current.length
                  ? "✅ SYNCED"
                  : "❌ SYNCING..."}
              </span>
            </div>
            <div className="md:col-span-3">
              <span className="text-slate-400">Fish Names:</span>
              <div className="text-green-400 font-mono text-xs mt-1">
                {debugInfo.adoptedFish.length > 0
                  ? debugInfo.adoptedFish.join(", ")
                  : "No fish adopted yet"}
              </div>
            </div>
          </div>
        </div>

        {/* Aquarium Container */}
        <div className="relative bg-gradient-to-b from-slate-800/50 to-slate-900/50 rounded-3xl border-2 border-teal-500/20 overflow-hidden shadow-2xl">
          <canvas
            ref={canvasRef}
            className="w-full h-96 md:h-[500px]"
            style={{ background: "transparent" }}
          />

          {/* Enhanced Aquarium Stats */}
          <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 border border-slate-700/50">
            <div className="text-sm text-slate-300">
              <div className="flex items-center space-x-2 mb-1">
                <div
                  className={`w-2 h-2 rounded-full animate-pulse ${
                    fish.length > 0 ? "bg-teal-400" : "bg-red-400"
                  }`}
                />
                <span>Population: {fish.length}</span>
              </div>
              <div className="text-xs text-slate-400">
                Swimming: {aquariumFishRef.current.length} fish
              </div>
              <div className="text-xs text-slate-400">
                Customized: {fish.filter(f => f.customizations && (f.customizations.hat || f.customizations.accessory)).length}
              </div>
              <div className="text-xs text-slate-400">
                Speed: Ultra-Peaceful & Natural
              </div>
            </div>
          </div>

          {/* Empty State */}
          {fish.length === 0 && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-4 opacity-50">🐠</div>
                <h3 className="text-2xl font-bold text-slate-300 mb-2">
                  Empty Aquarium
                </h3>
                <p className="text-slate-400 mb-6 max-w-md">
                  Your aquarium is waiting for its first inhabitants. Purchase
                  eggs from the shop, hatch them, and watch your fish swim here!
                </p>
                <div className="space-y-2 text-sm text-slate-500">
                  <div>1. Buy eggs from the Egg Shop</div>
                  <div>2. Go to &apos;My Eggs&apos; and hatch them</div>
                  <div>3. Customize your fish with hats and accessories</div>
                  <div>4. Watch your fish appear here!</div>
                </div>
              </div>
            </div>
          )}

          {/* Fish Swimming Indicator */}
          {fish.length > 0 && (
            <div className="absolute bottom-4 right-4 bg-slate-900/80 backdrop-blur-sm rounded-lg p-3 border border-slate-700/50">
              <div className="text-sm text-slate-300">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span>{fish.length} fish swimming ultra-peacefully</span>
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  {fish.filter(f => f.customizations?.hat).length} wearing hats
                </div>
                <div className="text-xs text-slate-400">
                  {fish.filter(f => f.customizations?.accessory).length} with accessories
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Fish Collection Display */}
        {fish.length > 0 && (
          <div className="mt-12">
            <h3 className="text-2xl font-bold text-white mb-6">
              Your Swimming Collection
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {fish.map((fishItem) => (
                <div
                  key={fishItem.id}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-xl p-4 border border-slate-700/50 text-center hover:border-teal-500/50 transition-all duration-200"
                >
                  <div className="relative">
                    <div
                      className="w-12 h-8 rounded-full mx-auto mb-2 opacity-80 animate-pulse"
                      style={{
                        background: `linear-gradient(135deg, ${fishItem.customizations?.customColors?.primary || fishItem.colors.primary}, ${fishItem.customizations?.customColors?.secondary || fishItem.colors.secondary})`
                      }}
                    />
                    {/* ENHANCED: Show customization indicators with BIGGER detailed icons */}
                    {fishItem.customizations?.hat && (
                      <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                        {fishItem.customizations.hat.type === 'crown' && (
                          <div className="w-6 h-4 bg-yellow-400 rounded-t-full border border-yellow-600" />
                        )}
                        {fishItem.customizations.hat.type === 'cap' && (
                          <div className="w-6 h-3 bg-blue-500 rounded-t-full" />
                        )}
                        {fishItem.customizations.hat.type === 'helmet' && (
                          <div className="w-6 h-6 bg-gray-600 rounded-full border border-gray-800" />
                        )}
                        {fishItem.customizations.hat.type === 'headband' && (
                          <div className="w-7 h-2 bg-green-500 rounded-full" />
                        )}
                      </div>
                    )}
                    {fishItem.customizations?.accessory && (
                      <div className="absolute top-0 right-0">
                        {fishItem.customizations.accessory.type === 'glasses' && (
                          <div className="w-4 h-3 border border-blue-400 rounded-sm" />
                        )}
                        {fishItem.customizations.accessory.type === 'necklace' && (
                          <div className="w-3 h-3 rounded-full bg-yellow-400" />
                        )}
                        {fishItem.customizations.accessory.type === 'bow' && (
                          <div className="w-3 h-3 bg-pink-400 rounded-full" />
                        )}
                        {fishItem.customizations.accessory.type === 'scarf' && (
                          <div className="w-4 h-2 bg-red-400 rounded-full" />
                        )}
                      </div>
                    )}
                  </div>
                  <h4 className="text-sm font-medium text-white truncate">
                    {fishItem.name}
                  </h4>
                  <p className="text-xs text-slate-400 capitalize">
                    {fishItem.rarity}
                  </p>
                  <div className="text-xs text-teal-400 mt-1">
                    {fishItem.customizations?.hat || fishItem.customizations?.accessory ? 'Customized 🎨' : 'Swimming 🏊‍♀️'}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Instructions */}
        <div className="mt-16 bg-gradient-to-r from-teal-900/30 to-blue-900/30 rounded-2xl p-8 border border-teal-500/20">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-white mb-4">
              🌊 How to Add Fish to Your Aquarium
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 text-left">
              <div className="bg-slate-800/30 rounded-xl p-4">
                <div className="text-3xl mb-2">🛒</div>
                <h4 className="text-lg font-semibold text-teal-400 mb-2">
                  1. Buy Eggs
                </h4>
                <p className="text-slate-300 text-sm">
                  Visit the Egg Shop and purchase mystery eggs. Play games to
                  earn money for better eggs!
                </p>
              </div>
              <div className="bg-slate-800/30 rounded-xl p-4">
                <div className="text-3xl mb-2">🥚</div>
                <h4 className="text-lg font-semibold text-blue-400 mb-2">
                  2. Hatch Eggs
                </h4>
                <p className="text-slate-300 text-sm">
                  Go to &apos;My Eggs&apos; page and click &apos;Hatch
                  Now!&apos; to discover what creature is inside each egg.
                </p>
              </div>
              <div className="bg-slate-800/30 rounded-xl p-4">
                <div className="text-3xl mb-2">🎨</div>
                <h4 className="text-lg font-semibold text-purple-400 mb-2">
                  3. Customize
                </h4>
                <p className="text-slate-300 text-sm">
                  Visit the Customize page to add hats, accessories, and custom
                  colors to your fish!
                </p>
              </div>
              <div className="bg-slate-800/30 rounded-xl p-4">
                <div className="text-3xl mb-2">🐠</div>
                <h4 className="text-lg font-semibold text-orange-400 mb-2">
                  4. Watch Them Swim
                </h4>
                <p className="text-slate-300 text-sm">
                  Your customized fish will automatically appear here in the
                  aquarium and swim around ultra-peacefully!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
