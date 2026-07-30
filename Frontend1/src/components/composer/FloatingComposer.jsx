import React, { useState, useRef, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Square } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import useSpeechRecognition from '../../hooks/useSpeechRecognition';
import VoiceButton from '../VoiceButton';
import VoiceIndicator from '../VoiceIndicator';

export default function FloatingComposer() {
  const [text, setText] = useState('');
  const [baseTextBeforeListening, setBaseTextBeforeListening] = useState('');
  const textareaRef = useRef(null);
  const { sendMessage, isStreaming, isSpeaking, stopSpeech, cancelStreaming, sidebarOpen } = useChat();

  const handleFinalTranscript = useCallback((finalChunk) => {
    setText((prev) => {
      // Append final transcript chunk neatly
      const trimmed = prev.trim();
      return trimmed ? `${trimmed} ${finalChunk}` : finalChunk;
    });
  }, []);

  const handleInterimTranscript = useCallback((interimChunk) => {
    setText((prev) => {
      const base = baseTextBeforeListening.trim();
      return base ? `${base} ${interimChunk}` : interimChunk;
    });
  }, [baseTextBeforeListening]);

  const {
    isListening,
    isSupported,
    error: speechError,
    startListening,
    stopListening,
  } = useSpeechRecognition({
    onFinalTranscript: handleFinalTranscript,
    onInterimTranscript: handleInterimTranscript,
  });

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 180)}px`;
    }
  }, [text]);

  const handleToggleListening = () => {
    if (isListening) {
      stopListening();
    } else {
      setBaseTextBeforeListening(text);
      if (isSpeaking) {
        stopSpeech();
      }
      startListening();
    }
  };

  const handleInterrupt = () => {
    stopSpeech();
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || isStreaming) return;

    if (isListening) {
      stopListening();
    }
    if (isSpeaking) {
      stopSpeech();
    }

    sendMessage(text.trim());
    setText('');
    setBaseTextBeforeListening('');
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  const leftPositionClass = sidebarOpen
    ? 'left-4 md:left-[270px]'
    : 'left-4 md:left-[84px]';

  // Determine current voice status
  let voiceState = 'idle';
  if (isListening) voiceState = 'listening';
  else if (isStreaming) voiceState = 'thinking';
  else if (isSpeaking) voiceState = 'speaking';

  return (
    <div
      className={`fixed bottom-5 right-4 ${leftPositionClass} z-30 pointer-events-none flex justify-center transition-all duration-300`}
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="w-full max-w-[850px] pointer-events-auto"
      >
        <form
          onSubmit={handleSubmit}
          className="glass-composer rounded-[24px] p-3 shadow-2xl transition-all duration-300 flex flex-col justify-between"
        >
          <div className="px-3 pt-1">
            <textarea
              ref={textareaRef}
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={isListening ? "Listening... Speak now" : "Ask anything..."}
              rows={1}
              className="w-full bg-transparent text-zinc-100 placeholder-zinc-500 text-sm focus:outline-none resize-none min-h-[32px] max-h-[180px] leading-relaxed"
            />
          </div>

          <div className="flex items-center justify-between pt-2 px-1 border-t border-white/5 mt-1">
            {/* Status indicator on the left */}
            <div className="flex items-center gap-2">
              <VoiceIndicator state={voiceState} />
            </div>

            {/* Action buttons on the right */}
            <div className="flex items-center gap-2">
              <VoiceButton
                isListening={isListening}
                isThinking={isStreaming}
                isSpeaking={isSpeaking}
                onToggleListening={handleToggleListening}
                onInterrupt={handleInterrupt}
                isSupported={isSupported}
                error={speechError}
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={cancelStreaming}
                  className="w-9 h-9 rounded-xl bg-red-500/20 border border-red-500/40 text-red-400 flex items-center justify-center hover:bg-red-500/30 transition-all shadow-md"
                  title="Stop generating"
                >
                  <Square className="w-3.5 h-3.5 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!text.trim()}
                  className={`w-9 h-9 rounded-xl flex items-center justify-center text-white transition-all duration-200 ${
                    text.trim()
                      ? 'bg-gradient-to-r from-purple-600 to-blue-500 shadow-lg shadow-purple-500/30 hover:scale-105 active:scale-95 opacity-100 cursor-pointer'
                      : 'bg-zinc-800 text-zinc-600 opacity-50 cursor-not-allowed border border-white/5'
                  }`}
                  title="Send message"
                >
                  <ArrowUp className="w-4 h-4 stroke-[2.5]" />
                </button>
              )}
            </div>
          </div>
        </form>
      </motion.div>
    </div>
  );
}
