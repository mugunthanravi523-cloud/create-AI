import React, { useState, useEffect } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { useChat } from '../../context/ChatContext';
import Modal from '../common/Modal';
import { Search, MessageSquare, ArrowRight } from 'lucide-react';

export default function SearchModal() {
  const { isSearchOpen, closeSearch } = useSettings();
  const { conversations, selectConversation } = useChat();
  const [query, setQuery] = useState('');

  // Global Cmd+K / Ctrl+K keyboard shortcut listener
  useEffect(() => {
    const handleKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isSearchOpen) closeSearch();
        else closeSearch(); // Will toggle trigger via settings in App shell
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchOpen, closeSearch]);

  const filteredResults = query.trim()
    ? conversations.filter(
        (c) =>
          c.title.toLowerCase().includes(query.toLowerCase()) ||
          c.messages.some((m) => m.content.toLowerCase().includes(query.toLowerCase()))
      )
    : conversations;

  return (
    <Modal isOpen={isSearchOpen} onClose={closeSearch} title="Search Conversations" maxWidth="max-w-xl">
      <div className="space-y-4">
        {/* Search Bar */}
        <div className="relative">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type to search conversations or messages..."
            autoFocus
            className="w-full bg-zinc-900 border border-purple-500/30 rounded-2xl pl-10 pr-4 py-3 text-xs text-zinc-100 placeholder-zinc-500 focus:outline-none focus:border-purple-500"
          />
        </div>

        {/* Results List */}
        <div className="max-h-[320px] overflow-y-auto space-y-1 pr-1 scrollbar-thin">
          {filteredResults.length === 0 ? (
            <div className="py-8 text-center text-xs text-zinc-500">
              No matching conversations found.
            </div>
          ) : (
            filteredResults.map((conv) => (
              <div
                key={conv.id}
                onClick={() => {
                  selectConversation(conv.id);
                  closeSearch();
                }}
                className="group flex items-center justify-between p-3 rounded-xl hover:bg-white/5 cursor-pointer transition-colors border border-transparent hover:border-white/5"
              >
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  <div className="p-2 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
                    <MessageSquare className="w-4 h-4" />
                  </div>
                  <div className="flex flex-col min-w-0">
                    <span className="text-xs font-semibold text-zinc-200 group-hover:text-purple-300 truncate transition-colors">
                      {conv.title}
                    </span>
                    <span className="text-[10px] text-zinc-500 truncate">
                      {conv.messages.length} message(s) • Updated {new Date(conv.updatedAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-zinc-600 group-hover:text-purple-400 group-hover:translate-x-1 transition-all shrink-0" />
              </div>
            ))
          )}
        </div>
      </div>
    </Modal>
  );
}
