import React from 'react';
import { Sparkles } from 'lucide-react';

export default function Avatar({ type = 'user', src, name = 'User', size = 'md' }) {
  const sizeClasses = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-11 h-11 text-base',
  }[size] || 'w-9 h-9 text-sm';

  if (type === 'assistant') {
    return (
      <div className={`${sizeClasses} rounded-2xl bg-gradient-to-tr from-purple-600 via-indigo-600 to-blue-500 flex items-center justify-center text-white shadow-lg shadow-purple-500/20 shrink-0 border border-white/20`}>
        <Sparkles className="w-1/2 h-1/2 animate-pulse" />
      </div>
    );
  }

  if (src) {
    return (
      <img
        src={src}
        alt={name}
        className={`${sizeClasses} rounded-2xl object-cover border border-white/10 shrink-0 shadow-md`}
      />
    );
  }

  const initials = name
    ? name
        .split(' ')
        .map((n) => n[0])
        .join('')
        .toUpperCase()
        .slice(0, 2)
    : 'U';

  return (
    <div className={`${sizeClasses} rounded-2xl bg-zinc-800 border border-white/10 flex items-center justify-center font-medium text-zinc-200 shrink-0 shadow-sm`}>
      {initials}
    </div>
  );
}
