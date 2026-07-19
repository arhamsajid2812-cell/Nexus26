'use client';

import { useState } from 'react';
import { submitToAI } from '../actions/ai.actions';

/**
 * @fileoverview Custom hook for UI components to interact with Application Layer safely.
 */
export function useAIQuery() {
  const [isLoading, setIsLoading] = useState(false);
  const [response, setResponse] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const ask = async (prompt: string) => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await submitToAI(prompt);
      if (result.success && result.data) {
        setResponse(result.data);
      } else {
        setError(result.error || 'Unknown error');
      }
    } catch (err) {
      console.error('Failed to execute AI request:', err);
      setError('Failed to reach server');
    } finally {
      setIsLoading(false);
    }
  };

  return { ask, isLoading, response, error };
}
