import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mic, MicOff, Volume2, Loader2 } from 'lucide-react';
import Tooltip from './common/Tooltip';

export default function VoiceButton({
  isListening = false,
  isThinking = false,
  isSpeaking = false,
  onToggleListening,
  onInterrupt,
  isSupported = true,
  error = null,
}) {
  // Global Keyboard Shortcut: Alt + M
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.altKey && (e.key === 'm' || e.key === 'M')) {
        e.preventDefault();
        handleClick();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isListening, isSpeaking, isThinking]);

  const handleClick = () => {
    if (!isSupported) {
      alert('Speech recognition is not supported in this browser. Please try Chrome, Edge, or Brave.');
      return;
    }

    if (isSpeaking) {
      // Interruption: Stop AI speech immediately and start listening
      if (onInterrupt) onInterrupt();
      if (onToggleListening) onToggleListening();
    } else {
      if (onToggleListening) onToggleListening();
    }
  };

  // Determine current primary state
  let state = 'idle';
  if (isListening) state = 'listening';
  else if (isThinking) state = 'thinking';
  else if (isSpeaking) state = 'speaking';

  const getTooltipText = () => {
    if (!isSupported) return 'Voice unavailable in this browser';
    if (state === 'listening') return 'Click to stop listening (Alt+M)';
    if (state === 'thinking') return 'AI is thinking...';
    if (state === 'speaking') return 'Click to interrupt & speak (Alt+M)';
    return 'Start voice input (Alt+M)';
  };

  return (
    <Tooltip text={getTooltipText()} position="top">
      <div className="relative inline-flex items-center justify-center">
        {/* Animated Glow Rings based on state */}
        {state === 'listening' && (
          <>
            <motion.div
              animate={{ scale: [1, 1.3, 1], opacity: [0.6, 0.2, 0.6] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-xl bg-red-500/30 blur-md pointer-events-none"
            />
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 1, ease: 'easeInOut' }}
              className="absolute -inset-1 rounded-2xl border border-red-500/50 pointer-events-none"
            />
          </>
        )}

        {state === 'speaking' && (
          <>
            <motion.div
              animate={{ scale: [1, 1.25, 1], opacity: [0.5, 0.15, 0.5] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
              className="absolute inset-0 rounded-xl bg-indigo-500/30 blur-md pointer-events-none"
            />
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
              className="absolute -inset-1 rounded-2xl border border-indigo-500/40 pointer-events-none"
            />
          </>
        )}

        {state === 'thinking' && (
          <motion.div
            animate={{ opacity: [0.3, 0.7, 0.3] }}
            transition={{ repeat: Infinity, duration: 1.2 }}
            className="absolute inset-0 rounded-xl bg-amber-500/20 blur-sm pointer-events-none"
          />
        )}

        {/* Main Button */}
        <motion.button
          type="button"
          onClick={handleClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          aria-label={getTooltipText()}
          className={`relative z-10 w-9 h-9 rounded-xl flex items-center justify-center transition-all duration-200 shadow-md ${
            !isSupported
              ? 'bg-zinc-800/50 text-zinc-600 cursor-not-allowed border border-white/5'
              : state === 'listening'
              ? 'bg-red-500 text-white shadow-red-500/40 border border-red-400'
              : state === 'speaking'
              ? 'bg-indigo-600 text-white shadow-indigo-500/40 border border-indigo-400 animate-pulse'
              : state === 'thinking'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
              : 'bg-zinc-800/80 text-zinc-300 hover:text-white hover:bg-zinc-700/80 border border-white/10'
          }`}
        >
          {!isSupported ? (
            <MicOff className="w-4 h-4" />
          ) : state === 'listening' ? (
            <motion.div
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ repeat: Infinity, duration: 0.8 }}
            >
              <Mic className="w-4 h-4 fill-current text-white" />
            </motion.div>
          ) : state === 'speaking' ? (
            <Volume2 className="w-4 h-4 text-white" />
          ) : state === 'thinking' ? (
            <Loader2 className="w-4 h-4 animate-spin text-amber-300" />
          ) : (
            <Mic className="w-4 h-4" />
          )}
        </motion.button>
      </div>
    </Tooltip>
  );
}
