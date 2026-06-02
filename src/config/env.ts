import { z } from 'zod';

const envSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),

  VITE_API_URL: z.url(),
});

const parsedEnv = envSchema.safeParse(import.meta.env);
if (!parsedEnv.success) {
  throw new Error('Invalid environment variables');
}

const env = parsedEnv.data!;

export const config = {
  app: {
    env: env.NODE_ENV,
  },

  api: {
    url: env.VITE_API_URL,
  },
} as const;
