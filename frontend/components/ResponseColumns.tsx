'use client';

import { useEffect, useState } from 'react';
import ResponseCard from './ResponseCard';

interface Response {
  id: string;
  model: string;
  content: string;
  status: string;
  responseTime?: number;
  tokenCount?: number;
  estimatedCost?: number;
  errorMessage?: string;
}

interface Session {
  id: string;
  prompt: string;
  status: string;
  responses: Response[];
}

interface ResponseColumnsProps {
  sessionId: string;
}

export default function ResponseColumns({ sessionId }: ResponseColumnsProps) {
  const [session, setSession] = useState<Session | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!sessionId) return;

    const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
    const eventSource = new EventSource(`${apiUrl}/sessions/${sessionId}/stream`);

    eventSource.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        setSession(data);
      } catch (err) {
        console.error('Error parsing SSE data:', err);
      }
    };

    eventSource.onerror = (err) => {
      console.error('SSE error:', err);
      setError('Connection lost. Refreshing...');
      eventSource.close();
      
      // Retry connection after 2 seconds
      setTimeout(() => {
        setError(null);
        // This will trigger useEffect again
      }, 2000);
    };

    return () => {
      eventSource.close();
    };
  }, [sessionId]);

  if (error) {
    return (
      <div className="text-center py-10">
        <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-6 max-w-md mx-auto">
          <p className="text-yellow-800 dark:text-yellow-200">{error}</p>
        </div>
      </div>
    );
  }

  if (!session) {
    return (
      <div className="text-center py-10">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 dark:bg-gray-700 rounded w-1/4 mx-auto mb-4"></div>
          <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2 mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Prompt Display */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm p-6 border border-gray-200 dark:border-gray-700">
        <h3 className="text-sm font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wide mb-2">
          Your Prompt
        </h3>
        <p className="text-lg text-gray-900 dark:text-white">{session.prompt}</p>
      </div>

      {/* Response Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {session.responses.map((response) => (
          <ResponseCard key={response.id} response={response} />
        ))}
      </div>
    </div>
  );
}
