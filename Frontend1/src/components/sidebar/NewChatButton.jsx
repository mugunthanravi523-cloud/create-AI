import React from 'react';
import { Plus } from 'lucide-react';
import Tooltip from '../common/Tooltip';

export default function NewChatButton({ onClick, isCollapsed }) {
  if (isCollapsed) {
    return (
      <div className="flex justify-center mb-3">
        <Tooltip text="New Chat (⌘N)" position="right">
          <button
            onClick={onClick}
            className="w-10 h-10 rounded-xl bg-gradient-to-r from-purple-600 to-blue-500 text-white flex items-center justify-center shadow-lg shadow-purple-500/25 hover:scale-105 active:scale-95 transition-all duration-200"
          >
            <Plus className="w-5 h-5" />
          </button>
        </Tooltip>
      </div>
    );
  }

  return (
    <div className="px-3 mb-3">
      <button
        onClick={onClick}
        className="w-full flex items-center justify-between px-4 py-2.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/10 text-zinc-100 font-medium text-sm transition-all duration-200 group shadow-sm hover:border-purple-500/30"
      >
        <span className="flex items-center gap-2.5">
          <Plus className="w-4 h-4 text-purple-400 group-hover:rotate-90 transition-transform duration-300" />
          <span>New Chat</span>
        </span>
        <kbd className="hidden sm:inline-block text-[10px] font-mono text-zinc-500 px-1.5 py-0.5 rounded bg-zinc-900 border border-white/10">
          ⌘N
        </kbd>
      </button>
    </div>
  );
}
