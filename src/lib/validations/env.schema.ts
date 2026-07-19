import { z } from 'zod';

/**
 * @fileoverview Zod schema for environment variable validation.
 * Ensures the application fails fast if required environment variables are missing.
 */

export const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  
  // AI Provider Configuration (Future real implementations)
  // These are optional right now as we are using the DeterministicMockAdapter
  OPENAI_API_KEY: z.string().optional(),
  GEMINI_API_KEY: z.string().optional(),
  
  // Base configuration
  NEXT_PUBLIC_APP_URL: z.string().url().default('http://localhost:3000'),
});

export type EnvConfig = z.infer<typeof envSchema>;
