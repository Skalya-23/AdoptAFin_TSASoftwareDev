"use client"
import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  color: string;
  life: number;
  maxLife: number;
  type: 'bio' | 'bubble' | 'plankton';
  pulsePhase: number;
}

interface CausticRay {
  x: number;
  y: number;
  intensity: number;
  angle: number;
  length: number;
  wavePhase: number;
}

export const FloatingParticles: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);
  const particlesRef = useRef<Particle[]>([]);
  const causticsRef = useRef<CausticRay[]>([]);
  const mouseRef = useRef({ x: 0, y: 0, isMoving: false });
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const timeRef = useRef(0);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = () => setPrefersReducedMotion(mediaQuery.matches);
    mediaQuery.addEventListener('change', handleChange);
    
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    const createParticle = (): Particle => {
      const types = ['bio', 'bubble', 'plankton'] as const;
      const type = types[Math.floor(Math.random() * types.length)];
      
      const colors = {
        bio: ['#14B8A6', '#5EEAD4', '#67E8F9', '#34D399', '#A78BFA'],
        bubble: ['#67E8F9', '#93C5FD', '#DBEAFE'],
        plankton: ['#14B8A6', '#10B981', '#34D399']
      };

      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.3,
        size: Math.random() * (type === 'bubble' ? 4 : 2) + (type === 'bio' ? 2 : 1),
        opacity: Math.random() * 0.6 + 0.2,
        color: colors[type][Math.floor(Math.random() * colors[type].length)],
        life: 0,
        maxLife: Math.random() * 3000 + 2000,
        type,
        pulsePhase: Math.random() * Math.PI * 2,
      };
    };

    const createCausticRay = (): CausticRay => {
      return {
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.4,
        intensity: Math.random() * 0.2 + 0.05,
        angle: Math.random() * Math.PI * 2,
        length: Math.random() * 300 + 150,
        wavePhase: Math.random() * Math.PI * 2,
      };
    };

    const initParticles = () => {
      particlesRef.current = [];
      causticsRef.current = [];
      
      const particleCount = Math.min(120, Math.floor(canvas.width * canvas.height / 12000));
      for (let i = 0; i < particleCount; i++) {
        particlesRef.current.push(createParticle());
      }

      for (let i = 0; i < 20; i++) {
        causticsRef.current.push(createCausticRay());
      }
    };

    const updateParticles = (deltaTime: number) => {
      timeRef.current += deltaTime;
      
      particlesRef.current.forEach((particle, index) => {
        const noiseX = Math.sin(timeRef.current * 0.0003 + particle.x * 0.001 + particle.pulsePhase) * 0.2;
        const noiseY = Math.cos(timeRef.current * 0.0002 + particle.y * 0.001 + particle.pulsePhase) * 0.15;
        
        particle.x += particle.vx + noiseX;
        particle.y += particle.vy + noiseY;

        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        
        if (distance < 200 && mouseRef.current.isMoving) {
          const force = (200 - distance) / 200;
          const interactionStrength = particle.type === 'bio' ? 0.03 : 0.015;
          
          if (particle.type === 'bio') {
            particle.vx += (dx / distance) * force * interactionStrength;
            particle.vy += (dy / distance) * force * interactionStrength;
          } else {
            particle.vx -= (dx / distance) * force * interactionStrength * 0.7;
            particle.vy -= (dy / distance) * force * interactionStrength * 0.7;
          }
        }

        particle.vx += (Math.random() - 0.5) * 0.003;
        particle.vy += (Math.random() - 0.5) * 0.002;
        
        if (particle.type === 'bubble') {
          particle.vy -= 0.01;
        }

        const maxVel = particle.type === 'bubble' ? 2 : 1;
        if (Math.abs(particle.vx) > maxVel) particle.vx *= 0.95;
        if (Math.abs(particle.vy) > maxVel) particle.vy *= 0.95;

        if (particle.x < -100) particle.x = canvas.width + 100;
        if (particle.x > canvas.width + 100) particle.x = -100;
        if (particle.y < -100) particle.y = canvas.height + 100;
        if (particle.y > canvas.height + 100) particle.y = -100;

        particle.life += deltaTime;
        const pulseIntensity = Math.sin(timeRef.current * 0.003 + particle.pulsePhase) * 0.4 + 0.6;
        const lifeRatio = Math.min(particle.life / particle.maxLife, 1);
        
        if (lifeRatio < 0.1) {
          particle.opacity = (lifeRatio * 10) * (Math.random() * 0.6 + 0.2) * pulseIntensity;
        } else if (lifeRatio > 0.9) {
          particle.opacity = ((1 - lifeRatio) * 10) * (Math.random() * 0.6 + 0.2) * pulseIntensity;
        } else {
          particle.opacity = (Math.random() * 0.6 + 0.2) * pulseIntensity;
        }

        if (particle.life >= particle.maxLife) {
          const newParticle = createParticle();
          particlesRef.current[index] = newParticle;
        }
      });

      causticsRef.current.forEach(ray => {
        ray.wavePhase += deltaTime * 0.001;
        ray.x += Math.sin(ray.wavePhase) * 0.5;
        ray.y += Math.cos(ray.wavePhase) * 0.3;
        ray.intensity = (Math.sin(timeRef.current * 0.002 + ray.wavePhase) + 1) * 0.1 + 0.05;
        
        if (ray.y > canvas.height * 0.6) ray.y = Math.random() * canvas.height * 0.2;
        if (ray.x < 0 || ray.x > canvas.width) {
          ray.x = Math.random() * canvas.width;
        }
      });
    };

    const drawCaustics = () => {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      
      causticsRef.current.forEach(ray => {
        const gradient = ctx.createRadialGradient(
          ray.x, ray.y, 0,
          ray.x, ray.y, ray.length
        );
        gradient.addColorStop(0, `rgba(103, 232, 249, ${ray.intensity})`);
        gradient.addColorStop(0.3, `rgba(20, 184, 166, ${ray.intensity * 0.6})`);
        gradient.addColorStop(1, 'rgba(20, 184, 166, 0)');
        
        ctx.fillStyle = gradient;
        ctx.save();
        ctx.translate(ray.x, ray.y);
        ctx.rotate(ray.angle);
        ctx.scale(1, 0.3);
        ctx.beginPath();
        ctx.ellipse(0, 0, ray.length, ray.length, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });
      
      ctx.restore();
    };

    const drawParticle = (particle: Particle) => {
      ctx.save();
      ctx.globalAlpha = particle.opacity;
      
      switch (particle.type) {
        case 'bio':
          const bioGradient = ctx.createRadialGradient(
            particle.x, particle.y, 0,
            particle.x, particle.y, particle.size * 3
          );
          bioGradient.addColorStop(0, particle.color);
          bioGradient.addColorStop(0.3, particle.color + '80');
          bioGradient.addColorStop(1, particle.color + '00');
          
          ctx.fillStyle = bioGradient;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size * 3, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.fillStyle = particle.color;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          break;

        case 'bubble':
          const bubbleGradient = ctx.createRadialGradient(
            particle.x - particle.size * 0.3, particle.y - particle.size * 0.3, 0,
            particle.x, particle.y, particle.size
          );
          bubbleGradient.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
          bubbleGradient.addColorStop(0.2, particle.color + '40');
          bubbleGradient.addColorStop(1, particle.color + '20');
          
          ctx.fillStyle = bubbleGradient;
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          
          ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
          ctx.beginPath();
          ctx.arc(particle.x - particle.size * 0.3, particle.y - particle.size * 0.3, particle.size * 0.3, 0, Math.PI * 2);
          ctx.fill();
          break;

        case 'plankton':
          ctx.fillStyle = particle.color;
          ctx.beginPath();
          for (let a = 0; a < Math.PI * 2; a += Math.PI / 3) {
            const r = particle.size * (0.8 + Math.sin(timeRef.current * 0.005 + a) * 0.2);
            const x = particle.x + Math.cos(a) * r;
            const y = particle.y + Math.sin(a) * r;
            if (a === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.fill();
          break;
      }
      
      ctx.restore();
    };

    const draw = (currentTime: number) => {
      const deltaTime = currentTime - lastTimeRef.current;
      lastTimeRef.current = currentTime;

      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#0B1426');
      gradient.addColorStop(0.3, '#1E293B');
      gradient.addColorStop(0.7, '#334155');
      gradient.addColorStop(1, '#0B1426');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawCaustics();
      particlesRef.current.forEach(drawParticle);
    };

    const animate = (currentTime: number) => {
      updateParticles(currentTime - lastTimeRef.current);
      draw(currentTime);
      animationRef.current = requestAnimationFrame(animate);
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouseRef.current.x = e.clientX - rect.left;
      mouseRef.current.y = e.clientY - rect.top;
      mouseRef.current.isMoving = true;
      
      setTimeout(() => {
        mouseRef.current.isMoving = false;
      }, 100);
    };

    const handleResize = () => {
      resizeCanvas();
      initParticles();
    };

    resizeCanvas();
    initParticles();
    lastTimeRef.current = performance.now();
    animate(lastTimeRef.current);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('resize', handleResize);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
    };
  }, [prefersReducedMotion]);

  if (prefersReducedMotion) {
    return (
      <div className="fixed inset-0 bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 pointer-events-none z-0" />
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};