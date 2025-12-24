'use client';

import { useChat } from '@ai-sdk/react';

export default function Chat() {
  const { messages, input, handleInputChange, handleSubmit, isLoading } = useChat();

  return (
    <div className="flex flex-col w-full max-w-2xl mx-auto min-h-screen p-4">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold mb-2">RAG Agent</h1>
        <p className="text-gray-600 dark:text-gray-400">
          Knowledge Base with AI SDK + OpenAI + Embeddings
        </p>
        <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
          Tell me facts and I&apos;ll remember them. Ask me questions and I&apos;ll search my knowledge base.
        </p>
      </header>

      <div className="flex-1 space-y-4 mb-4 overflow-y-auto">
        {messages.length === 0 && (
          <div className="text-center text-gray-500 mt-20">
            <p className="mb-2">Try telling me something like:</p>
            <p className="italic">&quot;My favorite color is blue&quot;</p>
            <p className="mt-4">Then ask me:</p>
            <p className="italic">&quot;What is my favorite color?&quot;</p>
          </div>
        )}

        {messages.map((m) => (
          <div
            key={m.id}
            className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-[80%] rounded-lg px-4 py-2 ${
                m.role === 'user'
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100'
              }`}
            >
              <div className="text-xs font-semibold mb-1 opacity-70">
                {m.role === 'user' ? 'You' : 'Assistant'}
              </div>
              <div className="whitespace-pre-wrap">
                {m.content}
              </div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="bg-gray-100 dark:bg-gray-800 rounded-lg px-4 py-2">
              <div className="animate-pulse">Thinking...</div>
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="flex gap-2 sticky bottom-4">
        <input
          className="flex-1 border border-gray-300 dark:border-gray-700 rounded-lg px-4 py-2
                     bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100
                     focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={input}
          placeholder="Tell me something or ask a question..."
          onChange={handleInputChange}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !input}
          className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-400
                     text-white px-6 py-2 rounded-lg font-medium
                     transition-colors"
        >
          Send
        </button>
      </form>
    </div>
  );
}
