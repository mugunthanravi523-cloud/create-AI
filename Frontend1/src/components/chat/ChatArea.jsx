import React, { useRef, useEffect } from 'react';
import { useChat } from '../../context/ChatContext';
import UserMessage from '../messages/UserMessage';
import AssistantMessage from '../messages/AssistantMessage';
import EmptyState from './EmptyState';

export default function ChatArea() {
  const { activeConversation, regenerateMessage, editUserMessage } = useChat();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [activeConversation?.messages]);

  if (!activeConversation || !activeConversation.messages || activeConversation.messages.length === 0) {
    return <EmptyState />;
  }

  return (
    <div className="flex-1 overflow-y-auto w-full max-w-[850px] mx-auto px-4 sm:px-6 pt-20 pb-40 custom-scrollbar select-text min-h-0">
      <div className="w-full flex flex-col items-center">
        {activeConversation.messages.map((msg) => (
          <React.Fragment key={msg.id}>
            {msg.sender === 'user' ? (
              <UserMessage message={msg} onEdit={editUserMessage} />
            ) : (
              <AssistantMessage message={msg} onRegenerate={regenerateMessage} />
            )}
          </React.Fragment>
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
}
