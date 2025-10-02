'use client';

import { Clock, DollarSign, FileText, AlertCircle, CheckCircle, Loader2 } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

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

interface ResponseCardProps {
  response: Response;
}

const getModelDisplayName = (model: string): string => {
  const names: { [key: string]: string } = {
    'llama-3.1-8b-instant': 'Llama 3.1 8B',
    'gemma2-9b-it': 'Gemma 2 9B',
  };
  return names[model] || model;
};

const getStatusConfig = (status: string) => {
  switch (status) {
    case 'pending':
      return {
        color: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
        icon: Clock,
        text: 'Waiting...',
      };
    case 'streaming':
      return {
        color: 'bg-blue-100 text-blue-700 dark:bg-blue-900 dark:text-blue-300',
        icon: Loader2,
        text: 'Streaming...',
        animate: true,
      };
    case 'completed':
      return {
        color: 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300',
        icon: CheckCircle,
        text: 'Complete',
      };
    case 'error':
      return {
        color: 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300',
        icon: AlertCircle,
        text: 'Error',
      };
    default:
      return {
        color: 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
        icon: Clock,
        text: status,
      };
  }
};

export default function ResponseCard({ response }: ResponseCardProps) {
  const statusConfig = getStatusConfig(response.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden flex flex-col h-[600px]">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-indigo-600 p-4">
        <div className="flex items-center justify-between mb-2">
          <h3 className="text-lg font-bold text-white">
            {getModelDisplayName(response.model)}
          </h3>
          <div className={`flex items-center space-x-1 px-3 py-1 rounded-full text-xs font-medium ${statusConfig.color}`}>
            <StatusIcon className={`w-3 h-3 ${statusConfig.animate ? 'animate-spin' : ''}`} />
            <span>{statusConfig.text}</span>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {response.status === 'error' ? (
          <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
            <p className="text-red-800 dark:text-red-200 text-sm">
              {response.errorMessage || 'An error occurred while generating the response.'}
            </p>
          </div>
        ) : response.content ? (
          <div className="markdown-content prose prose-sm dark:prose-invert max-w-none">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {response.content}
            </ReactMarkdown>
          </div>
        ) : (
          <div className="text-gray-400 dark:text-gray-500 italic">
            Waiting for response...
          </div>
        )}
      </div>

      {/* Metrics Footer */}
      {response.status === 'completed' && (
        <div className="border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4">
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="flex items-center justify-center text-gray-500 dark:text-gray-400 mb-1">
                <Clock className="w-4 h-4 mr-1" />
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Time</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {response.responseTime ? `${(response.responseTime / 1000).toFixed(2)}s` : 'N/A'}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-center text-gray-500 dark:text-gray-400 mb-1">
                <FileText className="w-4 h-4 mr-1" />
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Tokens</div>
              <div className="text-sm font-semibold text-gray-900 dark:text-white">
                {response.tokenCount || 'N/A'}
              </div>
            </div>
            <div>
              <div className="flex items-center justify-center text-gray-500 dark:text-gray-400 mb-1">
                <DollarSign className="w-4 h-4 mr-1" />
              </div>
              <div className="text-xs text-gray-600 dark:text-gray-400">Cost</div>
              <div className="text-sm font-semibold text-green-600 dark:text-green-400">
                {response.estimatedCost !== undefined 
                  ? (response.estimatedCost === 0 ? 'Free' : `$${response.estimatedCost.toFixed(4)}`)
                  : 'N/A'
                }
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
