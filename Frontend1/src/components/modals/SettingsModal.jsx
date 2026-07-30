import React, { useState } from 'react';
import { useSettings } from '../../context/SettingsContext';
import { useChat } from '../../context/ChatContext';
import Modal from '../common/Modal';
import { Key, User, Trash2, Check, Sparkles } from 'lucide-react';

export default function SettingsModal() {
  const {
    isSettingsOpen,
    closeSettings,
    userProfile,
    updateProfile,
    apiKeys,
    updateApiKeys,
  } = useSettings();

  const { conversations, deleteConversation } = useChat();

  const [activeTab, setActiveTab] = useState('profile');
  const [profileName, setProfileName] = useState(userProfile.name);
  const [openaiKey, setOpenaiKey] = useState(apiKeys.openai || '');
  const [anthropicKey, setAnthropicKey] = useState(apiKeys.anthropic || '');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSaveSettings = () => {
    updateProfile({ name: profileName });
    updateApiKeys({ openai: openaiKey, anthropic: anthropicKey });
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2000);
  };

  const handleClearAllData = () => {
    if (window.confirm('Are you sure you want to clear all chat history?')) {
      conversations.forEach((c) => deleteConversation(c.id));
      closeSettings();
    }
  };

  return (
    <Modal isOpen={isSettingsOpen} onClose={closeSettings} title="Settings & Preferences" maxWidth="max-w-2xl">
      <div className="flex flex-col sm:flex-row gap-6 min-h-[320px]">
        {/* Navigation Tabs */}
        <div className="w-full sm:w-48 space-y-1 border-r border-white/10 pr-0 sm:pr-4">
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
              activeTab === 'profile' ? 'bg-purple-600/30 text-purple-200 border border-purple-500/40' : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <User className="w-4 h-4 text-blue-400" />
            <span>Profile</span>
          </button>

          <button
            onClick={() => setActiveTab('apikeys')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium transition-colors ${
              activeTab === 'apikeys' ? 'bg-purple-600/30 text-purple-200 border border-purple-500/40' : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
            }`}
          >
            <Key className="w-4 h-4 text-emerald-400" />
            <span>API Keys</span>
          </button>
        </div>

        {/* Tab Content */}
        <div className="flex-1 flex flex-col justify-between">
          {activeTab === 'profile' && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-zinc-200">User Profile Settings</h3>
              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">Full Name</label>
                <input
                  type="text"
                  value={profileName}
                  onChange={(e) => setProfileName(e.target.value)}
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-zinc-100 focus:outline-none focus:border-purple-500"
                />
              </div>

              <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
                <div className="flex items-center gap-2 text-purple-400 font-semibold text-xs mb-1">
                  <Sparkles className="w-4 h-4" />
                  <span>Pro Subscription Active</span>
                </div>
                <p className="text-xs text-zinc-400">Unlimited high-speed chat generations enabled.</p>
              </div>

              <div className="pt-4 border-t border-white/10">
                <button
                  onClick={handleClearAllData}
                  className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-red-500/10 hover:bg-red-500/20 text-red-400 border border-red-500/30 text-xs font-medium transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  <span>Clear All Chat History</span>
                </button>
              </div>
            </div>
          )}

          {activeTab === 'apikeys' && (
            <div className="space-y-4">
              <h3 className="text-sm font-semibold text-zinc-200">Custom Provider API Keys</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                Provide custom API keys if you prefer direct provider billing. Keys are saved securely in local storage.
              </p>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">OpenAI / OpenCode API Key</label>
                <input
                  type="password"
                  value={openaiKey}
                  onChange={(e) => setOpenaiKey(e.target.value)}
                  placeholder="sk-..."
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-zinc-100 font-mono focus:outline-none focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-zinc-400 mb-1.5">Anthropic API Key</label>
                <input
                  type="password"
                  value={anthropicKey}
                  onChange={(e) => setAnthropicKey(e.target.value)}
                  placeholder="sk-ant-..."
                  className="w-full bg-zinc-900 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-zinc-100 font-mono focus:outline-none focus:border-purple-500"
                />
              </div>
            </div>
          )}

          {/* Action Bar */}
          <div className="flex items-center justify-end gap-3 pt-4 border-t border-white/10 mt-6">
            <button
              onClick={closeSettings}
              className="px-4 py-2 rounded-xl text-xs font-medium text-zinc-400 hover:text-zinc-200 hover:bg-white/5 transition-colors"
            >
              Close
            </button>
            <button
              onClick={handleSaveSettings}
              className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-medium bg-gradient-to-r from-purple-600 to-blue-500 text-white shadow-lg shadow-purple-500/25 hover:scale-105 transition-all"
            >
              {savedSuccess ? (
                <>
                  <Check className="w-3.5 h-3.5" />
                  <span>Saved!</span>
                </>
              ) : (
                <span>Save Changes</span>
              )}
            </button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
