import React, { useEffect, useState } from 'react';
import { Waves } from 'lucide-react';

export const HeroSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const scrollToImpact = () => {
    const impactSection = document.getElementById('impact-metrics');
    if (impactSection) {
      impactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToPractices = () => {
    const practicesSection = document.getElementById('sustainable-practices');
    if (practicesSection) {
      practicesSection.scrollIntoView({ behavior: 'smooth' });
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
      <div className="relative z-20 text-center px-6 max-w-5xl mx-auto">
        <div className={`mb-8 transform transition-all duration-1000 delay-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="inline-flex items-center space-x-2 bg-teal-500/15 backdrop-blur-sm border border-teal-400/40 rounded-full px-6 py-2 mb-6 hover:bg-teal-500/20 transition-all duration-300">
            <Waves className="w-4 h-4 text-teal-400" />
            <span className="text-teal-400 text-sm font-medium">Protecting Marine Life</span>
          </div>
        </div>

        <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-tight transform transition-all duration-1000 delay-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'}`}>
          <span className="bg-gradient-to-r from-teal-400 via-cyan-400 to-emerald-400 bg-clip-text text-transparent animate-gradient">
            Adopt a Fin's
          </span>
          <br />
          <span className="text-white drop-shadow-2xl">
            <span className="relative">
              Sound Pollution Counter
              <span className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-full transform scale-x-0 animate-underline"></span>
            </span>
          </span>
        </h1>
        
        <p className={`text-xl md:text-2xl lg:text-3xl text-slate-300 mb-12 leading-relaxed max-w-4xl mx-auto transform transition-all duration-1000 delay-900 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          Join us in our mission to protect marine life through
          <br />
          <span className="text-teal-400 font-semibold relative">
            innovative sound pollution reduction practices
            <span className="absolute -bottom-1 left-0 w-full h-0.5 bg-teal-400/60 rounded-full"></span>
          </span>
        </p>

        <div className={`flex flex-col sm:flex-row gap-6 justify-center mb-16 transform transition-all duration-1000 delay-1100 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <button 
            onClick={scrollToImpact}
            className="group bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-10 py-5 rounded-full font-semibold text-lg hover:from-teal-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-300 shadow-2xl hover:shadow-teal-500/30 relative overflow-hidden"
          >
            <span className="relative z-10">View Our Impact</span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="absolute inset-0 bg-gradient-to-r from-teal-400/20 to-emerald-400/20 animate-pulse"></div>
          </button>
          <button 
            onClick={scrollToPractices}
            className="group border-2 border-teal-400 text-teal-400 px-10 py-5 rounded-full font-semibold text-lg hover:bg-teal-400 hover:text-slate-900 transition-all duration-300 backdrop-blur-sm relative overflow-hidden"
          >
            <span className="relative z-10">Learn More</span>
            <div className="absolute inset-0 bg-teal-400 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
          </button>
        </div>
      </div>
    </section>
  );
};  