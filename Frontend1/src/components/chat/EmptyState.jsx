import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function EmptyState() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-6 text-center select-none my-auto min-h-[60vh]">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex flex-col items-center"
      >
        {/* Large Glowing Logo Mark */}
        <div className="relative mb-8 group">
          <div className="absolute -inset-4 bg-gradient-to-tr from-purple-600 via-indigo-500 to-blue-500 rounded-3xl blur-2xl opacity-40 group-hover:opacity-70 transition-opacity duration-500 animate-pulse" />
          <div className="relative w-20 h-20 sm:w-24 sm:h-24 rounded-3xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-blue-500 p-0.5 flex items-center justify-center shadow-2xl border border-white/20">
            <div className="w-full h-full bg-[#09090B]/80 backdrop-blur-xl rounded-[22px] flex items-center justify-center">
              <Sparkles className="w-10 h-10 sm:w-12 sm:h-12 text-purple-400" />
            </div>
          </div>
        </div>

        {/* Clean Heading */}
        <h1 className="text-3xl sm:text-5xl font-bold tracking-tight text-zinc-100 max-w-xl leading-tight">
          How can I help you today?
        </h1>
      </motion.div>
    </div>
  );
}
