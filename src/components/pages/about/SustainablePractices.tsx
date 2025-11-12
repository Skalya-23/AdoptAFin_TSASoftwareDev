import React, { useEffect, useState, useRef } from 'react';
import { Volume2, Waves, Fish, Shield, Zap, Smartphone, CheckCircle, ArrowRight } from 'lucide-react';
import { AnimatedCounter  } from './AnimatedCounter';
export const SustainablePractices: React.FC = () => {
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const observerRef = useRef<IntersectionObserver | null>(null);

  const practices = [
    { 
      id: 'acoustic-barriers',
      icon: Volume2, 
      label: 'Acoustic Barriers', 
      title: 'Underwater Acoustic Barriers',
      quote: '"Silent Seas, Thriving Marine Life."',
      description: 'Advanced sound-dampening barriers that reduce underwater noise pollution by up to 90%, creating safe havens for marine communication and natural behavior patterns.',
      benefits: [
        { title: 'Zero Sound Leakage', desc: 'Advanced barrier technology prevents acoustic pollution' },
        { title: 'Marine Life Protection', desc: 'Preserving natural communication patterns' },
        { title: 'Ecosystem Restoration', desc: 'Barriers help restore natural balance' },
        { title: 'Smart Monitoring', desc: 'Real-time noise level tracking and analysis' }
      ],
      metric: { value: 89500, suffix: ' dB', label: 'sound pollution reduced annually' },
      image: 'https://images.pexels.com/photos/847393/pexels-photo-847393.jpeg?auto=compress&cs=tinysrgb&w=1200',
      highlight: 'Noise-free zones established in 2024'
    },
    { 
      id: 'wave-dampening',
      icon: Waves, 
      label: 'Wave Dampening', 
      title: 'Hydrodynamic Wave Dampening Systems',
      quote: '"Calming the Chaos, Protecting the Peace."',
      description: 'Innovative wave energy absorption technology that reduces ship-generated noise waves and protects sensitive marine habitats from acoustic disruption.',
      benefits: [
        { title: 'Wave Energy Absorption', desc: 'Converts harmful sound waves into harmless energy' },
        { title: 'Habitat Protection', desc: 'Shields coral reefs and breeding grounds' },
        { title: 'Natural Integration', desc: 'Systems blend seamlessly with ocean environment' },
        { title: 'Self-Sustaining', desc: 'Powered by renewable ocean energy' }
      ],
      metric: { value: 156000, suffix: ' sq km', label: 'ocean area protected from wave noise' },
      image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1200',
      highlight: 'Wave dampening efficiency increased by 45%'
    },
    { 
      id: 'marine-sanctuaries',
      icon: Fish, 
      label: 'Marine Sanctuaries', 
      title: 'Protected Marine Sanctuaries',
      quote: '"Safe Havens for Ocean Life."',
      description: 'Establishing and maintaining quiet zones where marine life can thrive without the interference of human-generated noise pollution, ensuring species survival.',
      benefits: [
        { title: 'Wildlife Corridors', desc: 'Safe passage routes for migrating species' },
        { title: 'Breeding Protection', desc: 'Quiet zones for reproduction and nesting' },
        { title: 'Research Stations', desc: 'Monitoring marine behavior and health' },
        { title: 'Community Engagement', desc: 'Local partnerships for conservation' }
      ],
      metric: { value: 847, suffix: ' zones', label: 'protected sanctuaries established' },
      image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1200',
      highlight: 'New sanctuary network launched in 2024'
    },
    { 
      id: 'noise-shields',
      icon: Shield, 
      label: 'Noise Shields', 
      title: 'Portable Noise Shield Technology',
      quote: '"Instant Protection, Lasting Impact."',
      description: 'Deployable acoustic shields that can be rapidly installed around construction sites, ports, and industrial marine activities to prevent sound pollution.',
      benefits: [
        { title: 'Rapid Deployment', desc: 'Quick installation for emergency protection' },
        { title: 'Modular Design', desc: 'Scalable to any project size' },
        { title: 'Multi-Frequency Blocking', desc: 'Effective against various noise types' },
        { title: 'Eco-Friendly Materials', desc: 'Biodegradable and ocean-safe components' }
      ],
      metric: { value: 2340, suffix: ' sites', label: 'industrial sites equipped with shields' },
      image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1200',
      highlight: 'Shield technology upgraded in 2024'
    },
    { 
      id: 'silent-propulsion',
      icon: Zap, 
      label: 'Silent Propulsion', 
      title: 'Silent Ship Propulsion Systems',
      quote: '"Whisper-Quiet Voyages."',
      description: 'Revolutionary propulsion technology that eliminates cavitation noise and reduces ship-generated acoustic pollution by 95% through advanced engineering.',
      benefits: [
        { title: 'Cavitation Elimination', desc: 'Advanced blade design prevents noise bubbles' },
        { title: 'Electric Hybrid Systems', desc: 'Quiet electric motors for sensitive areas' },
        { title: 'Vibration Dampening', desc: 'Hull modifications reduce sound transmission' },
        { title: 'Route Optimization', desc: 'AI-powered quiet shipping lanes' }
      ],
      metric: { value: 1250, suffix: ' ships', label: 'vessels equipped with silent propulsion' },
      image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1200',
      highlight: 'Fleet conversion completed in 2024'
    },
    { 
      id: 'smart-monitoring',
      icon: Smartphone, 
      label: 'Smart Monitoring', 
      title: 'AI-Powered Acoustic Monitoring Network',
      quote: '"Intelligence Meets Conservation."',
      description: 'Global network of underwater sensors using artificial intelligence to monitor, predict, and prevent harmful noise pollution events in real-time.',
      benefits: [
        { title: 'Real-Time Detection', desc: 'Instant alerts for noise pollution events' },
        { title: 'Predictive Analytics', desc: 'AI forecasts potential acoustic threats' },
        { title: 'Species Tracking', desc: 'Monitor marine life response to noise reduction' },
        { title: 'Global Coordination', desc: 'Worldwide network of monitoring stations' }
      ],
      metric: { value: 3400, suffix: ' sensors', label: 'monitoring devices deployed globally' },
      image: 'https://images.pexels.com/photos/1001682/pexels-photo-1001682.jpeg?auto=compress&cs=tinysrgb&w=1200',
      highlight: 'AI monitoring system launched in 2024'
    }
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

    // Observe all practice sections
    practices.forEach(practice => {
      const element = document.getElementById(practice.id);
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

  const scrollToPractice = (practiceId: string) => {
    const element = document.getElementById(practiceId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="sustainable-practices" className="relative">
      {/* Navigation Header */}
      <div className="py-24 bg-gradient-to-b from-slate-800 to-slate-900 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute top-40 left-20 w-72 h-72 bg-teal-500 rounded-full blur-3xl"></div>
          <div className="absolute bottom-40 right-20 w-80 h-80 bg-emerald-500 rounded-full blur-3xl"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-teal-500/15 backdrop-blur-sm border border-teal-400/40 rounded-full px-6 py-2 mb-6">
              <Waves className="w-4 h-4 text-teal-400" />
              <span className="text-teal-400 text-sm font-medium">Sustainable Solutions</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
              Our <span className="relative group cursor-pointer">
                <span className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent">
                  Sound Pollution Counter
                </span>
                <span className="absolute -bottom-2 left-0 w-0 h-1 bg-gradient-to-r from-teal-400 to-emerald-400 rounded-full transition-all duration-500 group-hover:w-full"></span>
              </span> Practices
            </h2>
            <p className="text-xl text-slate-300 max-w-3xl mx-auto">
              Innovative technologies and methodologies designed to create quieter oceans for marine life through comprehensive noise reduction strategies
            </p>
          </div>

          {/* Practice Navigation */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 max-w-6xl mx-auto">
            {practices.map((practice, index) => (
              <button
                key={index}
                onClick={() => scrollToPractice(practice.id)}
                className="group cursor-pointer transition-all duration-500 p-6 rounded-2xl border-2 bg-slate-800/60 border-slate-600/50 hover:border-teal-400/60 hover:bg-slate-700/60 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/20 backdrop-blur-sm"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-center space-y-3">
                  <div className="p-2 rounded-xl bg-slate-700/50 group-hover:bg-teal-500/20 transition-all duration-300">
                    <practice.icon className="w-8 h-8 text-slate-400 group-hover:text-teal-400 transition-colors duration-300" />
                  </div>
                  <p className="text-sm font-semibold text-slate-400 group-hover:text-teal-400 transition-colors duration-300 text-center">
                    {practice.label}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Alternating Practice Sections */}
      {practices.map((practice, index) => (
        <div
          key={practice.id}
          id={practice.id}
          className={`py-24 ${index % 2 === 0 ? 'bg-slate-900' : 'bg-slate-800'} relative overflow-hidden`}
        >
          {/* Background decoration */}
          <div className="absolute inset-0 opacity-5">
            <div className={`absolute ${index % 2 === 0 ? 'top-20 left-10' : 'bottom-20 right-10'} w-64 h-64 bg-teal-500 rounded-full blur-3xl`}></div>
            <div className={`absolute ${index % 2 === 0 ? 'bottom-20 right-10' : 'top-20 left-10'} w-96 h-96 bg-emerald-500 rounded-full blur-3xl`}></div>
          </div>

          <div className="container mx-auto px-6 relative z-10">
            <div className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
              {/* Content */}
              <div className={`space-y-8 ${index % 2 === 1 ? 'lg:col-start-2' : ''} transform transition-all duration-1000 ${
                visibleSections.has(practice.id) ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`}>
                <div className="flex items-center space-x-4">
                  <div className="p-3 bg-gradient-to-br from-teal-500/20 to-emerald-500/20 rounded-2xl border border-teal-400/30">
                    <practice.icon className="w-8 h-8 text-teal-400" />
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-white">
                    {practice.title}
                  </h3>
                </div>
                
                <div className="bg-gradient-to-r from-teal-500/15 to-emerald-500/15 border border-teal-400/40 rounded-2xl p-6 backdrop-blur-sm">
                  <p className="text-2xl text-teal-400 italic font-medium mb-2">
                    {practice.quote}
                  </p>
                  <p className="text-slate-400 text-sm">— Our Mission Statement</p>
                </div>

                <p className="text-lg text-slate-300 leading-relaxed">
                  {practice.description}
                </p>

                <div className="grid md:grid-cols-2 gap-6">
                  {practice.benefits.map((benefit, benefitIndex) => (
                    <div 
                      key={benefitIndex} 
                      className={`flex items-start space-x-3 group transform transition-all duration-500 ${
                        visibleSections.has(practice.id) ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
                      }`}
                      style={{ transitionDelay: `${benefitIndex * 100 + 300}ms` }}
                    >
                      <div className="w-8 h-8 bg-gradient-to-r from-teal-500 to-emerald-500 rounded-full flex items-center justify-center mt-1 group-hover:scale-110 transition-transform duration-300">
                        <CheckCircle className="w-4 h-4 text-white" />
                      </div>
                      <div>
                        <p className="font-semibold text-white mb-1">{benefit.title}</p>
                        <p className="text-sm text-slate-400">{benefit.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Impact Metrics */}
                <div className={`bg-gradient-to-br from-slate-800/80 to-slate-700/60 backdrop-blur-xl rounded-3xl p-8 border border-slate-600/40 relative overflow-hidden transform transition-all duration-1000 ${
                  visibleSections.has(practice.id) ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`} style={{ transitionDelay: '600ms' }}>
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-emerald-500/10"></div>
                  <div className="relative z-10">
                    <h4 className="text-lg font-semibold text-teal-400 mb-6 flex items-center space-x-2">
                      <practice.icon className="w-5 h-5" />
                      <span>IMPACT METRICS</span>
                    </h4>
                    <div className="text-5xl font-bold mb-3">
                      <AnimatedCounter
                        end={practice.metric.value}
                        suffix={practice.metric.suffix}
                        className="bg-gradient-to-r from-teal-400 to-emerald-400 bg-clip-text text-transparent"
                      />
                    </div>
                    <p className="text-slate-300 text-lg mb-6">{practice.metric.label}</p>
                    
                    <p className="text-slate-400 leading-relaxed">
                      By implementing strategic {practice.label.toLowerCase()}, we've created significant positive impact on marine ecosystems, allowing species to communicate naturally and reducing stress-related behavioral changes.
                    </p>
                  </div>
                </div>

                <div className={`flex flex-col sm:flex-row gap-4 transform transition-all duration-1000 ${
                  visibleSections.has(practice.id) ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                }`} style={{ transitionDelay: '800ms' }}>
                  <button 
                    onClick={() => window.open('https://www.marineconservation.org/sound-pollution-solutions', '_blank')}
                    className="group bg-gradient-to-r from-teal-500 to-emerald-500 text-white px-8 py-4 rounded-full font-semibold hover:from-teal-600 hover:to-emerald-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-teal-500/25 relative overflow-hidden flex items-center justify-center space-x-2"
                  >
                    <span className="relative z-10">Learn More</span>
                    <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform duration-300" />
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </button>
                </div>
              </div>

              {/* Image Section */}
              <div className={`relative ${index % 2 === 1 ? 'lg:col-start-1' : ''} transform transition-all duration-1000 ${
                visibleSections.has(practice.id) ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
              }`} style={{ transitionDelay: '400ms' }}>
                <div className="relative rounded-3xl overflow-hidden shadow-2xl group">
                  <img
                    src={practice.image}
                    alt={`${practice.title} protecting marine life`}
                    className="w-full h-[500px] object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-transparent"></div>
                  
                  {/* Floating info card */}
                  <div className="absolute bottom-6 left-6 right-6 bg-slate-900/95 backdrop-blur-xl rounded-2xl p-6 border border-teal-400/40 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <div className="flex items-center space-x-3 mb-2">
                      <div className="w-3 h-3 bg-emerald-400 rounded-full animate-pulse"></div>
                      <p className="text-teal-400 font-semibold text-sm">Metric highlight</p>
                    </div>
                    <p className="text-white text-lg font-semibold">
                      {practice.highlight}
                    </p>
                    <p className="text-slate-400 text-sm mt-1">Updated in real-time via our monitoring network</p>
                  </div>
                </div>

                {/* Floating decorative elements */}
                <div className="absolute -top-6 -right-6 w-16 h-16 bg-gradient-to-br from-teal-500/30 to-emerald-500/30 rounded-full flex items-center justify-center animate-bounce backdrop-blur-sm border border-teal-400/40">
                  <Fish className="w-8 h-8 text-teal-400" />
                </div>
                
                <div className="absolute -bottom-4 -left-4 w-12 h-12 bg-gradient-to-br from-emerald-500/30 to-teal-500/30 rounded-full flex items-center justify-center animate-pulse backdrop-blur-sm border border-emerald-400/40">
                  <Waves className="w-6 h-6 text-emerald-400" />
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};