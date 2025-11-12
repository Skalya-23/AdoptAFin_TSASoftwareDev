
'use client';
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Upload, Send, CheckCircle, AlertCircle, Volume2 } from 'lucide-react';
import { NavbarWrapper } from '@/components/navbar-wrapper';
// import SectionHeader from '@/components/pages/reportComponents/SectionHeader';
import LocationStep from '@/components/pages/reportComponents/LocationStep';
import AudioStep from '@/components/pages/reportComponents/AudioStep';
import ContextStep from '@/components/pages/reportComponents/ContextStep';
import SubmitStep from '@/components/pages/reportComponents/SubmitStep';

export default function ReportNoise() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    location: { lat: null, lng: null, address: '' },
    timestamp: new Date(),
    audioFile: null,
    environment: '',
    noiseSource: '',
    duration: '',
    intensity: 5,
    comments: '',
    consent: false,
  });

  const steps = [
    { number: 1, title: 'Location & Time', icon: MapPin },
    { number: 2, title: 'Audio Upload', icon: Upload },
    { number: 3, title: 'Context Details', icon: Volume2 },
    { number: 4, title: 'Submit Report', icon: Send },
  ];

  const nextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = () => {
    setIsSubmitted(true);
    // Here you would typically send the data to your backend
    console.log('Submitting report:', formData);
  };

  if (isSubmitted) {
    return (
      <div className="min-h-screen pt-16 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="max-w-md mx-auto text-center px-4"
        >
          <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
              className="w-20 h-20 bg-teal-500 rounded-full flex items-center justify-center mx-auto mb-6"
            >
              <CheckCircle size={40} className="text-white" />
            </motion.div>
            
            <h2 className="text-2xl font-display font-bold text-white mb-4">
              Report Submitted Successfully!
            </h2>
            
            <p className="text-ocean-300 mb-6">
              Thank you for contributing to ocean noise monitoring. Your data helps protect marine ecosystems.
            </p>
            
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                setIsSubmitted(false);
                setCurrentStep(1);
                setFormData({
                  location: { lat: null, lng: null, address: '' },
                  timestamp: new Date(),
                  audioFile: null,
                  environment: '',
                  noiseSource: '',
                  duration: '',
                  intensity: 5,
                  comments: '',
                  consent: false,
                });
              }}
              className="bg-gradient-to-r from-teal-500 to-teal-600 hover:from-teal-600 hover:to-teal-700 px-6 py-3 rounded-full text-white font-semibold transition-all duration-200"
            >
              Submit Another Report
            </motion.button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-b from-ocean-950 to-ocean-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <div className="inline-flex items-center gap-3 bg-teal-500/10 px-6 py-3 rounded-full border border-teal-500/20 mb-8">
              <Volume2 size={24} className="text-teal-400" />
              <span className="text-teal-300 font-medium">Citizen Science</span>
            </div>
            
            <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">
              Report Noise
            </h1>
            
            <p className="text-xl text-ocean-300 leading-relaxed">
              Be the ocean&apos;s ear by submitting acoustic observations from your area. 
              Your contributions help scientists understand and mitigate underwater noise pollution.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Progress Steps */}
      <section className="py-8 bg-ocean-900/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center">
                <div className="flex flex-col items-center">
                  <motion.div
                    className={`w-12 h-12 rounded-full flex items-center justify-center border-2 transition-all duration-300 ${
                      currentStep >= step.number
                        ? 'bg-teal-500 border-teal-500 text-white'
                        : 'border-ocean-600 text-ocean-400'
                    }`}
                    whileHover={{ scale: 1.05 }}
                  >
                    <step.icon size={20} />
                  </motion.div>
                  <span className={`mt-2 text-sm font-medium ${
                    currentStep >= step.number ? 'text-white' : 'text-ocean-400'
                  }`}>
                    {step.title}
                  </span>
                </div>
                
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-4 ${
                    currentStep > step.number ? 'bg-teal-500' : 'bg-ocean-700'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Form Steps */}
      <section className="py-12">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
              className="bg-white/5 backdrop-blur-sm rounded-2xl p-8 border border-white/10"
            >
              {currentStep === 1 && (
                <LocationStep
                  formData={formData}
                  setFormData={setFormData}
                  onNext={nextStep}
                />
              )}
              
              {currentStep === 2 && (
                <AudioStep
                  formData={formData}
                  setFormData={setFormData}
                  onNext={nextStep}
                  onPrev={prevStep}
                />
              )}
              
              {currentStep === 3 && (
                <ContextStep
                  formData={formData}
                  setFormData={setFormData}
                  onNext={nextStep}
                  onPrev={prevStep}
                />
              )}
              
              {currentStep === 4 && (
                <SubmitStep
                  formData={formData}
                  setFormData={setFormData}
                  onSubmit={handleSubmit}
                  onPrev={prevStep}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Information Banner */}
      <section className="py-12 bg-gradient-to-t from-ocean-900 to-transparent">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-teal-500/10 rounded-2xl p-6 border border-teal-500/20"
          >
            <div className="flex items-start gap-4">
              <AlertCircle size={24} className="text-teal-400 flex-shrink-0 mt-1" />
              <div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  Why Your Report Matters
                </h3>
                <p className="text-ocean-200 leading-relaxed">
                  Precise timestamp and location data help contextualize noise levels relative to 
                  environmental conditions and species presence. Your contributions join a global 
                  dataset used by researchers and policymakers to protect marine ecosystems.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}