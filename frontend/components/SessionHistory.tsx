'use client';

import { useEffect, useState } from 'react';
import { Clock, MessageSquare, Loader2 } from 'lucide-react';

interface Response {
  id: string;
  model: string;
  content: string;
  status: string;
}

interface Session {
  id: string;
  prompt: string;
  status: string;
  createdAt: string;
  responses: Response[];
}

interface SessionHistoryProps {
  onSelectSession: (sessionId: string) => void;
}

export default function SessionHistory({ onSelectSession }: SessionHistoryProps) {
  const [sessions, setSessions] = useState<Session[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchSessions();
  }, []);

  const fetchSessions = async () => {
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001';
      const response = await fetch(`${apiUrl}/sessions`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch sessions');
      }

      const data = await response.json();
      setSessions(data);
    } catch (err) {
      setError('Failed to load session history');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-blue-500" />
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-10">
        <p className="text-red-600 dark:text-red-400">{error}</p>
      </div>
    );
  }

  if (sessions.length === 0) {
    return (
      <div className="text-center py-20">
        <MessageSquare className="w-16 h-16 mx-auto text-gray-400 mb-4" />
        <p className="text-gray-600 dark:text-gray-400">No sessions yet. Start by entering a prompt!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Session History</h2>
      {sessions.map((session) => (
        <div
          key={session.id}
          onClick={() => onSelectSession(session.id)}
          className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 p-6 cursor-pointer hover:shadow-md transition-shadow"
        >
          <div className="flex items-start justify-between mb-3">
            <p className="text-lg font-medium text-gray-900 dark:text-white flex-1">
              {session.prompt}
            </p>
            <div className="flex items-center text-sm text-gray-500 dark:text-gray-400 ml-4">
              <Clock className="w-4 h-4 mr-1" />
              {new Date(session.createdAt).toLocaleDateString()}
            </div>
          </div>
          <div className="flex items-center space-x-4 text-sm">
            <span className="text-gray-600 dark:text-gray-400">
              {session.responses.length} model{session.responses.length !== 1 ? 's' : ''}
            </span>
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
              session.status === 'completed'
                ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                : 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300'
            }`}>
              {session.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
