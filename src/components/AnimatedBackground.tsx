"use client";
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const AnimatedBackground: React.FC = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Generate consistent random values for server/client
  const bubblePositions = Array.from({ length: 25 }, (_, i) => ({
    left: 10 + (i * 3.2) % 80,
    delay: i * 0.8,
    duration: 6 + (i % 8),
    xOffset: ((i * 13) % 300 - 150),
  }));

  const streamPositions = Array.from({ length: 15 }, (_, i) => ({
    left: 15 + (i * 4.67) % 70,
    delay: i * 1.2,
    duration: 4 + (i % 6),
    xOffset: ((i * 17) % 160 - 80),
  }));

  const microBubblePositions = Array.from({ length: 30 }, (_, i) => ({
    left: 5 + (i * 3) % 90,
    delay: i * 0.5,
    duration: 3 + (i % 4),
    xOffset: ((i * 11) % 120 - 60),
  }));

  const particlePositions = Array.from({ length: 20 }, (_, i) => ({
    left: (i * 5) % 100,
    top: (i * 7) % 100,
    delay: (i * 0.1) % 2,
    duration: 4 + (i % 2),
  }));

  const clusterPositions = Array.from({ length: 8 }, (_, i) => ({
    left: 20 + (i * 7.5) % 60,
    delay: i * 2,
    duration: 8 + (i % 4),
    xOffset: ((i * 19) % 200 - 100),
  }));

  const windowHeight = isClient && typeof window !== 'undefined' ? window.innerHeight : 800;

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none -z-10">
      {/* Animated gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-cyan-800 via-cyan-900 to-lightgreen-900">
        <div className="absolute inset-0 bg-gradient-to-t from-cyan-900/20 to-transparent"></div>
      </div>

      {/* Animated waves */}
      <div className="absolute bottom-0 left-0 w-full h-32 overflow-hidden">
        <motion.div
          className="absolute bottom-0 left-0 w-[200%] h-full"
          animate={{
            x: [0, -100],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <svg
            viewBox="0 0 1200 120"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0,60 C300,120 600,0 900,60 C1050,90 1200,30 1200,60 L1200,120 L0,120 Z"
              fill="rgba(6, 182, 212, 0.1)"
            />
          </svg>
        </motion.div>
        
        <motion.div
          className="absolute bottom-0 left-0 w-[200%] h-full"
          animate={{
            x: [0, -100],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "linear",
            delay: -5
          }}
        >
          <svg
            viewBox="0 0 1200 120"
            className="w-full h-full"
            preserveAspectRatio="none"
          >
            <path
              d="M0,80 C300,20 600,100 900,40 C1050,10 1200,70 1200,40 L1200,120 L0,120 Z"
              fill="rgba(20, 184, 166, 0.08)"
            />
          </svg>
        </motion.div>
      </div>

      {/* Light rays */}
      <div className="absolute top-0 left-1/4 w-1 h-full bg-gradient-to-b from-cyan-400/20 to-transparent transform rotate-12">
        <motion.div
          className="w-full h-full bg-gradient-to-b from-cyan-400/30 to-transparent"
          animate={{
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
      </div>
      
      <div className="absolute top-0 right-1/3 w-1 h-full bg-gradient-to-b from-teal-400/15 to-transparent transform -rotate-12">
        <motion.div
          className="w-full h-full bg-gradient-to-b from-teal-400/25 to-transparent"
          animate={{
            opacity: [0.15, 0.4, 0.15],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>

      {/* Floating fish silhouettes */}
      <motion.div
        className="absolute top-1/4 left-10 w-8 h-4 opacity-20"
        animate={{
          y: [0, -20, 0],
          x: [0, 10, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      >
        <svg viewBox="0 0 32 16" className="w-full h-full fill-cyan-400">
          <path d="M2,8 Q8,2 16,8 Q24,14 30,8 L28,10 Q20,16 16,12 Q12,8 8,12 Q4,16 2,10 Z" />
        </svg>
      </motion.div>
      
      <motion.div
        className="absolute top-1/2 right-20 w-6 h-3 opacity-25"
        animate={{
          y: [0, -15, 0],
          x: [0, -8, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3
        }}
      >
        <svg viewBox="0 0 24 12" className="w-full h-full fill-teal-400">
          <path d="M1,6 Q4,2 8,6 Q12,10 16,6 Q20,2 23,6 L21,8 Q17,12 12,8 Q8,4 4,8 Q2,12 1,8 Z" />
        </svg>
      </motion.div>

      <motion.div
        className="absolute bottom-1/3 left-1/4 w-10 h-5 opacity-15"
        animate={{
          y: [0, -25, 0],
          x: [0, 15, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1
        }}
      >
        <svg viewBox="0 0 40 20" className="w-full h-full fill-blue-400">
          <path d="M3,10 Q10,4 20,10 Q30,16 37,10 L35,12 Q28,18 20,14 Q12,10 8,14 Q4,18 3,12 Z" />
        </svg>
      </motion.div>

      {/* Enhanced Rising bubbles - More bubbles with varied sizes */}
      {bubblePositions.map((bubble, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${
            i % 4 === 0 ? 'w-3 h-3 bg-cyan-300/20' :
            i % 4 === 1 ? 'w-2 h-2 bg-cyan-300/15' :
            i % 4 === 2 ? 'w-4 h-4 bg-teal-300/10' :
            'w-1 h-1 bg-cyan-300/25'
          }`}
          style={{
            left: `${bubble.left}%`,
            bottom: '-20px'
          }}
          animate={{
            y: [0, -windowHeight - 100],
            x: [0, bubble.xOffset],
            scale: [0.3, 1.2, 0.3],
            opacity: [0, 0.8, 0],
          }}
          transition={{
            duration: bubble.duration,
            repeat: Infinity,
            delay: bubble.delay,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Additional bubble streams */}
      {streamPositions.map((stream, i) => (
        <motion.div
          key={`stream-${i}`}
          className="absolute w-1 h-1 bg-cyan-200/30 rounded-full"
          style={{
            left: `${stream.left}%`,
            bottom: '-10px'
          }}
          animate={{
            y: [0, -windowHeight - 50],
            x: [0, stream.xOffset],
            scale: [0.5, 1.5, 0.2],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: stream.duration,
            repeat: Infinity,
            delay: stream.delay,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Micro bubbles for more density */}
      {microBubblePositions.map((micro, i) => (
        <motion.div
          key={`micro-${i}`}
          className="absolute w-0.5 h-0.5 bg-cyan-100/40 rounded-full"
          style={{
            left: `${micro.left}%`,
            bottom: '-5px'
          }}
          animate={{
            y: [0, -windowHeight - 30],
            x: [0, micro.xOffset],
            scale: [0.2, 1, 0.1],
            opacity: [0, 0.7, 0],
          }}
          transition={{
            duration: micro.duration,
            repeat: Infinity,
            delay: micro.delay,
            ease: "easeOut"
          }}
        />
      ))}

      {/* Floating particles */}
      {particlePositions.map((particle, i) => (
        <motion.div
          key={`particle-${i}`}
          className="absolute w-1 h-1 bg-cyan-300/30 rounded-full"
          style={{
            left: `${particle.left}%`,
            top: `${particle.top}%`
          }}
          animate={{
            scale: [0.5, 1, 0.5],
            opacity: [0.2, 0.8, 0.2],
            y: [0, -20, 0],
          }}
          transition={{
            duration: particle.duration,
            repeat: Infinity,
            delay: particle.delay,
            ease: "easeInOut"
          }}
        />
      ))}

      {/* Large bubble clusters */}
      {clusterPositions.map((cluster, i) => (
        <motion.div
          key={`cluster-${i}`}
          className="absolute"
          style={{
            left: `${cluster.left}%`,
            bottom: '-30px'
          }}
        >
          {[...Array(3)].map((_, j) => (
            <motion.div
              key={j}
              className={`absolute rounded-full ${
                j === 0 ? 'w-5 h-5 bg-cyan-300/15' :
                j === 1 ? 'w-3 h-3 bg-teal-300/20' :
                'w-2 h-2 bg-cyan-200/25'
              }`}
              style={{
                left: `${j * 8}px`,
                top: `${j * 5}px`
              }}
              animate={{
                y: [0, -windowHeight - 80],
                x: [0, cluster.xOffset],
                scale: [0.4, 1.3, 0.2],
                opacity: [0, 0.7, 0],
              }}
              transition={{
                duration: cluster.duration,
                repeat: Infinity,
                delay: cluster.delay + j * 0.3,
                ease: "easeOut"
              }}
            />
          ))}
        </motion.div>
      ))}
    </div>
  );
};

export default AnimatedBackground;