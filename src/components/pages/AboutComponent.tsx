import React from 'react';
import { AboutHero } from './about/AboutHero';
import { EnvironmentalImpact } from './about/EnvironmentalImpact';
import { SoundPollutionCounter } from './about/SoundPollutionCounter';
import VirtualEggExperience from './about/VirtualEggExperience';
import { FloatingParticles } from './about/FloatingParticles';

export function AboutUsMain() {
  return (
    <div className="min-h-screen bg-slate-900 text-white overflow-x-hidden relative">
      <FloatingParticles />
      <AboutHero />
      <EnvironmentalImpact />
      <SoundPollutionCounter />
      <VirtualEggExperience />
    </div>
  );
}

export default AboutUsMain;