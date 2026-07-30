import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function VoiceIndicator({ state }) {
  // state can be: 'idle' | 'listening' | 'thinking' | 'speaking'
  if (!state || state === 'idle') return null;

  let label = '';
  let dotColor = 'bg-purple-500';
  let badgeBorder = 'border-purple-500/30 bg-purple-500/10 text-purple-300';

  if (state === 'listening') {
    label = 'Listening...';
    dotColor = 'bg-red-500 animate-ping';
    badgeBorder = 'border-red-500/30 bg-red-500/10 text-red-300';
  } else if (state === 'thinking') {
    label = 'Thinking...';
    dotColor = 'bg-amber-400 animate-pulse';
    badgeBorder = 'border-amber-500/30 bg-amber-500/10 text-amber-300';
  } else if (state === 'speaking') {
    label = 'Speaking...';
    dotColor = 'bg-indigo-400 animate-pulse';
    badgeBorder = 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300';
  }

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 6, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 6, scale: 0.95 }}
        transition={{ duration: 0.2 }}
        className={`inline-flex items-center gap-2 px-3 py-1 rounded-full border text-xs font-medium backdrop-blur-md shadow-sm ${badgeBorder}`}
        role="status"
        aria-live="polite"
      >
        <span className={`w-2 h-2 rounded-full ${dotColor}`} />
        <span>{label}</span>
      </motion.div>
    </AnimatePresence>
  );
}
