import React from 'react';
import { motion } from 'framer-motion';
import { useChat } from '../../context/ChatContext';
import { groupConversationsByDate } from '../../utils/dateGrouping';
import SidebarHeader from '../sidebar/SidebarHeader';
import NewChatButton from '../sidebar/NewChatButton';
import SearchInput from '../sidebar/SearchInput';
import HistoryGroup from '../sidebar/HistoryGroup';
import UserProfile from '../sidebar/UserProfile';

export default function FloatingSidebar() {
  const {
    conversations,
    activeConversationId,
    sidebarOpen,
    toggleSidebar,
    createNewChat,
    selectConversation,
    deleteConversation,
    renameConversation,
    searchQuery,
    setSearchQuery,
  } = useChat();

  const filteredConversations = searchQuery.trim()
    ? conversations.filter((c) => c.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : conversations;

  const grouped = groupConversationsByDate(filteredConversations);

  const sidebarWidth = sidebarOpen ? 'w-[250px]' : 'w-[64px]';

  return (
    <motion.aside
      initial={{ x: -50, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className={`hidden md:flex flex-col fixed top-4 bottom-4 left-4 z-40 ${sidebarWidth} glass-sidebar rounded-[24px] transition-all duration-300 ease-in-out overflow-hidden shadow-2xl select-none`}
    >
      {/* Header with logo mark */}
      <SidebarHeader isCollapsed={!sidebarOpen} onToggle={toggleSidebar} />

      {/* New Chat Button */}
      <NewChatButton onClick={createNewChat} isCollapsed={!sidebarOpen} />

      {/* Search Input */}
      <SearchInput isCollapsed={!sidebarOpen} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

      {/* Categorized History List */}
      <div className={`flex-1 overflow-y-auto ${sidebarOpen ? 'px-2 space-y-1' : 'px-1 space-y-1'} custom-scrollbar`}>
        <HistoryGroup
          label="Today"
          conversations={grouped.today}
          activeId={activeConversationId}
          onSelect={selectConversation}
          onDelete={deleteConversation}
          onRename={renameConversation}
          isCollapsed={!sidebarOpen}
        />
        <HistoryGroup
          label="Yesterday"
          conversations={grouped.yesterday}
          activeId={activeConversationId}
          onSelect={selectConversation}
          onDelete={deleteConversation}
          onRename={renameConversation}
          isCollapsed={!sidebarOpen}
        />
        <HistoryGroup
          label="Previous 7 Days"
          conversations={grouped.previous7Days}
          activeId={activeConversationId}
          onSelect={selectConversation}
          onDelete={deleteConversation}
          onRename={renameConversation}
          isCollapsed={!sidebarOpen}
        />
        <HistoryGroup
          label="Previous 30 Days"
          conversations={grouped.previous30Days}
          activeId={activeConversationId}
          onSelect={selectConversation}
          onDelete={deleteConversation}
          onRename={renameConversation}
          isCollapsed={!sidebarOpen}
        />
        <HistoryGroup
          label="Older"
          conversations={grouped.older}
          activeId={activeConversationId}
          onSelect={selectConversation}
          onDelete={deleteConversation}
          onRename={renameConversation}
          isCollapsed={!sidebarOpen}
        />
      </div>

      {/* User Profile Footer */}
      <UserProfile isCollapsed={!sidebarOpen} />
    </motion.aside>
  );
}
