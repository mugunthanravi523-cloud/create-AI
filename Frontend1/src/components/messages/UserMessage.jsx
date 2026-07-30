import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit2, Copy, Check } from 'lucide-react';
import { formatTimestamp } from '../../utils/dateGrouping';
import { copyToClipboard } from '../../utils/textFormatting';

export default function UserMessage({ message, onEdit }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editText, setEditText] = useState(message.content);
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const success = await copyToClipboard(message.content);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSaveEdit = () => {
    if (editText.trim() && editText !== message.content) {
      onEdit(message.id, editText.trim());
    }
    setIsEditing(false);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.2 }}
      className="flex flex-col items-end my-4 group select-text max-w-[760px] ml-auto"
    >
      <div className="flex items-center gap-2 mb-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-[10px] text-zinc-500 font-mono">
          {formatTimestamp(message.timestamp)}
        </span>
        <button
          onClick={handleCopy}
          className="p-1 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-white/10"
          title="Copy"
        >
          {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
        </button>
        <button
          onClick={() => setIsEditing(true)}
          className="p-1 rounded-md text-zinc-400 hover:text-zinc-200 hover:bg-white/10"
          title="Edit"
        >
          <Edit2 className="w-3 h-3" />
        </button>
      </div>

      {isEditing ? (
        <div className="w-full max-w-lg bg-zinc-900 border border-purple-500/40 rounded-2xl p-3 shadow-xl">
          <textarea
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
            className="w-full bg-transparent text-sm text-zinc-100 focus:outline-none resize-none min-h-[60px]"
            autoFocus
          />
          <div className="flex items-center justify-end gap-2 mt-2">
            <button
              onClick={() => setIsEditing(false)}
              className="px-3 py-1 rounded-xl text-xs text-zinc-400 hover:bg-white/5"
            >
              Cancel
            </button>
            <button
              onClick={handleSaveEdit}
              className="px-3 py-1 rounded-xl text-xs font-medium bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-md"
            >
              Save & Submit
            </button>
          </div>
        </div>
      ) : (
        <div className="user-gradient-bubble text-white px-5 py-3.5 rounded-3xl rounded-tr-sm text-sm leading-relaxed max-w-full shadow-lg break-words">
          {message.attachments && message.attachments.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-2">
              {message.attachments.map((att, idx) => (
                <div key={idx} className="px-2 py-1 bg-black/20 rounded-lg text-xs font-mono flex items-center gap-1">
                  <span>📎</span>
                  <span className="truncate max-w-[120px]">{att.name}</span>
                </div>
              ))}
            </div>
          )}
          <p className="whitespace-pre-wrap">{message.content}</p>
        </div>
      )}
    </motion.div>
  );
}
