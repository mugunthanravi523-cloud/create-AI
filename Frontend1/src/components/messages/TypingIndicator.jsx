import React from 'react';

export default function TypingIndicator() {
  return (
    <div className="flex items-center gap-1.5 py-1 px-2">
      <span className="w-2 h-2 rounded-full bg-purple-400 animate-bounce [animation-delay:-0.3s]"></span>
      <span className="w-2 h-2 rounded-full bg-indigo-400 animate-bounce [animation-delay:-0.15s]"></span>
      <span className="w-2 h-2 rounded-full bg-blue-400 animate-bounce"></span>
    </div>
  );
}
