import React from 'react';
import { Sparkles, PanelLeftClose } from 'lucide-react';
import Tooltip from '../common/Tooltip';

export default function SidebarHeader({ isCollapsed, onToggle }) {
  if (isCollapsed) {
    return (
      <div className="flex items-center justify-center py-4 mb-1">
        <Tooltip text="Expand sidebar" position="right">
          <button
            onClick={onToggle}
            className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600/20 to-blue-500/20 border border-purple-500/30 text-purple-300 flex items-center justify-center hover:scale-105 hover:bg-purple-600/30 transition-all duration-200 shadow-sm group"
          >
            <Sparkles className="w-5 h-5 text-purple-400 group-hover:rotate-12 transition-transform" />
          </button>
        </Tooltip>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-between p-4 mb-2">
      <div className="flex items-center gap-3 overflow-hidden">
        <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-purple-600 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/25 shrink-0 border border-white/20">
          <Sparkles className="w-4 h-4" />
        </div>
        <span className="font-semibold text-base tracking-tight text-zinc-100 truncate">
          Create <span className="text-purple-400 font-light text-xs px-1.5 py-0.5 rounded-md bg-purple-500/10 border border-purple-500/20">AI</span>
        </span>
      </div>

      <Tooltip text="Collapse sidebar" position="right">
        <button
          onClick={onToggle}
          className="p-2 rounded-xl text-zinc-400 hover:text-zinc-100 hover:bg-white/10 transition-colors"
          aria-label="Collapse sidebar"
        >
          <PanelLeftClose className="w-4 h-4" />
        </button>
      </Tooltip>
    </div>
  );
}
