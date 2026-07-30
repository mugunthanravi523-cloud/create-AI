import React, { useState } from 'react';
import { MessageSquare, Trash2, Edit2, Check, X } from 'lucide-react';
import Tooltip from '../common/Tooltip';

export default function HistoryGroup({ label, conversations, activeId, onSelect, onDelete, onRename, isCollapsed }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');

  if (!conversations || conversations.length === 0) return null;

  const handleStartRename = (e, conv) => {
    e.stopPropagation();
    setEditingId(conv.id);
    setEditTitle(conv.title);
  };

  const handleSaveRename = (e, id) => {
    e.stopPropagation();
    if (editTitle.trim()) {
      onRename(id, editTitle.trim());
    }
    setEditingId(null);
  };

  const handleCancelRename = (e) => {
    e.stopPropagation();
    setEditingId(null);
  };

  return (
    <div className={isCollapsed ? 'mb-2' : 'mb-4'}>
      {!isCollapsed && (
        <h4 className="px-4 mb-1.5 text-[11px] font-semibold text-zinc-500 uppercase tracking-wider">
          {label}
        </h4>
      )}

      <div className={isCollapsed ? 'flex flex-col items-center space-y-1' : 'space-y-0.5'}>
        {conversations.map((conv) => {
          const isActive = conv.id === activeId;
          const isEditing = conv.id === editingId;

          if (isCollapsed) {
            return (
              <Tooltip key={conv.id} text={conv.title} position="right">
                <button
                  onClick={() => onSelect(conv.id)}
                  className={`w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-200 ${
                    isActive
                      ? 'bg-purple-600/30 text-purple-200 border border-purple-500/50 shadow-sm shadow-purple-500/20'
                      : 'text-zinc-400 hover:text-zinc-100 hover:bg-white/10'
                  }`}
                >
                  <MessageSquare className="w-4 h-4" />
                </button>
              </Tooltip>
            );
          }

          return (
            <div
              key={conv.id}
              onClick={() => !isEditing && onSelect(conv.id)}
              className={`group relative flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-medium cursor-pointer transition-all duration-150 ${
                isActive
                  ? 'bg-gradient-to-r from-purple-900/40 to-blue-900/20 text-zinc-100 border border-purple-500/30 shadow-sm'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-white/5'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0 flex-1 pr-2">
                <MessageSquare className={`w-3.5 h-3.5 shrink-0 ${isActive ? 'text-purple-400' : 'text-zinc-500 group-hover:text-zinc-400'}`} />
                
                {isEditing ? (
                  <div className="flex items-center gap-1 flex-1" onClick={(e) => e.stopPropagation()}>
                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') handleSaveRename(e, conv.id);
                        if (e.key === 'Escape') handleCancelRename(e);
                      }}
                      autoFocus
                      className="w-full bg-zinc-900 border border-purple-500/50 rounded px-1.5 py-0.5 text-xs text-zinc-100 focus:outline-none"
                    />
                    <button onClick={(e) => handleSaveRename(e, conv.id)} className="p-0.5 text-emerald-400 hover:text-emerald-300">
                      <Check className="w-3.5 h-3.5" />
                    </button>
                    <button onClick={handleCancelRename} className="p-0.5 text-zinc-400 hover:text-zinc-300">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ) : (
                  <span className="truncate">{conv.title}</span>
                )}
              </div>

              {!isEditing && (
                <div className="opacity-0 group-hover:opacity-100 flex items-center gap-1 transition-opacity">
                  <button
                    onClick={(e) => handleStartRename(e, conv)}
                    className="p-1 rounded text-zinc-400 hover:text-zinc-200 hover:bg-white/10"
                    title="Rename"
                  >
                    <Edit2 className="w-3 h-3" />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(conv.id);
                    }}
                    className="p-1 rounded text-zinc-400 hover:text-red-400 hover:bg-red-500/10"
                    title="Delete"
                  >
                    <Trash2 className="w-3 h-3" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
