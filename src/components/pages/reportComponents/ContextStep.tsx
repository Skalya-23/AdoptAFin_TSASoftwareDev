import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, Volume2, Clock, MessageCircle } from 'lucide-react';

interface ContextStepProps {
  formData: any;
  setFormData: (data: any) => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function ContextStep({ formData, setFormData, onNext, onPrev }: ContextStepProps) {
  const environments = [
    { value: 'coastal', label: 'Coastal', description: 'Nearshore waters where many fish spawn' },
    { value: 'harbor', label: 'Harbor', description: 'High vessel traffic areas' },
    { value: 'open-ocean', label: 'Open Ocean', description: 'Deep water areas away from shore' },
    { value: 'estuary', label: 'Estuary', description: 'Where rivers meet the sea' },
    { value: 'reef', label: 'Coral Reef', description: 'Biodiverse underwater ecosystems' },
  ];

  const noiseSources = [
    'Commercial Shipping',
    'Recreational Boats',
    'Construction/Pile Driving',
    'Military Sonar',
    'Seismic Surveys',
    'Wind Farm',
    'Unknown/Multiple Sources',
    'Other'
  ];

  const durations = [
    { value: 'intermittent', label: 'Intermittent (< 1 minute)' },
    { value: 'short', label: 'Short Duration (1-10 minutes)' },
    { value: 'medium', label: 'Medium Duration (10-60 minutes)' },
    { value: 'long', label: 'Long Duration (> 1 hour)' },
    { value: 'continuous', label: 'Continuous/Ongoing' },
  ];

  const isValid = formData.environment && formData.noiseSource && formData.duration;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-display font-bold text-white mb-2">
          Context Details
        </h2>
        <p className="text-ocean-300">
          Provide context about the environment and noise characteristics to help researchers 
          better understand and categorize your observation.
        </p>
      </div>

      <div className="space-y-6">
        {/* Environment Type */}
        <div>
          <label className="block text-sm font-medium text-ocean-300 mb-3">
            Environment Type
          </label>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {environments.map((env) => (
              <motion.button
                key={env.value}
                type="button"
                onClick={() => setFormData({ ...formData, environment: env.value })}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`p-4 rounded-lg border text-left transition-all duration-200 ${
                  formData.environment === env.value
                    ? 'bg-teal-500/20 border-teal-500/50 text-white'
                    : 'bg-white/5 border-white/20 text-ocean-300 hover:bg-white/10 hover:border-white/30'
                }`}
              >
                <div className="font-medium">{env.label}</div>
                <div className="text-sm opacity-80">{env.description}</div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Noise Source */}
        <div>
          <label className="block text-sm font-medium text-ocean-300 mb-3">
            Primary Noise Source
          </label>
          <select
            value={formData.noiseSource}
            onChange={(e) => setFormData({ ...formData, noiseSource: e.target.value })}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors"
          >
            <option value="">Select noise source...</option>
            {noiseSources.map((source) => (
              <option key={source} value={source} className="bg-ocean-900">
                {source}
              </option>
            ))}
          </select>
        </div>

        {/* Duration */}
        <div>
          <label className="block text-sm font-medium text-ocean-300 mb-3">
            Noise Duration
          </label>
          <div className="space-y-2">
            {durations.map((duration) => (
              <motion.label
                key={duration.value}
                whileHover={{ scale: 1.01 }}
                className="flex items-center gap-3 p-3 rounded-lg border border-white/20 hover:bg-white/5 cursor-pointer transition-all duration-200"
              >
                <input
                  type="radio"
                  name="duration"
                  value={duration.value}
                  checked={formData.duration === duration.value}
                  onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                  className="w-4 h-4 text-teal-500 bg-transparent border-white/30 focus:ring-teal-400"
                />
                <span className="text-white">{duration.label}</span>
              </motion.label>
            ))}
          </div>
        </div>

        {/* Intensity Scale */}
        <div>
          <label className="block text-sm font-medium text-ocean-300 mb-3">
            Perceived Intensity (1-10 scale)
          </label>
          <div className="flex items-center gap-4">
            <span className="text-sm text-ocean-400">Quiet</span>
            <div className="flex-1">
              <input
                type="range"
                min="1"
                max="10"
                value={formData.intensity}
                onChange={(e) => setFormData({ ...formData, intensity: parseInt(e.target.value) })}
                className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer slider"
              />
              <div className="flex justify-between text-xs text-ocean-400 mt-1">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                  <span key={num}>{num}</span>
                ))}
              </div>
            </div>
            <span className="text-sm text-ocean-400">Very Loud</span>
            <div className="ml-4 px-3 py-1 bg-teal-500/20 rounded-full text-teal-300 font-medium">
              {formData.intensity}
            </div>
          </div>
        </div>

        {/* Additional Comments */}
        <div>
          <label className="text-sm font-medium text-ocean-300 mb-3 flex items-center gap-2">
            <MessageCircle size={16} />
            Additional Comments (Optional)
          </label>
          <textarea
            value={formData.comments}
            onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
            placeholder="Any additional observations about the noise, weather conditions, or marine life behavior..."
            rows={4}
            className="w-full px-4 py-3 bg-white/5 border border-white/20 rounded-lg text-white placeholder-ocean-400 focus:border-teal-400 focus:ring-1 focus:ring-teal-400 transition-colors resize-none"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <motion.button
          onClick={onPrev}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex items-center gap-2 bg-white/10 hover:bg-white/20 px-6 py-3 rounded-full text-white font-semibold border border-white/20 transition-all duration-200"
        >
          <ArrowLeft size={20} />
          <span>Back</span>
        </motion.button>

        <motion.button
          onClick={onNext}
          disabled={!isValid}
          whileHover={isValid ? { scale: 1.05 } : {}}
          whileTap={isValid ? { scale: 0.95 } : {}}
          className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 disabled:from-ocean-700 disabled:to-ocean-800 px-6 py-3 rounded-full text-white font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <span>Continue</span>
          <ArrowRight size={20} />
        </motion.button>
      </div>
    </div>
  );
}