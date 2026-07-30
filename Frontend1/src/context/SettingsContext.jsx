import React, { createContext, useContext, useState, useEffect } from 'react';

const SettingsContext = createContext();

const INITIAL_PROFILE = {
  name: 'Alex Rivera',
  email: 'alex.rivera@create.ai',
  role: 'Principal Architect',
  plan: 'Pro Plan',
  avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
};

const DEFAULT_API_KEY = 'sk-IkcLNctKlolTMOgF9spQfplHuFXCWialqjqRkNL4hgjNfFsBTFi0anLKV35oFPsi';

const MODELS = [
  { id: 'opencode-free', name: 'OpenCode Zen Free', provider: 'OpenCode Zen', badge: 'Active API', speed: 'Ultra Fast', description: 'Free AI model powered by OpenCode Zen API key.' },
  { id: 'create-4.5', name: 'Create 4.5 Turbo', provider: 'Create Core', badge: 'Default', speed: 'Fastest', description: 'Next-gen reasoning engine optimized for code & design.' },
  { id: 'claude-3.5', name: 'Claude 3.5 Sonnet', provider: 'Anthropic', badge: 'Pro', speed: 'High Quality', description: 'Exceptional nuance, creative writing, and deep analysis.' },
  { id: 'gpt-4o', name: 'GPT-4o Desktop', provider: 'OpenAI', badge: 'Pro', speed: 'Versatile', description: 'Omni model for multimodal tasks and complex logic.' },
  { id: 'llama-3.3', name: 'Llama 3.3 70B', provider: 'Meta AI', badge: 'Open Source', speed: 'Ultra Fast', description: 'Open weight state-of-the-art model.' },
];

export function SettingsProvider({ children }) {
  const [selectedModel, setSelectedModel] = useState(() => {
    return localStorage.getItem('create_model') || MODELS[0].id;
  });

  const [userProfile, setUserProfile] = useState(() => {
    const saved = localStorage.getItem('create_profile');
    return saved ? JSON.parse(saved) : INITIAL_PROFILE;
  });

  const [apiKeys, setApiKeys] = useState(() => {
    const saved = localStorage.getItem('create_apikeys');
    const parsed = saved ? JSON.parse(saved) : {};
    return {
      openai: parsed.openai || DEFAULT_API_KEY,
      opencode: parsed.opencode || DEFAULT_API_KEY,
      anthropic: parsed.anthropic || '',
    };
  });

  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('create_model', selectedModel);
  }, [selectedModel]);

  useEffect(() => {
    localStorage.setItem('create_profile', JSON.stringify(userProfile));
  }, [userProfile]);

  useEffect(() => {
    localStorage.setItem('create_apikeys', JSON.stringify(apiKeys));
  }, [apiKeys]);

  const updateProfile = (newFields) => {
    setUserProfile((prev) => ({ ...prev, ...newFields }));
  };

  const updateApiKeys = (keys) => {
    setApiKeys((prev) => ({ ...prev, ...keys }));
  };

  return (
    <SettingsContext.Provider
      value={{
        models: MODELS,
        selectedModel,
        setSelectedModel,
        currentModelObj: MODELS.find((m) => m.id === selectedModel) || MODELS[0],
        userProfile,
        updateProfile,
        apiKeys,
        updateApiKeys,
        isSettingsOpen,
        openSettings: () => setIsSettingsOpen(true),
        closeSettings: () => setIsSettingsOpen(false),
        isSearchOpen,
        openSearch: () => setIsSearchOpen(true),
        closeSearch: () => setIsSearchOpen(false),
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  const context = useContext(SettingsContext);
  if (!context) {
    throw new Error('useSettings must be used within a SettingsProvider');
  }
  return context;
}
