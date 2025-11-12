"use client"
import React, { useEffect, useState, useRef } from 'react';
import { Gamepad2, Heart, Users, Star, Gift, Zap, Trophy, ArrowRight, Play, CheckCircle, Target, TrendingUp, Eye, MapPin } from 'lucide-react';

export const VirtualEggExperience: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [eggShaking, setEggShaking] = useState(false);
  const [eggHatched, setEggHatched] = useState(false);
  const [gameActive, setGameActive] = useState(false);
  const [showPlayDemo, setShowPlayDemo] = useState(true);
  const [fishMarkers, setFishMarkers] = useState<Array<{id: number, x: number, y: number, name: string, location: string, vx: number, vy: number}>>([]);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [memoryCards, setMemoryCards] = useState<Array<{id: number, isFlipped: boolean, matched: boolean, symbol: string}>>([]);
  const [gameScore, setGameScore] = useState(0);
  const gameCanvasRef = useRef<HTMLCanvasElement>(null);
  const mapCanvasRef = useRef<HTMLCanvasElement>(null);
  const mapAnimationRef = useRef<number>();

  const impactImages = [
    {
      url: 'Customization.png',
      caption: 'Thanks to you, Reef A is 95% quieter',
      donor: 'Maria & 2,340 others'
    },
    {
      url: '/sea-turtle.jpg',
      caption: 'Noise-reduction sensors protecting marine life',
      donor: 'Alex & 1,890 others'
    },
    {
      url: '/Hatcheries.jpg',
      caption: 'Thriving hatcheries in protected zones',
      donor: 'Sarah & 3,120 others'
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    const element = document.getElementById('virtual-egg-experience');
    if (element) {
      observer.observe(element);
    }

    return () => observer.disconnect();
  }, []);

  // Initialize ONLY 1 swimming fish with label
  useEffect(() => {
    if (isVisible && mapCanvasRef.current) {
      const initialFish = { 
        id: 1, 
        x: 30, 
        y: 40, 
        name: 'Luca', 
        location: 'Sydney', 
        vx: 0.8, 
        vy: 0.6 
      };
      
      setTimeout(() => {
        setFishMarkers([initialFish]);
      }, 500);
    }
  }, [isVisible]);

  // Initialize memory game
  useEffect(() => {
    const symbols = ['🐠', '🐟', '🦈', '🐙', '🦀', '🐚'];
    const cards = [];
    for (let i = 0; i < 6; i++) {
      cards.push(
        { id: i * 2, isFlipped: false, matched: false, symbol: symbols[i] },
        { id: i * 2 + 1, isFlipped: false, matched: false, symbol: symbols[i] }
      );
    }
    setMemoryCards(cards.sort(() => Math.random() - 0.5));
  }, []);

  // Auto-cycle impact images
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setCurrentImageIndex(prev => (prev + 1) % impactImages.length);
  //   }, 4000);
  //   return () => clearInterval(interval);
  // }, []);

  // Swimming fish animation - FIXED TO ACTUALLY SHOW FISH
  useEffect(() => {
    if (mapCanvasRef.current && fishMarkers.length > 0) {
      const canvas = mapCanvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const animate = () => {
        // Clear canvas
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Ocean background with realistic gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#1e40af');
        gradient.addColorStop(0.5, '#1e3a8a');
        gradient.addColorStop(1, '#1e293b');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Add subtle grid lines for map effect
        ctx.strokeStyle = 'rgba(20, 184, 166, 0.2)';
        ctx.lineWidth = 1;
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          ctx.moveTo((i * canvas.width) / 6, 0);
          ctx.lineTo((i * canvas.width) / 6, canvas.height);
          ctx.stroke();
        }
        for (let i = 0; i < 6; i++) {
          ctx.beginPath();
          ctx.moveTo(0, (i * canvas.height) / 6);
          ctx.lineTo(canvas.width, (i * canvas.height) / 6);
          ctx.stroke();
        }

        // Update and draw swimming fish
        setFishMarkers(prev => prev.map(fish => {
          let newX = fish.x + fish.vx;
          let newY = fish.y + fish.vy;
          let newVx = fish.vx;
          let newVy = fish.vy;

          // Bounce off edges with some randomness
          if (newX <= 8 || newX >= 92) {
            newVx = -newVx + (Math.random() - 0.5) * 0.2;
          }
          if (newY <= 8 || newY >= 92) {
            newVy = -newVy + (Math.random() - 0.5) * 0.2;
          }

          // Keep in bounds
          newX = Math.max(8, Math.min(92, newX));
          newY = Math.max(8, Math.min(92, newY));

          // Add slight random movement
          newVx += (Math.random() - 0.5) * 0.1;
          newVy += (Math.random() - 0.5) * 0.1;

          // Limit speed
          const speed = Math.sqrt(newVx * newVx + newVy * newVy);
          if (speed > 1.5) {
            newVx = (newVx / speed) * 1.5;
            newVy = (newVy / speed) * 1.5;
          }

          // Convert to pixel coordinates
          const pixelX = (newX / 100) * canvas.width;
          const pixelY = (newY / 100) * canvas.height;
          
          // Draw fish with glow effect
          ctx.save();
          
          // Glow effect
          ctx.shadowColor = '#14b8a6';
          ctx.shadowBlur = 15;
          ctx.shadowOffsetX = 0;
          ctx.shadowOffsetY = 0;
          
          // Draw fish emoji
          ctx.font = '28px Arial';
          ctx.fillStyle = '#14b8a6';
          ctx.textAlign = 'center';
          ctx.fillText('🐟', pixelX, pixelY);
          
          ctx.restore();

          // Draw ripple effect around fish
          ctx.strokeStyle = 'rgba(20, 184, 166, 0.3)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.arc(pixelX, pixelY, 20, 0, Math.PI * 2);
          ctx.stroke();

          return { ...fish, x: newX, y: newY, vx: newVx, vy: newVy };
        }));

        mapAnimationRef.current = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        if (mapAnimationRef.current) {
          cancelAnimationFrame(mapAnimationRef.current);
        }
      };
    }
  }, [fishMarkers.length]);

  // Memory game animation - HIDE PLAY DEMO WHEN ACTIVE
  useEffect(() => {
    if (gameActive && gameCanvasRef.current) {
      setShowPlayDemo(false); // Hide play demo when game is active
      
      const canvas = gameCanvasRef.current;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      let animationFrame: number;

      const animate = () => {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        // Ocean background
        const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
        gradient.addColorStop(0, '#1e40af');
        gradient.addColorStop(1, '#1e293b');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Draw memory cards grid (3x4)
        const cardWidth = 60;
        const cardHeight = 80;
        const startX = (canvas.width - (3 * cardWidth + 2 * 10)) / 2;
        const startY = (canvas.height - (4 * cardHeight + 3 * 10)) / 2;

        for (let row = 0; row < 4; row++) {
          for (let col = 0; col < 3; col++) {
            const cardIndex = row * 3 + col;
            if (cardIndex >= memoryCards.length) break;

            const x = startX + col * (cardWidth + 10);
            const y = startY + row * (cardHeight + 10);
            const card = memoryCards[cardIndex];

            // Card background
            ctx.fillStyle = card.matched ? '#10b981' : card.isFlipped ? '#14b8a6' : '#374151';
            ctx.fillRect(x, y, cardWidth, cardHeight);

            // Card border
            ctx.strokeStyle = '#60a5fa';
            ctx.lineWidth = 2;
            ctx.strokeRect(x, y, cardWidth, cardHeight);

            // Card content
            if (card.isFlipped || card.matched) {
              ctx.font = '32px Arial';
              ctx.fillStyle = '#ffffff';
              ctx.textAlign = 'center';
              ctx.fillText(card.symbol, x + cardWidth/2, y + cardHeight/2 + 10);
            } else {
              ctx.fillStyle = '#60a5fa';
              ctx.font = '16px Arial';
              ctx.textAlign = 'center';
              ctx.fillText('?', x + cardWidth/2, y + cardHeight/2 + 5);
            }
          }
        }

        // Score display
        ctx.fillStyle = '#ffffff';
        ctx.font = '20px Arial';
        ctx.textAlign = 'left';
        ctx.fillText(`Score: ${gameScore}`, 10, 30);

        animationFrame = requestAnimationFrame(animate);
      };

      animate();

      return () => {
        if (animationFrame) {
          cancelAnimationFrame(animationFrame);
        }
      };
    } else {
      setShowPlayDemo(true); // Show play demo when game is not active
    }
  }, [gameActive, memoryCards, gameScore]);

  const handleEggInteraction = () => {
    if (!eggHatched) {
      setEggShaking(true);
      setTimeout(() => {
        setEggShaking(false);
        setEggHatched(true);
        setTimeout(() => setEggHatched(false), 3000);
      }, 1000);
    }
  };

  const handleMemoryCardClick = (cardIndex: number) => {
    if (memoryCards[cardIndex].isFlipped || memoryCards[cardIndex].matched) return;

    const flippedCards = memoryCards.filter(card => card.isFlipped && !card.matched);
    if (flippedCards.length >= 2) return;

    setMemoryCards(prev => prev.map((card, index) => 
      index === cardIndex ? { ...card, isFlipped: true } : card
    ));

    setTimeout(() => {
      setMemoryCards(prev => {
        const newCards = [...prev];
        const currentFlipped = newCards.filter(card => card.isFlipped && !card.matched);
        
        if (currentFlipped.length === 2) {
          if (currentFlipped[0].symbol === currentFlipped[1].symbol) {
            // Match found
            newCards.forEach(card => {
              if (card.isFlipped && !card.matched) {
                card.matched = true;
                card.isFlipped = false;
              }
            });
            setGameScore(prev => prev + 10);
          } else {
            // No match, flip back
            newCards.forEach(card => {
              if (card.isFlipped && !card.matched) {
                card.isFlipped = false;
              }
            });
          }
        }
        
        return newCards;
      });
    }, 1000);
  };

  const features = [
    {
      icon: Gamepad2,
      title: 'Interactive Gaming Preview',
      description: 'Live HTML5 memory game where users match marine life symbols to earn conservation points',
      subCopy: 'Experience our core gameplay mechanics in this interactive memory game. Match marine life pairs to unlock conservation achievements and fund real ocean protection efforts.',
      animationType: 'game',
      hoverColor: 'from-purple-500 to-pink-500'
    },
    {
      icon: Gift,
      title: 'Customizable Egg Shake',
      description: 'Interactive 200×200px SVG egg with hover shake animation and click-to-hatch functionality',
      subCopy: 'Personalize your virtual marine companion with 500+ customization options. Each premium upgrade directly funds specific conservation initiatives worldwide.',
      animationType: 'egg',
      hoverColor: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Zap,
      title: 'Interactive Fish Customization',
      description: 'Dynamic 3D-style fish avatar with hover animations and modular design features',
      subCopy: 'Customize your adopted fish with over 800+ fins, patterns, and accessories. Each unique style unlock supports real-world marine habitats and endangered species protection.',
      animationType: 'impact',
      hoverColor: 'from-cyan-600 to-teal-400'
    },
    {
      icon: Trophy,
      title: 'Live Ocean Tracker Map',
      description: 'Interactive map with swimming fish showing real-time adoptions worldwide',
      subCopy: 'Track your impact on our live global map. Watch as fish swim around showing new adoptions and see the growing network of protected marine habitats.',
      animationType: 'map',
      hoverColor: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section id="virtual-egg-experience" className="py-32 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '4s' }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`text-center mb-20 transform transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <div className="inline-flex items-center space-x-2 bg-emerald-500/15 backdrop-blur-sm border border-emerald-400/40 rounded-full px-6 py-2 mb-6">
            <Gamepad2 className="w-4 h-4 text-emerald-400" />
            <span className="text-emerald-400 text-sm font-medium">Virtual Experience Innovation</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-love-ya">
            The <span className="bg-gradient-to-r from-emerald-400 via-teal-400 to-cyan-400 bg-clip-text text-transparent">
              Virtual Egg Experience
            </span>
          </h2>
          <p className="text-xl text-slate-300 max-w-4xl mx-auto leading-relaxed">
            Our revolutionary approach combines gaming, personalization, and real-world impact to create an engaging platform where every interaction contributes to marine conservation
          </p>
        </div>

        {/* Feature Cards - NO FLIP CARDS, Direct Demo Access */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className={`group bg-gradient-to-br from-slate-800/60 to-slate-700/40 backdrop-blur-xl border border-slate-600/30 rounded-3xl overflow-hidden hover:transform hover:scale-105 hover:-translate-y-4 transition-all duration-700 hover:shadow-2xl hover:shadow-emerald-500/30 relative transform ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Animated background gradient on hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${feature.hoverColor} opacity-0 group-hover:opacity-20 transition-all duration-700 rounded-3xl`}></div>
              
              {/* Custom Animation Container */}
              <div className="relative h-80 overflow-hidden bg-slate-900/50 flex items-center justify-center">
                {/* Interactive Gaming Preview - Memory Game */}
                {feature.animationType === 'game' && (
                  <div className="relative w-full h-full">
                    <canvas
                      ref={gameCanvasRef}
                      width={300}
                      height={300}
                      className="w-full h-full object-cover rounded-t-3xl cursor-pointer"
                      onMouseEnter={() => setGameActive(true)}
                      onMouseLeave={() => setGameActive(false)}
                      onClick={(e) => {
                        const rect = e.currentTarget.getBoundingClientRect();
                        const x = e.clientX - rect.left;
                        const y = e.clientY - rect.top;
                        const cardWidth = 60;
                        const cardHeight = 80;
                        const startX = (300 - (3 * cardWidth + 2 * 10)) / 2;
                        const startY = (300 - (4 * cardHeight + 3 * 10)) / 2;
                        
                        const col = Math.floor((x - startX) / (cardWidth + 10));
                        const row = Math.floor((y - startY) / (cardHeight + 10));
                        const cardIndex = row * 3 + col;
                        
                        if (col >= 0 && col < 3 && row >= 0 && row < 4 && cardIndex < memoryCards.length) {
                          handleMemoryCardClick(cardIndex);
                        }
                      }}
                    />
                    {/* Play Demo Overlay - ONLY SHOW WHEN NOT ACTIVE */}
                    {showPlayDemo && (
                      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                        <div className="bg-black/60 backdrop-blur-sm text-white px-6 py-3 rounded-full flex items-center space-x-2 text-lg">
                          <Play className="w-5 h-5" />
                          <span>Play Demo</span>
                        </div>
                      </div>
                    )}
                  </div>
                )}
                
                {/* Customizable Egg Shake */}
                {feature.animationType === 'egg' && (
                  <div className="relative flex items-center justify-center h-full">
                    <div 
                      className={`relative cursor-pointer transition-all duration-200 ${eggShaking ? 'animate-shake-egg' : ''}`}
                      onClick={handleEggInteraction}
                      onMouseEnter={() => setEggShaking(true)}
                      onMouseLeave={() => setEggShaking(false)}
                    >
                      <div className={`w-40 h-48 bg-gradient-to-b from-cyan-400 to-blue-500 rounded-full relative overflow-hidden transition-all duration-300 ${eggHatched ? 'opacity-0' : 'opacity-100'}`}>
                        <div className="absolute inset-6 bg-gradient-to-b from-cyan-300 to-blue-400 rounded-full"></div>
                        <div className="absolute top-8 left-8 w-6 h-6 bg-white/60 rounded-full"></div>
                        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 w-16 h-4 bg-teal-500 rounded-full animate-pulse"></div>
                        {eggShaking && (
                          <div className="absolute -inset-4 bg-gradient-to-r from-cyan-400/50 to-blue-500/50 rounded-full blur-lg animate-pulse"></div>
                        )}
                      </div>
                      {eggHatched && (
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="text-6xl animate-bounce">🐠</div>
                        </div>
                      )}
                      <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 text-4xl animate-bounce">✨</div>
                    </div>
                  </div>
                )}
                
                {/* Real-World Impact Gallery */}
                {feature.animationType === 'impact' && (
                  <div className="relative w-full h-full">
                    <div className="relative h-full overflow-hidden rounded-t-3xl">
                      <img
                        src={impactImages[currentImageIndex].url}
                        alt="Conservation impact"
                        className="w-full h-full object-cover transition-all duration-1000 hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-transparent to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                        <div className="bg-slate-900/95 backdrop-blur-xl rounded-xl p-4 border border-emerald-400/40">
                          <p className="text-emerald-400 text-sm font-medium">{impactImages[currentImageIndex].caption}</p>
                          <p className="text-slate-400 text-xs">{impactImages[currentImageIndex].donor}</p>
                        </div>
                      </div>
                    </div>
                    {/* <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 flex space-x-2">
                      {impactImages.map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full transition-all duration-300 ${
                            i === currentImageIndex ? 'bg-orange-400 animate-pulse' : 'bg-slate-600'
                          }`}
                        />
                      ))}
                    </div> */}
                  </div>
                )}
                
                {/* Live Ocean Tracker Map with Swimming Fish - FIXED */}
                {feature.animationType === 'map' && (
                  <div className="relative w-full h-full bg-gradient-to-b from-slate-800 to-slate-900 rounded-t-3xl overflow-hidden">
                    <canvas
                      ref={mapCanvasRef}
                      width={300}
                      height={300}
                      className="w-full h-full object-cover rounded-t-3xl"
                    />
                    
                    {/* Hover tooltips for fish - POSITIONED CORRECTLY */}
                    {fishMarkers.map((marker) => (
                      <div
                        key={marker.id}
                        className="absolute group cursor-pointer z-10"
                        style={{
                          left: `${marker.x}%`,
                          top: `${marker.y}%`,
                          transform: 'translate(-50%, -50%)'
                        }}
                      >
                        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none z-20">
                          <div className="bg-slate-900/95 backdrop-blur-xl rounded-lg p-3 border border-emerald-400/40 whitespace-nowrap">
                            <p className="text-emerald-400 text-sm font-bold">{marker.name} – {marker.location}</p>
                            <p className="text-slate-400 text-xs">Recently adopted a fin</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 relative z-10">
                <div className="mb-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-gradient-to-br from-emerald-500/20 to-teal-500/20 rounded-2xl">
                    <feature.icon className="w-6 h-6 text-emerald-400" />
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-emerald-400 transition-colors duration-300 font-love-ya">
                  {feature.title}
                </h3>
                
                <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors duration-300 text-sm mb-4">
                  {feature.description}
                </p>

                {/* Learn More Button */}
                <button 
                  onClick={() => window.open('https://www.marineconservation.org/virtual-adoption', '_blank')}
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-6 py-3 rounded-full font-semibold hover:from-emerald-600 hover:to-teal-600 transition-all duration-300 flex items-center justify-center space-x-2 w-full"
                >
                  <span>Learn More</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

function App() {
  return (
    <div className="min-h-screen">
      <VirtualEggExperience />
    </div>
  );
}

export default VirtualEggExperience;