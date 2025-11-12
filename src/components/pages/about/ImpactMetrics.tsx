import React from 'react';
import { Waves, Volume2, Fish, MapPin, TrendingUp } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

export const ImpactMetrics: React.FC = () => {
  const metrics = [
    {
      icon: Volume2,
      value: 89500,
      suffix: ' dB',
      label: 'Sound pollution reduced annually',
      description: 'Decibel reduction through our acoustic barriers and silent shipping initiatives',
      trend: '+12%',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: Fish,
      value: 12400,
      suffix: '',
      label: 'Marine species protected per year',
      description: 'Fish, whales, dolphins and marine life saved from acoustic damage',
      trend: '+18%',
      color: 'from-teal-500 to-teal-600'
    },
    {
      icon: Waves,
      value: 156000,
      suffix: ' sq km',
      label: 'Ocean area under protection',
      description: 'Square kilometers of protected marine habitat with reduced noise pollution',
      trend: '+25%',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: MapPin,
      value: 847,
      suffix: ' zones',
      label: 'Quiet zones established',
      description: 'Designated low-noise marine areas created for wildlife protection',
      trend: '+7%',
      color: 'from-cyan-400 to-teal-500'
    }
  ];

  return (
    <section id="impact-metrics" className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-cyan-500/10 backdrop-blur-sm border border-cyan-400/30 rounded-full px-6 py-2 mb-6">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-medium">Real-Time Impact</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6">
            Our Environmental Impact
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Measurable results in protecting marine ecosystems from harmful acoustic pollution through innovative technology and conservation practices
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {metrics.map((metric, index) => (
            <div
              key={index}
              className="group bg-gradient-to-br from-slate-800/60 to-slate-700/40 backdrop-blur-xl border border-slate-600/30 rounded-3xl p-8 text-center hover:transform hover:scale-105 hover:-translate-y-2 transition-all duration-500 hover:shadow-2xl hover:shadow-cyan-500/20 relative overflow-hidden"
            >
              {/* Background glow effect */}
              <div className={`absolute inset-0 bg-gradient-to-br ${metric.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-3xl`}></div>
              
              {/* Trend indicator */}
              <div className="absolute top-4 right-4 flex items-center space-x-1 bg-green-500/20 text-green-400 px-2 py-1 rounded-full text-xs font-medium">
                <TrendingUp className="w-3 h-3" />
                <span>{metric.trend}</span>
              </div>

              <div className="relative z-10">
                <div className="mb-6">
                  <div className={`inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br ${metric.color}/20 rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-300`}>
                    <metric.icon className="w-10 h-10 text-cyan-400 group-hover:text-white transition-colors duration-300" />
                  </div>
                  
                  <div className="text-5xl font-bold mb-3">
                    <AnimatedCounter
                      end={metric.value}
                      suffix={metric.suffix}
                      className="bg-gradient-to-r from-cyan-400 to-teal-400 bg-clip-text text-transparent"
                    />
                  </div>
                  
                  <p className="text-slate-300 font-semibold mb-3 text-lg">
                    {metric.label}
                  </p>
                  
                  <p className="text-sm text-slate-400 leading-relaxed">
                    {metric.description}
                  </p>
                </div>

                {/* Progress bar */}
                <div className="w-full bg-slate-700/50 rounded-full h-2 overflow-hidden">
                  <div 
                    className={`h-full bg-gradient-to-r ${metric.color} rounded-full animate-progress`}
                    style={{ 
                      animationDelay: `${index * 0.2}s`,
                      animationDuration: '2s'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <button 
            onClick={() => window.open('https://www.marineconservation.org/sound-pollution', '_blank')}
            className="bg-gradient-to-r from-cyan-500 to-teal-500 text-white px-8 py-4 rounded-full font-semibold text-lg hover:from-cyan-600 hover:to-teal-600 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-cyan-500/25"
          >
            View Detailed Analytics
          </button>
        </div>
      </div>
    </section>
  );
};