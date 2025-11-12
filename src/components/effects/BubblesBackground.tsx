'use client';
import React, { useRef, useEffect, useState } from "react";
import { motion } from "framer-motion";

interface BubblesBackgroundProps {
  density?: number;
  speed?: number;
  section?: string;
}

interface Bubble {
  size: number;
  left: number;
  delay: number;
  duration: number;
  initialScale: number;
  repeatDelay: number;
  opacity: number;
}

export function BubblesBackground({ 
  density = 10, 
  speed = 1,
  section = "default"
}: BubblesBackgroundProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [bubbles, setBubbles] = useState<Bubble[]>([]);

  const getSectionStyles = () => {
    switch(section) {
      case "hero": return { bubbleColor: "bg-cyan-300/20", yDistance: "-150vh" };
      case "mission": return { bubbleColor: "bg-cyan-400/15", yDistance: "-130vh" };
      case "adoption": return { bubbleColor: "bg-teal-300/15", yDistance: "-140vh" };
      case "newsletter": return { bubbleColor: "bg-blue-300/15", yDistance: "-120vh" };
      default: return { bubbleColor: "bg-white/10", yDistance: "-100vh" };
    }
  };

  const { bubbleColor, yDistance } = getSectionStyles();

  useEffect(() => {
    const newBubbles = Array.from({ length: density }, (_, index) => {
      const size = Math.random() * 40 + 10;
      const left = (index % 5) * 20 + Math.random() * 15;
      const delay = Math.random() * 8;
      const duration = (Math.random() * 15 + 20) / speed;
      const initialScale = Math.random() * 0.3 + 0.7;
      const repeatDelay = Math.random() * 2;

      return {
        size,
        left,
        delay,
        duration,
        initialScale,
        repeatDelay,
        opacity: Math.random() * 0.3 + 0.1,
      };
    });

    setBubbles(newBubbles);
  }, [density, speed]);

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden pointer-events-none -z-10">
      {bubbles.map(({ size, left, delay, duration, initialScale, opacity, repeatDelay }, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${bubbleColor}`}
          style={{
            width: `${size}px`,
            height: `${size}px`,
            left: `${left}%`,
            bottom: `-${size}px`,
            opacity,
            filter: `blur(${size > 30 ? 3 : 1}px)`
          }}
          initial={{ y: 0, scale: initialScale }}
          animate={{ y: yDistance, scale: initialScale + 0.2 }}
          transition={{
            delay,
            duration,
            repeat: Infinity,
            repeatDelay,
            ease: "easeInOut"
          }}
        />
      ))}
    </div>
  );
}
