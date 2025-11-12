"use client"
import React, { useEffect, useState } from 'react';
  import { Heart, Waves, Gamepad2, ArrowDown, TrendingUp, Eye } from 'lucide-react';

  export const AboutHero: React.FC = () => {
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
      const timer = setTimeout(() => setIsVisible(true), 300);
      return () => clearTimeout(timer);
    }, []);

    const scrollToVirtualEggs = () => {
      const virtualEggSection = document.getElementById('virtual-egg-experience');
      if (virtualEggSection) {
        virtualEggSection.scrollIntoView({ behavior: 'smooth' });
      }
    };

    const scrollToEnvironmentalImpact = () => {
      const impactSection = document.getElementById('environmental-impact');
      if (impactSection) {
        impactSection.scrollIntoView({ behavior: 'smooth' });
      }
    };

    const scrollToSoundPollution = () => {
      const soundSection = document.getElementById('sound-pollution-counter');
      if (soundSection) {
        soundSection.scrollIntoView({ behavior: 'smooth' });
      }
    };

    return (
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background with smooth fade-in */}
        <div className={`absolute inset-0 transition-opacity duration-2000 ${isVisible ? 'opacity-100' : 'opacity-0'}`}>
          <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-teal-900/60 to-slate-900">
            <div className="absolute inset-0 bg-[url('https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2')] bg-cover bg-center opacity-40"></div>
            <div className="absolute inset-0 bg-gradient-to-t from-slate-900/95 via-slate-900/60 to-slate-900/80"></div>
          </div>
        </div>

        {/* Animated water waves */}
        <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden">
          <div className="wave wave-1"></div>
          <div className="wave wave-2"></div>
          <div className="wave wave-3"></div>
        </div>

        {/* Content with staggered fade-in animations */}
        <div className="relative z-20 text-center px-6 max-w-6xl mx-auto">
          <div className={`mb-8 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-20 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="inline-flex items-center space-x-2 bg-teal-500/15 backdrop-blur-sm border border-teal-400/40 rounded-full px-6 py-2 mb-6 hover:bg-teal-500/20 transition-all duration-300">
              <Heart className="w-4 h-4 text-teal-400" />
              <span className="text-teal-400 text-sm font-medium">Our Mission & Innovation</span>
            </div>
          </div>

          <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-8 opacity-100' : 'translate-y-12 opacity-0'}`}>
            <span className="text-white drop-shadow-2xl font-love-ya">
              About
            </span>
            <br />
            <span className="font-love-ya bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent animate-gradient">
              Adopt a Fin
            </span>
          </h1>
          
          <p className={`text-xl md:text-2xl lg:text-3xl text-slate-300 mb-12 leading-relaxed max-w-5xl mx-auto transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            Revolutionizing marine conservation through
            <br />
            <span className="text-teal-400 font-semibold relative group cursor-pointer">
              gamified virtual experiences and sound pollution reduction
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-400/60 rounded-full transition-all duration-500 group-hover:w-full"></span>
            </span>
          </p>

          <div className={`flex flex-wrap justify-center gap-8 mb-16 transform transition-all duration-1000 delay-1100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <div className="flex items-center space-x-3 bg-slate-800/60 backdrop-blur-sm border border-teal-400/30 rounded-full px-6 py-3">
              <Waves className="w-5 h-5 text-teal-400" />
              <span className="text-slate-300 font-medium">Ocean Protection</span>
            </div>
            <div className="flex items-center space-x-3 bg-slate-800/60 backdrop-blur-sm border border-emerald-400/30 rounded-full px-6 py-3">
              <Gamepad2 className="w-5 h-5 text-emerald-400" />
              <span className="text-slate-300 font-medium">Virtual Egg Experience</span>
            </div>
            <div className="flex items-center space-x-3 bg-slate-800/60 backdrop-blur-sm border border-cyan-400/30 rounded-full px-6 py-3">
              <Heart className="w-5 h-5 text-cyan-400" />
              <span className="text-slate-300 font-medium">Community Impact</span>
            </div>
          </div>

          {/* Navigation Buttons for Each Section */}
          <div className={`flex flex-col sm:flex-row gap-6 justify-center mb-16 transform transition-all duration-1000 delay-1300 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
            <button 
              onClick={scrollToEnvironmentalImpact}
              className="group bg-gradient-to-r from-cyan-500 to-teal-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-cyan-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-cyan-500/30 relative overflow-hidden flex items-center justify-center space-x-2"
            >
              <TrendingUp className="w-5 h-5" />
              <span className="relative z-10">View Environmental Impact</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            <button 
              onClick={scrollToSoundPollution}
              className="group bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-teal-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-teal-500/30 relative overflow-hidden flex items-center justify-center space-x-2"
            >
              <Waves className="w-5 h-5" />
              <span className="relative z-10">Sound Pollution Solutions</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>

            <button 
              onClick={scrollToVirtualEggs}
              className="group bg-gradient-to-r from-emerald-500 to-cyan-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-emerald-600 hover:to-cyan-600 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-emerald-500/30 relative overflow-hidden flex items-center justify-center space-x-2"
            >
              <Gamepad2 className="w-5 h-5" />
              <span className="relative z-10">Virtual Egg Experience</span>
              <ArrowDown className="w-4 h-4 animate-bounce" />
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </section>
    );
  };