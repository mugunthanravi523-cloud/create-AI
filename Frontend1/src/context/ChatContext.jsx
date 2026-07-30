import React, { createContext, useContext, useState, useEffect, useRef } from 'react';
import { generateId } from '../utils/textFormatting';
import { geminiService } from '../services/geminiService';
import speechSynthesisService from '../services/voice/speechSynthesis';

const ChatContext = createContext();

const INITIAL_CONVERSATIONS = [
  {
    id: 'conv_today_1',
    title: 'React 19 Architecture & Server Actions',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    messages: [
      {
        id: 'msg_1',
        sender: 'user',
        content: 'What are the key performance optimizations introduced in React 19?',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
      },
      {
        id: 'msg_2',
        sender: 'assistant',
        content: `React 19 introduces several ground-breaking performance and architectural improvements:

### 1. The React Compiler (Forget-like auto memoization)
React 19 automatically memoizes component renders and hook dependencies under the hood. Manual \`useMemo\` and \`useCallback\` calls are largely redundant.

### 2. Actions & \`useActionState\`
Streamlines async transitions and form submissions with native pending states and optimistic UI rollbacks:

\`\`\`jsx
import { useActionState } from 'react';

async function updateProfileName(prevState, formData) {
  const name = formData.get("name");
  return await api.updateName(name);
}

function ProfileEditor() {
  const [state, formAction, isPending] = useActionState(updateProfileName, null);
  return (
    <form action={formAction}>
      <input name="name" disabled={isPending} />
      <button type="submit">{isPending ? 'Saving...' : 'Update'}</button>
    </form>
  );
}
\`\`\`

### 3. Native Asset & Metadata Loading
Stylesheets, scripts, and preloads are managed directly in the component tree without custom head management libraries.`,
        timestamp: new Date(Date.now() - 3500000).toISOString(),
      }
    ]
  },
  {
    id: 'conv_yesterday_1',
    title: 'Design System & Glassmorphism Tokens',
    createdAt: new Date(Date.now() - 86400000 * 1.2).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 1.2).toISOString(),
    messages: [
      {
        id: 'msg_y1',
        sender: 'user',
        content: 'How do I create smooth glassmorphism containers in Tailwind CSS?',
        timestamp: new Date(Date.now() - 86400000 * 1.2).toISOString(),
      },
      {
        id: 'msg_y2',
        sender: 'assistant',
        content: `To achieve Apple-grade glassmorphism in Tailwind CSS, combine **backdrop blur, translucent surface fills, and inset highlight borders**:

\`\`\`css
.glass-panel {
  background: rgba(24, 24, 27, 0.65);
  backdrop-filter: blur(24px) saturate(180%);
  border: 1px solid rgba(255, 255, 255, 0.08);
  box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), inset 0 1px 0 rgba(255, 255, 255, 0.1);
}
\`\`\``,
        timestamp: new Date(Date.now() - 86400000 * 1.15).toISOString(),
      }
    ]
  },
  {
    id: 'conv_7days_1',
    title: 'Linear-style Keyboard Navigation Shortcuts',
    createdAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    updatedAt: new Date(Date.now() - 86400000 * 4).toISOString(),
    messages: [
      {
        id: 'msg_7d1',
        sender: 'user',
        content: 'List standard desktop keyboard navigation shortcuts for AI apps.',
        timestamp: new Date(Date.now() - 86400000 * 4).toISOString(),
      },
      {
        id: 'msg_7d2',
        sender: 'assistant',
        content: `Here are the standard desktop keyboard shortcuts implemented in top SaaS interfaces:

| Shortcut | Action |
| :--- | :--- |
| \`Cmd + K\` / \`Ctrl + K\` | Open Universal Quick Search Modal |
| \`Cmd + Shift + O\` | Create New Chat Session |
| \`Cmd + \\\` | Toggle Sidebar View |
| \`Escape\` | Dismiss Modals & Drawers |
| \`Enter\` | Send Message |
| \`Shift + Enter\` | Insert Line Break |`,
        timestamp: new Date(Date.now() - 86400000 * 3.9).toISOString(),
      }
    ]
  }
];

