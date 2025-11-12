import React from 'react';
import { motion } from 'framer-motion';
import { DivideIcon as LucideIcon } from 'lucide-react';

interface SectionHeaderProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
}

export default function SectionHeader({ title, subtitle, icon: Icon }: SectionHeaderProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <div className="inline-flex items-center gap-3 bg-white/5 px-6 py-3 rounded-full border border-white/10 mb-6">
        <Icon size={24} className="text-teal-400" />
        <span className="text-teal-300 font-medium">{title}</span>
      </div>
      <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-4">
        {title}
      </h2>
      <p className="text-xl text-ocean-300 max-w-3xl mx-auto">
        {subtitle}
      </p>
    </motion.div>
  );
}