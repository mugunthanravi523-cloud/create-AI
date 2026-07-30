import React, { useState } from 'react';
import { useChat } from '../../context/ChatContext';
import FloatingSidebar from './FloatingSidebar';
import MobileDrawer from './MobileDrawer';
import Header from './Header';
import ChatArea from '../chat/ChatArea';
import FloatingComposer from '../composer/FloatingComposer';
import SettingsModal from '../modals/SettingsModal';
import SearchModal from '../modals/SearchModal';

export default function MainLayout() {
  const { sidebarOpen } = useChat();
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  // Offset main view when desktop floating sidebar (250px) is open vs collapsed (64px)
  const contentMargin = sidebarOpen ? 'md:pl-[270px]' : 'md:pl-[84px]';

  return (
    <div className="relative h-screen w-full bg-[#09090B] text-[#FAFAFA] flex overflow-hidden font-sans select-none">
      {/* Background Glows & Vignette */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute inset-0 bg-glow-purple" />
        <div className="absolute inset-0 bg-glow-blue" />
        <div className="absolute inset-0 bg-vignette" />
        <div className="absolute inset-0 opacity-[0.02] bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:24px_24px]" />
      </div>

      {/* Floating Desktop Sidebar */}
      <FloatingSidebar />

      {/* Mobile Drawer */}
      <MobileDrawer isOpen={mobileDrawerOpen} onClose={() => setMobileDrawerOpen(false)} />

      {/* Main View Area */}
      <div className={`flex-1 flex flex-col h-full w-full relative z-10 transition-all duration-300 min-w-0 ${contentMargin}`}>
        {/* Top Header Navbar */}
        <Header onOpenMobileDrawer={() => setMobileDrawerOpen(true)} />

        {/* Conversation Chat Scroll Area */}
        <main className="flex-1 flex flex-col relative w-full h-full min-h-0 overflow-hidden">
          <ChatArea />
        </main>

        {/* Floating Composer Bar */}
        <FloatingComposer />
      </div>

      {/* Modals */}
      <SettingsModal />
      <SearchModal />
    </div>
  );
}