export function ChatProvider({ children }) {
  const [conversations, setConversations] = useState(() => {
    const saved = localStorage.getItem('aura_conversations');
    return saved ? JSON.parse(saved) : INITIAL_CONVERSATIONS;
  });

  const [activeConversationId, setActiveConversationId] = useState(null); // null means Home Screen!
  const [isStreaming, setIsStreaming] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');

  const stopSpeech = () => {
    speechSynthesisService.cancel();
    setIsSpeaking(false);
  };
  
  const abortControllerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem('aura_conversations', JSON.stringify(conversations));
  }, [conversations]);

  const activeConversation = conversations.find((c) => c.id === activeConversationId) || null;

  const createNewChat = () => {
    stopSpeech();
    if (isStreaming && abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsStreaming(false);
    }
    setActiveConversationId(null);
  };

  const selectConversation = (id) => {
    stopSpeech();
    setActiveConversationId(id);
  };

  const deleteConversation = (id) => {
    stopSpeech();
    setConversations((prev) => prev.filter((c) => c.id !== id));
    if (activeConversationId === id) {
      setActiveConversationId(null);
    }
  };

  const renameConversation = (id, newTitle) => {
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, title: newTitle, updatedAt: new Date().toISOString() } : c))
    );
  };

  const sendMessage = async (promptText, attachments = []) => {
    if (!promptText.trim() && attachments.length === 0) return;

    stopSpeech();

    let convId = activeConversationId;

    const userMessage = {
      id: generateId(),
      sender: 'user',
      content: promptText,
      attachments,
      timestamp: new Date().toISOString(),
    };

    // If no active chat exists, instantiate a new conversation
    if (!convId) {
      convId = generateId();
      const autoTitle = promptText.length > 32 ? promptText.slice(0, 32) + '...' : promptText || 'New Conversation';
      const newConvObj = {
        id: convId,
        title: autoTitle,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        messages: [userMessage],
      };
      setConversations((prev) => [newConvObj, ...prev]);
      setActiveConversationId(convId);
    } else {
      // Append user message to existing conversation
      setConversations((prev) =>
        prev.map((c) =>
          c.id === convId
            ? { ...c, messages: [...c.messages, userMessage], updatedAt: new Date().toISOString() }
            : c
        )
      );
    }

    // Prepare Assistant placeholder message
    const assistantMsgId = generateId();
    const assistantPlaceholder = {
      id: assistantMsgId,
      sender: 'assistant',
      content: '',
      timestamp: new Date().toISOString(),
      isStreaming: true,
    };

    setConversations((prev) =>
      prev.map((c) => (c.id === convId ? { ...c, messages: [...c.messages, assistantPlaceholder] } : c))
    );

    setIsStreaming(true);
    abortControllerRef.current = new AbortController();

    // Retrieve latest conversation history to include previous messages
    const currentConv = conversations.find((c) => c.id === convId);
    const history = currentConv ? [...currentConv.messages, userMessage] : [userMessage];

    // Trigger Gemini API streaming
    await geminiService.sendMessage(
      history,
      { signal: abortControllerRef.current.signal },
      (chunkText) => {
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id !== convId) return c;
            return {
              ...c,
              messages: c.messages.map((m) =>
                m.id === assistantMsgId ? { ...m, content: chunkText } : m
              ),
            };
          })
        );
      },
      (finalText) => {
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id !== convId) return c;
            return {
              ...c,
              messages: c.messages.map((m) =>
                m.id === assistantMsgId ? { ...m, content: finalText, isStreaming: false } : m
              ),
            };
          })
        );
        setIsStreaming(false);
        // Automatically read AI response aloud
        if (finalText) {
          setIsSpeaking(true);
          speechSynthesisService.speak(finalText, {
            onEnd: () => setIsSpeaking(false),
            onError: () => setIsSpeaking(false),
          });
        }
      },
      (err) => {
        console.warn('Gemini stream ended/aborted', err);
        setIsStreaming(false);
      }
    );
  };

  const regenerateMessage = async (assistantMsgId) => {
    if (!activeConversation || isStreaming) return;
    stopSpeech();
    const msgIndex = activeConversation.messages.findIndex((m) => m.id === assistantMsgId);
    if (msgIndex === -1) return;

    // Find preceding history up to user message
    const historyUpToUser = activeConversation.messages.slice(0, msgIndex);
    if (historyUpToUser.length === 0) return;

    // Reset target assistant message content
    setConversations((prev) =>
      prev.map((c) => {
        if (c.id !== activeConversationId) return c;
        return {
          ...c,
          messages: c.messages.map((m) =>
            m.id === assistantMsgId ? { ...m, content: '', isStreaming: true } : m
          ),
        };
      })
    );

    setIsStreaming(true);
    abortControllerRef.current = new AbortController();

    await geminiService.sendMessage(
      historyUpToUser,
      { signal: abortControllerRef.current.signal },
      (chunkText) => {
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id !== activeConversationId) return c;
            return {
              ...c,
              messages: c.messages.map((m) =>
                m.id === assistantMsgId ? { ...m, content: chunkText } : m
              ),
            };
          })
        );
      },
      (finalText) => {
        setConversations((prev) =>
          prev.map((c) => {
            if (c.id !== activeConversationId) return c;
            return {
              ...c,
              messages: c.messages.map((m) =>
                m.id === assistantMsgId ? { ...m, content: finalText, isStreaming: false } : m
              ),
            };
          })
        );
        setIsStreaming(false);
        if (finalText) {
          setIsSpeaking(true);
          speechSynthesisService.speak(finalText, {
            onEnd: () => setIsSpeaking(false),
            onError: () => setIsSpeaking(false),
          });
        }
      },
      () => setIsStreaming(false)
    );
  };

  const editUserMessage = (userMsgId, newContent) => {
    if (!activeConversation) return;
    const msgIndex = activeConversation.messages.findIndex((m) => m.id === userMsgId);
    if (msgIndex === -1) return;

    // Truncate messages after this user message and re-send
    const truncatedMessages = activeConversation.messages.slice(0, msgIndex);
    setConversations((prev) =>
      prev.map((c) => (c.id === activeConversationId ? { ...c, messages: truncatedMessages } : c))
    );

    sendMessage(newContent);
  };

  const cancelStreaming = () => {
    stopSpeech();
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      setIsStreaming(false);
    }
  };

  return (
    <ChatContext.Provider
      value={{
        conversations,
        activeConversationId,
        activeConversation,
        sidebarOpen,
        setSidebarOpen,
        toggleSidebar: () => setSidebarOpen((prev) => !prev),
        searchQuery,
        setSearchQuery,
        isStreaming,
        isSpeaking,
        stopSpeech,
        createNewChat,
        selectConversation,
        deleteConversation,
        renameConversation,
        sendMessage,
        regenerateMessage,
        editUserMessage,
        cancelStreaming,
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error('useChat must be used within a ChatProvider');
  }
  return context;
}
