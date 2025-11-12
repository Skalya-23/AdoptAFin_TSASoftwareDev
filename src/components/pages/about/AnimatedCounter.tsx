"use client"
import React, { useState, useEffect, useRef } from 'react';

interface AnimatedCounterProps {
  end: number;
  duration?: number;
  suffix?: string;
  className?: string;
  casinoEffect?: boolean;
}

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  end,
  duration = 2000,
  suffix = '',
  className = '',
  casinoEffect = false
}) => {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(false);
  const [digits, setDigits] = useState<string[]>([]);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    if (casinoEffect) {
      // Casino slot machine effect
      const endString = end.toString();
      const digitCount = endString.length;
      let currentDigits = new Array(digitCount).fill('0');
      setDigits(currentDigits);

      const intervals: NodeJS.Timeout[] = [];
      
      // Animate each digit with staggered timing
      endString.split('').forEach((finalDigit, index) => {
        const digitDelay = index * 150; // Stagger each digit
        const digitDuration = 1500 + (index * 100); // Longer duration for later digits
        
        setTimeout(() => {
          let currentValue = 0;
          const targetValue = parseInt(finalDigit);
          const digitInterval = setInterval(() => {
            currentValue = Math.floor(Math.random() * 10);
            setDigits(prev => {
              const newDigits = [...prev];
              newDigits[index] = currentValue.toString();
              return newDigits;
            });
          }, 50);

          // Stop at target after duration
          setTimeout(() => {
            clearInterval(digitInterval);
            setDigits(prev => {
              const newDigits = [...prev];
              newDigits[index] = finalDigit;
              return newDigits;
            });
          }, digitDuration);

          intervals.push(digitInterval);
        }, digitDelay);
      });

      return () => {
        intervals.forEach(interval => clearInterval(interval));
      };
    } else {
      // Regular smooth counting animation
      let startTime: number;
      let animationFrame: number;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        
        const easeOutQuart = 1 - Math.pow(1 - progress, 4);
        const currentCount = Math.floor(easeOutQuart * end);
        
        setCount(currentCount);

        if (progress < 1) {
          animationFrame = requestAnimationFrame(animate);
        }
      };

      animationFrame = requestAnimationFrame(animate);

      return () => {
        if (animationFrame) {
          cancelAnimationFrame(animationFrame);
        }
      };
    }
  }, [isVisible, end, duration, casinoEffect]);

  return (
    <span ref={counterRef} className={className}>
      {casinoEffect ? (
        <span className="inline-flex">
          {digits.map((digit, index) => (
            <span
              key={index}
              className="inline-block w-[0.6em] text-center font-mono transition-all duration-100"
              style={{
                textShadow: '0 0 10px currentColor',
                animation: `digitFlip 0.1s ease-in-out infinite alternate`
              }}
            >
              {digit}
            </span>
          ))}
        </span>
      ) : (
        count.toLocaleString()
      )}
      {suffix}
    </span>
  );
};