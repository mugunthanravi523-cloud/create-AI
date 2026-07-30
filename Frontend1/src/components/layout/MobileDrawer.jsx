import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useChat } from '../../context/ChatContext';
import { groupConversationsByDate } from '../../utils/dateGrouping';
import SidebarHeader from '../sidebar/SidebarHeader';
import NewChatButton from '../sidebar/NewChatButton';
import SearchInput from '../sidebar/SearchInput';
import HistoryGroup from '../sidebar/HistoryGroup';
import UserProfile from '../sidebar/UserProfile';

export default function MobileDrawer({ isOpen, onClose }) {
  const {
    conversations,
    activeConversationId,
    createNewChat,
    selectConversation,
    deleteConversation,
    renameConversation,
    searchQuery,
    setSearchQuery,
  } = useChat();

  const grouped = groupConversationsByDate(
    searchQuery.trim()
      ? conversations.filter((c) => c.title.toLowerCase().includes(searchQuery.toLowerCase()))
      : conversations
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 md:hidden flex">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm"
          />

          {/* Drawer Content */}
          <motion.aside
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 250 }}
            className="relative w-[300px] max-w-[85vw] h-full glass-sidebar rounded-r-3xl flex flex-col z-10 shadow-2xl overflow-hidden my-auto"
          >
            <SidebarHeader isCollapsed={false} onToggle={onClose} />

            <NewChatButton
              onClick={() => {
                createNewChat();
                onClose();
              }}
              isCollapsed={false}
            />

            <SearchInput isCollapsed={false} searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

            <div className="flex-1 overflow-y-auto px-2 space-y-1">
              <HistoryGroup
                label="Today"
                conversations={grouped.today}
                activeId={activeConversationId}
                onSelect={(id) => {
                  selectConversation(id);
                  onClose();
                }}
                onDelete={deleteConversation}
                onRename={renameConversation}
                isCollapsed={false}
              />
              <HistoryGroup
                label="Yesterday"
                conversations={grouped.yesterday}
                activeId={activeConversationId}
                onSelect={(id) => {
                  selectConversation(id);
                  onClose();
                }}
                onDelete={deleteConversation}
                onRename={renameConversation}
                isCollapsed={false}
              />
              <HistoryGroup
                label="Previous 7 Days"
                conversations={grouped.previous7Days}
                activeId={activeConversationId}
                onSelect={(id) => {
                  selectConversation(id);
                  onClose();
                }}
                onDelete={deleteConversation}
                onRename={renameConversation}
                isCollapsed={false}
              />
              <HistoryGroup
                label="Previous 30 Days"
                conversations={grouped.previous30Days}
                activeId={activeConversationId}
                onSelect={(id) => {
                  selectConversation(id);
                  onClose();
                }}
                onDelete={deleteConversation}
                onRename={renameConversation}
                isCollapsed={false}
              />
              <HistoryGroup
                label="Older"
                conversations={grouped.older}
                activeId={activeConversationId}
                onSelect={(id) => {
                  selectConversation(id);
                  onClose();
                }}
                onDelete={deleteConversation}
                onRename={renameConversation}
                isCollapsed={false}
              />
            </div>

            <UserProfile isCollapsed={false} />
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
