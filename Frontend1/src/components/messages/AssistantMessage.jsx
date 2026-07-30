import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, RefreshCw, Check } from 'lucide-react';
import Avatar from '../common/Avatar';
import MarkdownRenderer from './MarkdownRenderer';
import TypingIndicator from './TypingIndicator';
import { formatTimestamp } from '../../utils/dateGrouping';
import { copyToClipboard } from '../../utils/textFormatting';

export default function AssistantMessage({ message, onRegenerate }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(message.content);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.2 }}
      className="flex gap-4 my-6 group select-text max-w-[760px] mr-auto w-full"
    >
      {/* AI Avatar */}
      <Avatar type="assistant" size="md" />

      {/* Glass Card Container */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="glass-card p-5 rounded-3xl rounded-tl-sm border border-white/10 shadow-xl relative overflow-hidden">
          {message.content ? (
            <MarkdownRenderer content={message.content} />
          ) : (
            <TypingIndicator />
          )}

          {message.isStreaming && message.content && (
            <div className="mt-2 flex items-center gap-1.5 text-xs text-purple-400 font-mono">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 animate-ping"></span>
              <span>Streaming response...</span>
            </div>
          )}
        </div>

        {/* Action Buttons Bar & Timestamp */}
        <div className="flex items-center justify-between mt-2 px-1 text-xs text-zinc-500 font-mono">
          <span>{formatTimestamp(message.timestamp)}</span>

          {!message.isStreaming && (
            <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-zinc-400 hover:text-zinc-200 hover:bg-white/10 transition-colors"
                title="Copy response"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-[11px] text-emerald-400 font-sans">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span className="text-[11px] font-sans">Copy</span>
                  </>
                )}
              </button>

              {onRegenerate && (
                <button
                  onClick={() => onRegenerate(message.id)}
                  className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-zinc-400 hover:text-purple-300 hover:bg-purple-500/10 transition-colors"
                  title="Regenerate response"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span className="text-[11px] font-sans">Regenerate</span>
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
