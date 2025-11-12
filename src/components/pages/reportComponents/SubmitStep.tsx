import React from 'react';
import { motion } from 'framer-motion';
import { Send, ArrowLeft, Shield, MapPin, Volume2, Clock, FileAudio } from 'lucide-react';

interface SubmitStepProps {
  formData: any;
  setFormData: (data: any) => void;
  onPrev: () => void;
}

export default function SubmitStep({ formData, setFormData, onPrev }: SubmitStepProps) {
  const isValid = formData.consent;

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl font-display font-bold text-white mb-2">
          Review & Submit
        </h2>
        <p className="text-ocean-300">
          Review your noise report and provide consent for data usage. Your contribution 
          helps protect marine ecosystems worldwide.
        </p>
      </div>

      {/* Report Summary */}
      <div className="bg-white/5 rounded-xl p-6 border border-white/10 mb-6">
        <h3 className="text-lg font-semibold text-white mb-4">Report Summary</h3>
        
        <div className="space-y-4">
          {/* Location */}
          <div className="flex items-start gap-3">
            <MapPin size={20} className="text-teal-400 mt-0.5" />
            <div>
              <div className="text-white font-medium">Location</div>
              <div className="text-ocean-300 text-sm">
                {formData.location.address || `${formData.location.lat?.toFixed(6)}, ${formData.location.lng?.toFixed(6)}`}
              </div>
            </div>
          </div>

          {/* Time */}
          <div className="flex items-start gap-3">
            <Clock size={20} className="text-teal-400 mt-0.5" />
            <div>
              <div className="text-white font-medium">Recording Time</div>
              <div className="text-ocean-300 text-sm">
                {formData.timestamp.toLocaleString()}
              </div>
            </div>
          </div>

          {/* Audio */}
          <div className="flex items-start gap-3">
            <FileAudio size={20} className="text-teal-400 mt-0.5" />
            <div>
              <div className="text-white font-medium">Audio File</div>
              <div className="text-ocean-300 text-sm">
                {formData.audioFile?.name || 'Recorded audio'} - Ready for upload
              </div>
            </div>
          </div>

          {/* Context */}
          <div className="flex items-start gap-3">
            <Volume2 size={20} className="text-teal-400 mt-0.5" />
            <div>
              <div className="text-white font-medium">Context</div>
              <div className="text-ocean-300 text-sm space-y-1">
                <div>Environment: {formData.environment}</div>
                <div>Source: {formData.noiseSource}</div>
                <div>Duration: {formData.duration}</div>
                <div>Intensity: {formData.intensity}/10</div>
                {formData.comments && <div>Notes: {formData.comments}</div>}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Privacy & Consent */}
      <div className="bg-teal-500/10 rounded-xl p-6 border border-teal-500/20 mb-6">
        <div className="flex items-start gap-3 mb-4">
          <Shield size={20} className="text-teal-400 mt-0.5" />
          <h3 className="text-lg font-semibold text-white">Privacy & Data Usage</h3>
        </div>
        
        <div className="text-ocean-200 text-sm space-y-2 mb-4">
          <p>
            Your location data will be aggregated at the regional level for research purposes. 
            Personal information is kept confidential and never shared publicly.
          </p>
          <p>
            Audio recordings are used solely for acoustic analysis and marine conservation research. 
            Data may be shared with partner research institutions under strict privacy agreements.
          </p>
          <p>
            You can request data deletion at any time by contacting our support team.
          </p>
        </div>

        <motion.label
          whileHover={{ scale: 1.01 }}
          className="flex items-start gap-3 cursor-pointer"
        >
          <input
            type="checkbox"
            checked={formData.consent}
            onChange={(e) => setFormData({ ...formData, consent: e.target.checked })}
            className="w-4 h-4 mt-1 text-teal-500 bg-transparent border-teal-400 rounded focus:ring-teal-400"
          />
          <span className="text-white">
            I consent to the collection and use of this data for marine conservation research 
            and understand the privacy practices outlined above.
          </span>
        </motion.label>
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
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
          disabled={!isValid}
          whileHover={isValid ? { scale: 1.05 } : {}}
          whileTap={isValid ? { scale: 0.95 } : {}}
          className="flex items-center gap-2 bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 disabled:from-ocean-700 disabled:to-ocean-800 px-8 py-3 rounded-full text-white font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden"
        >
          <Send size={20} />
          <span>Submit Report</span>
          {isValid && (
            <motion.div
              className="absolute inset-0 bg-white/20"
              initial={{ x: '-100%' }}
              whileHover={{ x: '100%' }}
              transition={{ duration: 0.6 }}
            />
          )}
        </motion.button>
      </div>
    </div>
  );
}