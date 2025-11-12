'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  DollarSign, 
  Shield, 
  Recycle, 
  Waves, 
  Fish,
  Calculator,
  TrendingUp,
  Target,
  Sparkles,
  Heart,
  ArrowLeft
} from 'lucide-react';

interface ImpactCalculation {
  bubbleCurtains: number;
  plasticRemoved: number;
  oilSpillResponse: number;
  marineAnimalsHelped: number;
  monitoringDays: number;
  researchHours: number;
  unit: string;
}

interface Props {
  onBack: () => void;
  onDonateAmountSelect: (amount: number) => void;
}

export function DonationCalculator({ onBack, onDonateAmountSelect }: Props) {
  const [donationAmount, setDonationAmount] = useState(100);
  const [impact, setImpact] = useState<ImpactCalculation>({
    bubbleCurtains: 0,
    plasticRemoved: 0,
    oilSpillResponse: 0,
    marineAnimalsHelped: 0,
    monitoringDays: 0,
    researchHours: 0,
    unit: 'standard'
  });

  const presetAmounts = [5, 15, 25, 50, 100, 250, 500, 1000];

  useEffect(() => {
    let bubbleCurtains, plasticRemoved, oilSpillResponse, marineAnimalsHelped, monitoringDays, researchHours;
    
    if (donationAmount < 25) {
      bubbleCurtains = Math.max(1, Math.floor(donationAmount * 0.8));
      plasticRemoved = Math.max(1, Math.floor(donationAmount * 1.2));
      oilSpillResponse = Math.max(1, Math.floor(donationAmount * 0.4));
      marineAnimalsHelped = Math.max(1, Math.floor(donationAmount * 0.6));
      monitoringDays = Math.max(1, Math.floor(donationAmount * 0.2));
      researchHours = Math.max(1, Math.floor(donationAmount * 0.3));
    } else {
      const bubbleCurtainPortion = donationAmount * 0.35;
      const plasticCleanupPortion = donationAmount * 0.25;
      const oilSpillPortion = donationAmount * 0.20;
      const animalCarePortion = donationAmount * 0.10;
      const monitoringPortion = donationAmount * 0.06;
      const researchPortion = donationAmount * 0.04;

      bubbleCurtains = Math.max(1, Math.floor(bubbleCurtainPortion / 15));
      plasticRemoved = Math.max(1, Math.floor(plasticCleanupPortion / 8));
      oilSpillResponse = Math.max(1, Math.floor(oilSpillPortion / 25));
      marineAnimalsHelped = Math.max(1, Math.floor(animalCarePortion / 5));
      monitoringDays = Math.max(1, Math.floor(monitoringPortion / 50));
      researchHours = Math.max(1, Math.floor(researchPortion / 30));
    }

    setImpact({
      bubbleCurtains,
      plasticRemoved,
      oilSpillResponse,
      marineAnimalsHelped,
      monitoringDays,
      researchHours,
      unit: donationAmount < 25 ? 'small' : 'standard'
    });
  }, [donationAmount]);

  const impactItems = [
    {
      icon: Shield,
      label: 'Bubble Curtain Protection',
      value: impact.bubbleCurtains,
      unit: impact.unit === 'small' ? 'inches' : 'feet',
      description: impact.unit === 'small' 
        ? 'Underwater noise barrier installation progress' 
        : 'Underwater noise barriers protecting marine mammals',
      color: 'text-blue-400',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-400/30',
    },
    {
      icon: Recycle,
      label: 'Plastic Cleanup',
      value: impact.plasticRemoved,
      unit: impact.unit === 'small' ? 'ounces' : 'pounds',
      description: impact.unit === 'small'
        ? 'Ocean plastic debris removal contribution'
        : 'Ocean plastic debris removed from marine environments',
      color: 'text-green-400',
      bgColor: 'bg-green-500/10',
      borderColor: 'border-green-400/30',
    },
    {
      icon: Waves,
      label: 'Oil Spill Response',
      value: impact.oilSpillResponse,
      unit: impact.unit === 'small' ? 'hours' : 'days',
      description: impact.unit === 'small'
        ? 'Emergency response capability funding'
        : 'Emergency response capability for oil spill incidents',
      color: 'text-orange-400',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-400/30',
    },
    {
      icon: Fish,
      label: 'Marine Animals Helped',
      value: impact.marineAnimalsHelped,
      unit: 'animals',
      description: 'Direct care and protection for marine wildlife',
      color: 'text-purple-400',
      bgColor: 'bg-purple-500/10',
      borderColor: 'border-purple-400/30',
    },
    {
      icon: Target,
      label: 'Monitoring & Surveillance',
      value: impact.monitoringDays,
      unit: impact.unit === 'small' ? 'hours' : 'days',
      description: impact.unit === 'small'
        ? 'Ocean health monitoring contribution'
        : 'Ocean health monitoring and data collection',
      color: 'text-cyan-400',
      bgColor: 'bg-cyan-500/10',
      borderColor: 'border-cyan-400/30',
    },
    {
      icon: TrendingUp,
      label: 'Research & Development',
      value: impact.researchHours,
      unit: 'hours',
      description: 'Scientific research for conservation innovation',
      color: 'text-teal-400',
      bgColor: 'bg-teal-500/10',
      borderColor: 'border-teal-400/30',
    },
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = parseInt(e.target.value) || 0;
    setDonationAmount(value);
  };

  return (
    <div className="backdrop-blur-lg bg-white/10 border border-white/20 shadow-2xl rounded-3xl max-w-4xl w-full px-8 py-6 text-white animate-slideIn">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <motion.button
          onClick={onBack}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="flex items-center gap-2 text-cyan-300 hover:text-cyan-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Donation
        </motion.button>
      </div>

      <div className="text-center mb-8">
        <div className="inline-block">
          <Calculator className="h-12 w-12 text-teal-400 mx-auto mb-4" />
        </div>
        <h2 className="text-3xl font-bold bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent mb-2">
          Donation Impact Calculator
        </h2>
        <p className="text-white/80">See exactly how your donation translates into real conservation action</p>
        {impact.unit === 'small' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2"
          >
            <div className="inline-block bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border border-emerald-400/30 px-3 py-1 rounded-full text-sm">
              ✨ Every dollar makes a difference!
            </div>
          </motion.div>
        )}
      </div>

      {/* Amount Selection */}
      <div className="mb-8">
        <div className="flex flex-wrap justify-center gap-3 mb-6">
          {presetAmounts.map((amount, index) => (
            <motion.button
              key={amount}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setDonationAmount(amount)}
              className={`px-4 py-2 rounded-xl font-semibold transition-all duration-300 ${
                donationAmount === amount 
                  ? 'bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg' 
                  : 'bg-white/10 text-teal-300 hover:bg-white/20 border border-teal-400/30'
              }`}
            >
              <DollarSign className="h-4 w-4 inline mr-1" />
              {amount}
            </motion.button>
          ))}
        </div>

        <div className="relative max-w-xs mx-auto">
          <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-white/70" />
          <input
            type="number"
            value={donationAmount}
            onChange={handleInputChange}
            className="w-full pl-10 pr-4 py-4 text-center text-xl font-bold bg-white/10 border border-white/20 rounded-2xl text-white placeholder-white/50 outline-none focus:ring-4 focus:ring-cyan-400/30 transition-all duration-300"
            placeholder="Enter amount"
          />
        </div>
      </div>

      {/* Impact Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        {impactItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className={`p-6 rounded-2xl transition-all duration-300 ${item.bgColor} border ${item.borderColor} backdrop-blur-sm h-full group`}
            >
              <div className="flex items-start space-x-4">
                <motion.div 
                  className={`p-3 rounded-full ${item.bgColor} border ${item.borderColor}`}
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                >
                  <Icon className={`h-6 w-6 ${item.color}`} />
                </motion.div>
                <div className="flex-1">
                  <motion.div
                    key={item.value}
                    initial={{ scale: 1.2, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                    className={`text-2xl font-bold ${item.color} mb-1 group-hover:scale-110 transition-transform`}
                  >
                    {item.value.toLocaleString()}
                  </motion.div>
                  <div className="text-sm text-white/60 mb-1 font-medium">{item.unit}</div>
                  <h3 className="text-sm font-semibold text-white mb-2 group-hover:text-cyan-100 transition-colors">
                    {item.label}
                  </h3>
                  <p className="text-xs text-white/70 leading-relaxed group-hover:text-white/80 transition-colors">
                    {item.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Impact Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 0.6 }}
        className="p-6 bg-gradient-to-r from-teal-500/10 via-cyan-500/10 to-blue-500/10 rounded-2xl border border-teal-400/20 relative overflow-hidden mb-6"
      >
        <div className="absolute inset-0 overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-teal-400/10 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                y: [0, -20, 0],
                opacity: [0.1, 0.3, 0.1],
              }}
              transition={{
                duration: 4 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="relative z-10">
          <h3 className="text-xl font-bold bg-gradient-to-r from-cyan-300 to-teal-300 bg-clip-text text-transparent mb-4 text-center">
            Your ${donationAmount} Impact Summary
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <motion.div whileHover={{ scale: 1.05 }}>
              <div className="text-2xl font-bold text-blue-400">
                {impact.bubbleCurtains}{impact.unit === 'small' ? 'in' : 'ft'}
              </div>
              <div className="text-xs text-white/60">Noise Protection</div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <div className="text-2xl font-bold text-green-400">
                {impact.plasticRemoved}{impact.unit === 'small' ? 'oz' : 'lbs'}
              </div>
              <div className="text-xs text-white/60">Plastic Removed</div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <div className="text-2xl font-bold text-orange-400">{impact.oilSpillResponse}</div>
              <div className="text-xs text-white/60">
                Response {impact.unit === 'small' ? 'Hours' : 'Days'}
              </div>
            </motion.div>
            <motion.div whileHover={{ scale: 1.05 }}>
              <div className="text-2xl font-bold text-purple-400">{impact.marineAnimalsHelped}</div>
              <div className="text-xs text-white/60">Animals Helped</div>
            </motion.div>
          </div>
        </div>
      </motion.div>

      {/* Donate Button */}
      <div className="text-center">
        <motion.button
          whileHover={{ scale: 1.05, y: -2 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => {onBack(); onDonateAmountSelect(donationAmount);}}
          className="bg-gradient-to-r from-teal-500 to-cyan-500 hover:from-teal-600 hover:to-cyan-600 text-white border-0 px-8 py-4 text-lg font-semibold shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl cursor-pointer"
        >
          <motion.div
            className="flex items-center"
            whileHover={{ x: 2 }}
            transition={{ duration: 0.2 }}
          >
            <Heart className="h-5 w-5 mr-2" />
            Donate ${donationAmount} Now
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Sparkles className="h-4 w-4 ml-2" />
            </motion.div>
          </motion.div>
        </motion.button>
        <p className="text-xs text-white/60 mt-3">
          🌊 100% of your donation goes directly to conservation efforts
        </p>
      </div>
    </div>
  );
}