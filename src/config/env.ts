import { envSchema } from '@/lib/validations/env.schema';

/**
 * @fileoverview Global environment configuration object.
 * Parses `process.env` through Zod to ensure type safety and fail-fast behavior.
 */

const parseEnv = () => {
  const parsed = envSchema.safeParse(process.env);

  if (!parsed.success) {
    console.error('❌ Invalid environment variables:', parsed.error.format());
    throw new Error('Invalid environment variables');
  }

  return parsed.data;
};

export const env = parseEnv();
