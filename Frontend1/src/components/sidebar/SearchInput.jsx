import React from 'react';
import { Search } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';
import Tooltip from '../common/Tooltip';

export default function SearchInput({ isCollapsed }) {
  const { openSearch } = useSettings();

  if (isCollapsed) {
    return (
      <div className="flex justify-center mb-3">
        <Tooltip text="Search chats (⌘K)" position="right">
          <button
            onClick={openSearch}
            className="w-10 h-10 rounded-xl bg-white/5 hover:bg-white/10 text-zinc-400 hover:text-zinc-100 flex items-center justify-center border border-white/10 transition-all duration-200"
          >
            <Search className="w-4 h-4" />
          </button>
        </Tooltip>
      </div>
    );
  }

  return (
    <div className="px-3 mb-3">
      <button
        onClick={openSearch}
        className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/5 text-zinc-400 hover:text-zinc-200 text-xs transition-colors group"
      >
        <span className="flex items-center gap-2">
          <Search className="w-3.5 h-3.5 text-zinc-500 group-hover:text-zinc-300 transition-colors" />
          <span>Search history...</span>
        </span>
        <kbd className="text-[10px] font-mono text-zinc-500 px-1.5 py-0.5 rounded bg-zinc-900 border border-white/10">
          ⌘K
        </kbd>
      </button>
    </div>
  );
}
