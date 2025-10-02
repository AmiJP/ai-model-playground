'use client';

import { useState } from 'react';
import { Sparkles, History } from 'lucide-react';
import PromptInput from '@/components/PromptInput';
import ResponseColumns from '@/components/ResponseColumns';
import SessionHistory from '@/components/SessionHistory';

export default function Home() {
  const [currentSessionId, setCurrentSessionId] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState(false);

  const handleNewSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
    setShowHistory(false);
  };

  const handleSelectSession = (sessionId: string) => {
    setCurrentSessionId(sessionId);
    setShowHistory(false);
  };

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="bg-gradient-to-br from-blue-500 to-indigo-600 p-2 rounded-lg">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                  AI Model Playground
                </h1>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Compare AI responses side-by-side in real-time
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowHistory(!showHistory)}
              className="flex items-center space-x-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <History className="w-4 h-4" />
              <span className="text-sm font-medium">History</span>
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {showHistory ? (
          <SessionHistory onSelectSession={handleSelectSession} />
        ) : (
          <>
            {/* Prompt Input */}
            <div className="mb-8">
              <PromptInput onSessionCreated={handleNewSession} />
            </div>

            {/* Response Columns */}
            {currentSessionId && (
              <ResponseColumns key={currentSessionId} sessionId={currentSessionId} />
            )}

            {/* Welcome Message */}
            {!currentSessionId && (
              <div className="text-center py-20">
                <div className="bg-gradient-to-br from-blue-500 to-indigo-600 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <Sparkles className="w-10 h-10 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Welcome to AI Model Playground
                </h2>
                <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
                  Enter a prompt above to compare responses from multiple AI models simultaneously.
                  Watch as they generate responses in real-time, side-by-side.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
                    <div className="text-4xl mb-3">⚡</div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Real-time Streaming
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      See responses generate live as they stream from each model
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
                    <div className="text-4xl mb-3">📊</div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Performance Metrics
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Compare response times, costs, and token usage
                    </p>
                  </div>
                  <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
                    <div className="text-4xl mb-3">💾</div>
                    <h3 className="font-semibold text-gray-900 dark:text-white mb-2">
                      Session History
                    </h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      All prompts and responses are saved for later review
                    </p>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </main>
  );
}
