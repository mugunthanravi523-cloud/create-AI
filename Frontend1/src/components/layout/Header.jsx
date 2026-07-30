import React from 'react';
import { Menu, Plus, PanelLeftOpen } from 'lucide-react';
import { useChat } from '../../context/ChatContext';
import Tooltip from '../common/Tooltip';

export default function Header({ onOpenMobileDrawer }) {
  const { activeConversation, createNewChat, sidebarOpen, toggleSidebar } = useChat();

  const leftPositionClass = sidebarOpen ? 'md:left-[270px]' : 'md:left-[84px]';

  return (
    <header className={`fixed top-0 right-0 ${leftPositionClass} left-0 z-20 h-16 flex items-center justify-between px-4 sm:px-8 border-b border-white/5 bg-[#09090B]/60 backdrop-blur-xl transition-all duration-300 pointer-events-auto`}>
      {/* Left section */}
      <div className="flex items-center gap-3">
        {/* Mobile menu trigger */}
        <button
          onClick={onOpenMobileDrawer}
          className="md:hidden p-2 rounded-xl text-zinc-400 hover:text-zinc-100 hover:bg-white/10 transition-colors"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        {/* Desktop Sidebar expand toggle when collapsed */}
        {!sidebarOpen && (
          <Tooltip text="Expand sidebar" position="right">
            <button
              onClick={toggleSidebar}
              className="hidden md:flex p-2 rounded-xl text-zinc-400 hover:text-zinc-100 hover:bg-white/10 transition-colors"
            >
              <PanelLeftOpen className="w-5 h-5" />
            </button>
          </Tooltip>
        )}

        {/* Active Title */}
        <div className="flex items-center gap-2 overflow-hidden">
          <span className="font-semibold text-sm text-zinc-100 truncate max-w-[220px] sm:max-w-md">
            {activeConversation ? activeConversation.title : 'New Session'}
          </span>
        </div>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-2">
        {/* New Chat Top Button */}
        <Tooltip text="New session" position="bottom">
          <button
            onClick={createNewChat}
            className="p-2 rounded-xl text-zinc-400 hover:text-zinc-100 hover:bg-white/10 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </Tooltip>
      </div>
    </header>
  );
}
