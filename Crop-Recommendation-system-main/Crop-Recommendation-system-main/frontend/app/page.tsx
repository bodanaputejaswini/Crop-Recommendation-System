'use client';

import { motion } from 'framer-motion';
import { Sprout, ArrowRight, Leaf, Brain, MessageCircle } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="neu-page min-h-screen flex flex-col items-center justify-center p-4 sm:p-8">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{ 
            rotate: 360,
            scale: [1, 1.1, 1]
          }}
          transition={{ 
            rotate: { duration: 60, repeat: Infinity, ease: "linear" },
            scale: { duration: 8, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute -top-40 -right-40 w-80 h-80 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #81c784 0%, transparent 70%)'
          }}
        />
        <motion.div
          animate={{ 
            rotate: -360,
            scale: [1, 1.2, 1]
          }}
          transition={{ 
            rotate: { duration: 80, repeat: Infinity, ease: "linear" },
            scale: { duration: 10, repeat: Infinity, ease: "easeInOut" }
          }}
          className="absolute -bottom-60 -left-60 w-96 h-96 rounded-full opacity-20"
          style={{
            background: 'radial-gradient(circle, #a5d6a7 0%, transparent 70%)'
          }}
        />
      </div>

      {/* Main Content */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="neu-card max-w-2xl w-full text-center relative z-10"
      >
        {/* Logo Icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
          className="neu-raised w-24 h-24 mx-auto mb-8 flex items-center justify-center"
        >
          <Sprout className="w-12 h-12 text-green-600" />
        </motion.div>

        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="text-4xl sm:text-5xl font-bold text-green-800 mb-4"
        >
          Smart Farming
        </motion.h1>
        
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          className="text-2xl sm:text-3xl font-semibold text-green-700 mb-6"
        >
          AI Crop Recommendation
        </motion.h2>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="text-green-600 text-lg mb-8 max-w-lg mx-auto leading-relaxed"
        >
          Get personalized crop recommendations based on your soil conditions and weather data. 
          Our AI-powered system helps you make data-driven farming decisions.
        </motion.p>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.6 }}
          className="grid grid-cols-3 gap-4 mb-10"
        >
          <div className="flex flex-col items-center">
            <div className="neu-raised w-14 h-14 flex items-center justify-center mb-2">
              <Brain className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm text-green-700 font-medium">AI Powered</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="neu-raised w-14 h-14 flex items-center justify-center mb-2">
              <Leaf className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm text-green-700 font-medium">Smart Analysis</span>
          </div>
          <div className="flex flex-col items-center">
            <div className="neu-raised w-14 h-14 flex items-center justify-center mb-2">
              <MessageCircle className="w-6 h-6 text-green-600" />
            </div>
            <span className="text-sm text-green-700 font-medium">AI Assistant</span>
          </div>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.6 }}
        >
          <Link href="/input">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="neu-button text-lg px-10 py-4 inline-flex items-center gap-3"
            >
              Start Prediction
              <ArrowRight className="w-5 h-5" />
            </motion.button>
          </Link>
        </motion.div>

        {/* Footer */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.6 }}
          className="mt-8 text-sm text-green-500"
        >
          Helping farmers make better decisions with AI
        </motion.p>
      </motion.div>
    </div>
  );
}
