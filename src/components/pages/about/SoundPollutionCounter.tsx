"use client"
import React, { useEffect, useState, useRef } from 'react';
import { Volume2, Waves, Fish, Shield, Zap, Smartphone, CheckCircle, ArrowRight, ChevronDown } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

export const SoundPollutionCounter: React.FC = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  const pollutionSources = [
    {
      id: 'acoustic-barriers',
      icon: Volume2,
      label: 'Noise Barriers',
      title: 'Underwater Noise Pollution',
      quote: '"Undersea noise pollution is like the death of a thousand cuts… "',
      description: 'Low-frequency underwater noise, driven by shipping, construction, and seismic activity, has increased 32-fold over the past 50 years. Chronic noise disrupts communication, migration, foraging, and increases stress in marine life.',
      methods: [
        'Creates a wall of air: Air bubbles are released from perforated hoses on the seabed, forming a vertical curtain that reflects and scatters acoustic waves.',
        'Inserts a density and impedance mismatch that cuts noise by up to 95%, 20 dB, in construction/pile‑driving scenarios.',
        'Protects whales, dolphins, and fish from behavioral and reproductive harm',
        'Modular bubble lines can be deployed around construction zones, shipping channels, or oil/gas rigs without disrupting marine traffic'
      ],
      impact: { value: 20, suffix: ' dB', label: 'sound reduction garuntee' },
      liveData: { value: 747, suffix: ' barriers', label: 'active worldwide' },
      image: '/Noise-Reduction.jpg'
    },
    {
      id: 'wave-dampening',
      icon: Waves,
      label: 'Trash Collection',
      title: 'Trash/Plastic Pollution',
      quote: '"In the ocean, plastic is not just an eyesore—it\'s a death sentence for marine life."',
      description: 'Roughly 8-11 million metric tons of plastic enters oceans annually, totaling 5.25 trillion pieces, including over 236,000 tons of microplastics. This pollution affects 700+ species through entanglement, ingestion, and habitat destruction.',
      methods: [
        'Deflect and isolate trash flows: When deployed near river mouths or coastal zones, bubble curtains guide floating plastic and debris to collection zones without physical nets that can trap marine life.',
        'Prevent plastics from drifting into coral reefs, seagrass meadows, or marine sanctuaries.',
        'Unlike boom systems or barriers that disrupt animal movement, bubble curtains maintain ecological flow while passively redirecting debris.',
        ' Bubble curtains can be installed in drainage outflows and urban waterways to intercept trash before it reaches the open ocean.'
      ],
      impact: { value: 80, suffix: ' %', label: 'reduction in surface plastic drift ' },
      liveData: { value: 747, suffix: ' barriers', label: 'active worldwide' },
      image: '/ocean-pollution-plastics.jpg.jpg'
    },
    {
      id: 'marine-sanctuaries',
      icon: Fish,
      label: 'Oil Spill Containment',
      title: 'Oil Spills/Pollution',
      quote: '" Oil spills are not just environmental disasters—they are catastrophic failures in stewardship..."',
      description: 'Oil spills release toxic crude into the ocean, coating coastlines, harming wildlife, and damaging ecosystems. Even small spills can smother coral, poison fish, and cause long-term damage. The 2010 Deepwater Horizon disaster alone leaked over 200 million gallons into the Gulf of Mexico.',
      methods: [
        'Create a physical barrier: Air bubbles from the Bubble Curtains  generate a vertical wall that prevents surface oil from drifting into sensitive zones such as harbors, estuaries, or breeding areas.',
        'Bubbles redirect oil slicks toward skimmers or absorbent booms, increasing containment efficiency.',
        'Unlike chemical dispersants, bubble curtains don\'t add toxins to the marine environment.',
      ],
      impact: { value: 90, suffix: '%', label: 'of surface oil contained' },
      liveData: { value: 747, suffix: ' barriers', label: 'active worldwide' },
      image: '/Oil-Spill.jpg'
    },
  ];

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections(prev => new Set([...prev, entry.target.id]));
          }
        });
      },
      { threshold: 0.2, rootMargin: '50px' }
    );

    pollutionSources.forEach(source => {
      const element = document.getElementById(source.id);
      if (element && observerRef.current) {
        observerRef.current.observe(element);
      }
    });

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
      }
    };
  }, []);

  const scrollToSource = (sourceId: string) => {
    const element = document.getElementById(sourceId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const scrollToFirstSection = () => {
    const firstSection = document.getElementById(pollutionSources[0].id);
    if (firstSection) {
      firstSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="sound-pollution-counter" className="relative">
      {/* Navigation Header */}
      <div className="py-24 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-40 left-20 w-72 h-72 bg-teal-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-40 right-20 w-80 h-80 bg-emerald-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center space-x-2 bg-teal-500/15 backdrop-blur-sm border border-teal-400/40 rounded-full px-6 py-2 mb-6">
              <Waves className="w-4 h-4 text-teal-400" />
              <span className="text-teal-400 text-sm font-medium">Sound Pollution Solutions</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-love-ya">
              Our <span className="relative group cursor-pointer">
                <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                  Sound Pollution Counter
                </span>
                <span className="absolute -bottom-2 left-0 w-0 h-1 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full transition-all duration-500 group-hover:w-full"></span>
              </span> Practices
            </h2>
            <p className="text-xl md:text-2xl lg:text-3xl text-slate-300 mb-8 leading-relaxed max-w-5xl mx-auto transform transition-all duration-1000 delay-900 translate-y-0 opacity-100">
            Proceeds from every virtual egg or donation directly 
            <br />
            <span className="text-teal-400 font-semibold relative group cursor-pointer">
            fund bubble curtain initiatives aimed at addressing the 
              <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-teal-400/60 rounded-full transition-all duration-500 group-hover:w-full"></span>
            </span>
            <p className="text-xl md:text-2xl lg:text-3xl text-slate-300 mb-8 leading-relaxed max-w-5xl mx-auto transform transition-all duration-1000 delay-900 translate-y-0 opacity-100">
            environmental challenges outlined below
            </p>
          </p>
          </div>

          {/* Practice Navigation - Made Larger and More Prominent */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 justify-center items-center max-w-6xl mx-auto">
            {pollutionSources.map((source, index) => (
              <button
                key={index}
                onClick={() => scrollToSource(source.id)}
                className="group cursor-pointer transition-all duration-500 p-0 w-full h-64 rounded-3xl border-2 border-slate-600/50 hover:border-teal-400/60 hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/25 backdrop-blur-sm relative overflow-hidden"
                style={{ 
                  animationDelay: `${index * 100}ms`,
                  backgroundImage: `url(${source.image})`,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                  backgroundRepeat: 'no-repeat'
                }}
              >
                {/* Background overlay for better text visibility */}
                <div className="absolute inset-0 bg-slate-900/60 group-hover:bg-slate-800/50 transition-all duration-500 rounded-lg w-full"></div>
                
                {/* Gradient overlay for extra depth */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-800/40 to-slate-700/20 group-hover:from-slate-800/80 group-hover:via-slate-700/30 group-hover:to-slate-600/10 transition-all duration-500 rounded-3xl"></div>
                
                {/* Content */}
                <div className="relative z-10 flex flex-col items-center justify-center space-y-4 h-full p-6">
                  <div className="p-3 rounded-2xl bg-slate-800/80 group-hover:bg-teal-500/30 border border-slate-600/50 group-hover:border-teal-400/50 transition-all duration-300 backdrop-blur-sm">
                    <source.icon className="w-10 h-10 text-slate-300 group-hover:text-teal-300 transition-colors duration-300" />
                  </div>
                  <p className="text-lg font-semibold text-slate-200 group-hover:text-teal-300 transition-colors duration-300 text-center leading-tight">
                    {source.label}
                  </p>
                </div>
              </button>
            ))}
          </div>

          {/* Scroll Down Indicator */}
          <div className="flex flex-col items-center mt-16 mb-6">
            <button 
              onClick={scrollToFirstSection}
              className="group flex flex-col items-center space-y-2 cursor-pointer transition-all duration-500 hover:scale-105"
            >
              <p className="text-slate-400 group-hover:text-teal-400 transition-colors duration-300 text-lg font-medium">
                Scroll down for more
              </p>
              <div className="flex flex-col items-center space-y-1">
                <ChevronDown className="w-6 h-6 text-slate-400 group-hover:text-teal-400 transition-all duration-300 animate-bounce" />
                <ChevronDown className="w-5 h-5 text-slate-500 group-hover:text-teal-500 transition-all duration-300 animate-bounce" style={{ animationDelay: '0.1s' }} />
                <ChevronDown className="w-4 h-4 text-slate-600 group-hover:text-teal-600 transition-all duration-300 animate-bounce" style={{ animationDelay: '0.2s' }} />
              </div>
            </button>
          </div>
        </div>
      </div>

      {/* Condensed Source Sections */}
      {pollutionSources.map((source, index) => (
        <div
          key={source.id}
          id={source.id}
          className={`py-12 ${index % 2 === 0 ? 'bg-slate-900' : 'bg-slate-800'} relative overflow-hidden`}
        >
          <div className="absolute inset-0 opacity-5">
            <div className={`absolute ${index % 2 === 0 ? 'top-20 left-10' : 'bottom-20 right-10'} w-64 h-64 bg-teal-500 rounded-full blur-3xl`}></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-7xl mx-auto">
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                {/* Left Content Column */}
                <div className="lg:col-span-7 space-y-6">
                  {/* Title and Icon */}
                  <div className={`flex items-center space-x-4 transform transition-all duration-1000 ${
                    visibleSections.has(source.id) ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                  }`}>
                    <div className="p-3 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-2xl border border-teal-400/30">
                      <source.icon className="w-8 h-8 text-teal-400" />
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white font-love-ya">
                      {source.title}
                    </h3>
                  </div>

                  {/* Quote */}
                  <div className={`bg-gradient-to-r from-teal-500/15 to-emerald-500/15 border border-teal-400/40 rounded-2xl p-6 backdrop-blur-sm transform transition-all duration-1000 ${
                    visibleSections.has(source.id) ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                  }`} style={{ transitionDelay: '100ms' }}>
                    <p className="text-xl text-teal-400 italic font-medium mb-2">
                      {source.quote}
                    </p>
                    <p className="text-slate-400 text-sm">— Our Mission Statement</p>
                  </div>

                  {/* Description */}
                  <p className={`text-lg text-slate-300 leading-relaxed transform transition-all duration-1000 ${
                    visibleSections.has(source.id) ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                  }`} style={{ transitionDelay: '200ms' }}>
                    {source.description}
                  </p>

                  {/* Methods */}
                  <div className={`space-y-4 transform transition-all duration-1000 ${
                    visibleSections.has(source.id) ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                  }`} style={{ transitionDelay: '300ms' }}>
                    <h4 className="text-xl font-semibold text-teal-400 mb-4 font-love-ya">How We Counter This Pollution:</h4>
                    <div className="space-y-3">
                      {source.methods.map((method, methodIndex) => (
                        <div 
                          key={methodIndex} 
                          className={`flex items-start space-x-3 group transform transition-all duration-500 ${
                            visibleSections.has(source.id) ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                          }`}
                          style={{ transitionDelay: `${methodIndex * 100 + 400}ms` }}
                        >
                          <div className="w-5 h-5 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full flex items-center justify-center mt-1 group-hover:scale-110 transition-transform duration-300 flex-shrink-0">
                            <CheckCircle className="w-3 h-3 text-white" />
                          </div>
                          <p className="text-slate-300 group-hover:text-white transition-colors duration-300 flex-1 text-sm leading-relaxed">{method}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Learn More Button */}
                  <div className={`transform transition-all duration-1000 ${
                    visibleSections.has(source.id) ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`} style={{ transitionDelay: '600ms' }}>
                    <button 
                      onClick={() => window.open('https://www.marineconservation.org/sound-pollution-solutions', '_blank')}
                      className="group bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-6 py-3 rounded-full font-semibold hover:from-teal-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-teal-500/25 relative overflow-hidden flex items-center space-x-2"
                    >
                      <span className="relative z-10">Learn More</span>
                      <ArrowRight className="w-4 h-4 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                      <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    </button>
                  </div>
                </div>

                {/* Right Image and Metrics Column */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Image Section */}
                  <div className={`relative transform transition-all duration-1000 ${
                    visibleSections.has(source.id) ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
                  }`} style={{ transitionDelay: '200ms' }}>
                    <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                      <img
                        src={source.image}
                        alt={`${source.title} in action`}
                        className="w-full h-[350px] object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                    </div>
                  </div>

                  {/* Compact Metrics Box */}
                  <div className={`transform transition-all duration-1000 ${
                    visibleSections.has(source.id) ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`} style={{ transitionDelay: '400ms' }}>
                    <div className="group bg-gradient-to-br from-slate-800/90 to-slate-700/70 backdrop-blur-xl rounded-2xl p-6 border border-slate-600/40 relative overflow-hidden transform transition-all duration-500 hover:scale-105 cursor-pointer">
                      <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      {/* Live Data Background Animation */}
                      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-x-4 group-hover:translate-x-0">
                        <div className="text-right">
                          <div className="text-lg font-bold text-emerald-400">
                            <AnimatedCounter
                              end={source.liveData.value}
                              suffix={source.liveData.suffix}
                              className="text-emerald-400"
                            />
                          </div>
                          <p className="text-xs text-slate-400">{source.liveData.label}</p>
                        </div>
                      </div>

                      <div className="relative z-10">
                        <h4 className="text-sm font-semibold text-teal-400 mb-4 flex items-center space-x-2 font-love-ya">
                          <source.icon className="w-4 h-4" />
                          <span>IMPACT METRICS</span>
                        </h4>
                        <div className="text-4xl font-bold mb-2">
                          <AnimatedCounter
                            end={source.impact.value}
                            suffix={source.impact.suffix}
                            className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent"
                          />
                        </div>
                        <p className="text-slate-300 text-base">{source.impact.label}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};
