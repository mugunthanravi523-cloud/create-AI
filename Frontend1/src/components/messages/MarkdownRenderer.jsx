import React from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import CodeBlock from './CodeBlock';

export default function MarkdownRenderer({ content }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        code({ inline, className, children, ...props }) {
          const match = /language-(\w+)/.exec(className || '');
          const codeString = String(children).replace(/\n$/, '');

          if (!inline && match) {
            return <CodeBlock language={match[1]} code={codeString} />;
          } else if (!inline) {
            return <CodeBlock language="" code={codeString} />;
          }

          return (
            <code
              className="px-1.5 py-0.5 rounded-md bg-zinc-800/80 border border-white/10 text-purple-300 font-mono text-xs"
              {...props}
            >
              {children}
            </code>
          );
        },
        h1: ({ children }) => (
          <h1 className="text-2xl font-bold tracking-tight text-zinc-100 mt-6 mb-3 border-b border-white/10 pb-2">
            {children}
          </h1>
        ),
        h2: ({ children }) => (
          <h2 className="text-xl font-semibold tracking-tight text-zinc-100 mt-5 mb-2">
            {children}
          </h2>
        ),
        h3: ({ children }) => (
          <h3 className="text-lg font-semibold text-zinc-200 mt-4 mb-2">
            {children}
          </h3>
        ),
        p: ({ children }) => (
          <p className="text-sm leading-relaxed text-zinc-200 mb-3 last:mb-0">
            {children}
          </p>
        ),
        ul: ({ children }) => (
          <ul className="list-disc list-outside ml-5 space-y-1.5 text-sm text-zinc-200 mb-3">
            {children}
          </ul>
        ),
        ol: ({ children }) => (
          <ol className="list-decimal list-outside ml-5 space-y-1.5 text-sm text-zinc-200 mb-3">
            {children}
          </ol>
        ),
        li: ({ children }) => <li className="leading-relaxed">{children}</li>,
        blockquote: ({ children }) => (
          <blockquote className="pl-4 border-l-2 border-purple-500 bg-purple-500/5 py-2 my-3 text-sm text-zinc-300 rounded-r-xl font-normal italic">
            {children}
          </blockquote>
        ),
        table: ({ children }) => (
          <div className="my-4 overflow-x-auto rounded-2xl border border-white/10 glass-card">
            <table className="w-full text-left border-collapse text-xs">
              {children}
            </table>
          </div>
        ),
        thead: ({ children }) => (
          <thead className="bg-zinc-900/90 text-zinc-300 border-b border-white/10 font-semibold uppercase tracking-wider">
            {children}
          </thead>
        ),
        th: ({ children }) => <th className="px-4 py-2.5">{children}</th>,
        td: ({ children }) => (
          <td className="px-4 py-2.5 border-b border-white/5 text-zinc-300">
            {children}
          </td>
        ),
        a: ({ href, children }) => (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="text-purple-400 underline underline-offset-4 hover:text-purple-300 transition-colors"
          >
            {children}
          </a>
        ),
      }}
    >
      {content}
    </ReactMarkdown>
  );
}
