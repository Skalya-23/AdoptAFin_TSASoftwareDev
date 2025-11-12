"use client";

import { Fish } from "lucide-react";
import { motion } from "framer-motion";

export default function SignUpLeft() {
  return (
    <div className="relative z-10 space-y-6 px-12">
      <motion.h2
        className="text-4xl font-bold text-white font-love-ya"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4 }}
      >
        Start your fish-tastic journey today
      </motion.h2>
      <motion.p
        className="text-gray-300 max-w-md"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        transition={{ duration: 0.4, delay: 0.1 }}
      >
        Create your account to access exclusive features that help you
        achieve the following:
      </motion.p>

      <div className="flex flex-col space-y-4 mt-8">
        {[
          "Track your carbon footprint in real time",
          "View and manage your order history",
          "Build and customize your sustainable shopping list",
        ].map((item, index) => (
          <motion.div
            key={index}
            className="flex items-center space-x-3"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4, delay: index * 0.1 + 0.2 }}
          >
            <div className="w-8 h-8 rounded-full bg-cyan-400/10 flex items-center justify-center">
              <Fish size={16} className="text-cyan-400" />
            </div>
            <span className="text-gray-300">{item}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}