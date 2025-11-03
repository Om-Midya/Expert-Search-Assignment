'use client';

import { useState, FormEvent } from 'react';
import ExpertCard from '@/components/ExpertCard';
import LoadingSpinner from '@/components/LoadingSpinner';
import ErrorMessage from '@/components/ErrorMessage';
import EmptyState from '@/components/EmptyState';
import { ExpertWithInsight, FindExpertsResponse, ApiErrorResponse } from '@/types/expert';

export default function Home() {
  // State management
  const [topic, setTopic] = useState<string>('');
  const [experts, setExperts] = useState<ExpertWithInsight[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');
  const [hasSearched, setHasSearched] = useState<boolean>(false);

  /**
   * Handles form submission and fetches experts from API
   */
  const handleSearch = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    // Validate input
    const trimmedTopic = topic.trim();
    if (!trimmedTopic) {
      setError('Please enter a topic or skill');
      return;
    }

    // Reset state
    setError('');
    setIsLoading(true);
    setHasSearched(true);

    try {
      const response = await fetch('/api/experts', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ topic: trimmedTopic }),
      });

      const data = await response.json();

      if (!response.ok) {
        const errorData = data as ApiErrorResponse;
        throw new Error(errorData.error || 'Failed to fetch experts');
      }

      const successData = data as FindExpertsResponse;
      setExperts(successData.experts);

    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
      setError(errorMessage);
      setExperts([]);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Resets the search and clears all state
   */
  const handleReset = () => {
    setTopic('');
    setExperts([]);
    setError('');
    setHasSearched(false);
  };

  /**
   * Retry function for error state
   */
  const handleRetry = () => {
    setError('');
    const form = document.querySelector('form');
    if (form) {
      form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-4 py-6 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-2">
              Smart Expert Discovery Platform
            </h1>
            <p className="text-gray-600 text-sm sm:text-base">
              Find the perfect expert for any topic with AI-powered insights
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Search Form */}
        <div className="mb-8">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto">
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="flex-1">
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="Enter a topic or skill (e.g., fitness, career growth, astrology)"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all duration-200"
                  disabled={isLoading}
                />
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={isLoading || !topic.trim()}
                  className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors duration-200 whitespace-nowrap"
                >
                  {isLoading ? 'Searching...' : 'Find Experts'}
                </button>
                {hasSearched && !isLoading && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-4 py-3 bg-gray-200 text-gray-700 font-medium rounded-lg hover:bg-gray-300 focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 transition-colors duration-200"
                  >
                    Clear
                  </button>
                )}
              </div>
            </div>
          </form>
        </div>

        {/* Results Section */}
        <div>
          {/* Loading State */}
          {isLoading && <LoadingSpinner />}

          {/* Error State */}
          {error && !isLoading && (
            <ErrorMessage message={error} onRetry={handleRetry} />
          )}

          {/* Empty State - No results found */}
          {!isLoading && !error && hasSearched && experts.length === 0 && (
            <EmptyState />
          )}

          {/* Success State - Display experts */}
          {!isLoading && !error && experts.length > 0 && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-gray-900 mb-2">
                  Top Experts for &ldquo;{topic}&rdquo;
                </h2>
                <p className="text-gray-600">
                  Found {experts.length} expert{experts.length !== 1 ? 's' : ''} matching your search
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {experts.map((expert) => (
                  <ExpertCard key={expert.id} expert={expert} />
                ))}
              </div>
            </div>
          )}

          {/* Initial State - Before first search */}
          {!isLoading && !error && !hasSearched && (
            <div className="text-center py-12">
              <div className="max-w-md mx-auto">
                <div className="bg-white rounded-lg shadow-md p-8 border border-gray-200">
                  <div className="flex items-center justify-center w-16 h-16 mx-auto mb-4 bg-blue-100 rounded-full">
                    <svg
                      className="w-8 h-8 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">
                    Start Your Search
                  </h3>
                  <p className="text-sm text-gray-600 mb-4">
                    Enter a topic or skill above to discover experts who can help you achieve your goals.
                  </p>
                  <div className="text-xs text-gray-500">
                    <p className="mb-1">Try searching for:</p>
                    <div className="flex flex-wrap gap-2 justify-center">
                      {['Fitness', 'Career Growth', 'Astrology', 'Mental Health'].map((suggestion) => (
                        <button
                          key={suggestion}
                          onClick={() => setTopic(suggestion)}
                          className="px-3 py-1 bg-gray-100 hover:bg-gray-200 rounded-full text-gray-700 transition-colors duration-200"
                        >
                          {suggestion}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-12 py-6 border-t border-gray-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm text-gray-500">
            Built with Next.js • AI-Powered Expert Discovery
          </p>
        </div>
      </footer>
    </div>
  );
}
