import React from 'react';
import { Waves, Volume2, Fish, MapPin, TrendingUp, Globe } from 'lucide-react';
import { AnimatedCounter } from './AnimatedCounter';

export const EnvironmentalImpact: React.FC = () => {
  const metrics = [
    {
      icon: Volume2,
      value: 32500,
      suffix: ' dB',
      label: 'Sound pollution reduced annually',
      description: 'Noise levels mitigated through funded bubble curtain projects around construction and shipping zones.',
      trend: '+12%',
      color: 'from-cyan-500 to-cyan-600'
    },
    {
      icon: Fish,
      value: 1500,
      suffix: '  Animals',
      label: 'Marine species protected',
      description: 'Species like dolphins, whales, and reef fish shielded from noise damage in protected zones supported by our community',
      trend: '+18%',
      color: 'from-teal-500 to-teal-600'
    },  
    {
      icon: Waves,
      value: 3600,
      suffix: ' sq km',
      label: 'Ocean area under protection',
      description: 'Marine zones equipped with acoustic dampening technologies to minimize disruption in high-traffic areas.',
      trend: '+25%',
      color: 'from-blue-500 to-blue-600'
    },
    {
      icon: MapPin,
      value: 312,
      suffix: ' quiet zones',
      label: 'Low-noise marine areas established',
      description: 'Regions designated as safe havens for marine animals, monitored via sensors and partner organizations.',
      trend: '+7%',
      color: 'from-cyan-400 to-teal-500'
    },
    {
      icon: Globe,
      value: 10000,
      suffix: ' eggs',
      label: 'Virtual companions adopted',
      description: 'Every egg funds initiatives like bubble curtain installations, marine zone protections, and educational campaigns.',
      trend: '+45%',
      color: 'from-emerald-500 to-teal-500'
    }
  ];

  return (
    <section id="environmental-impact" className="py-24 bg-gradient-to-b from-slate-900 to-slate-800 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-teal-500 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-20">
          <div className="inline-flex items-center space-x-2 bg-cyan-500/10 backdrop-blur-sm border border-cyan-400/30 rounded-full px-6 py-2 mb-6">
            <TrendingUp className="w-4 h-4 text-cyan-400" />
            <span className="text-cyan-400 text-sm font-medium">Environmental Impact</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 font-love-ya">
            Our Global Impact
          </h2>
          <p className="text-xl text-slate-300 max-w-3xl mx-auto">
            Measurable results in protecting marine ecosystems through innovative technology, conservation practices, and community engagement via virtual experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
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
                  
                  <div className="text-4xl font-bold mb-3">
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
      </div>
    </section>
  );
};