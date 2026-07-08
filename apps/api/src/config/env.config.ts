import { z } from 'zod';

export const EnvironmentSchema = z.object({
  NODE_ENV: z.enum(['development', 'production', 'test']).default('development'),
  PORT: z.string().transform((val) => parseInt(val, 10)).default('4000'),
  DATABASE_URL: z.string().url('DATABASE_URL must be a valid PostgreSQL connection string'),
  CLERK_SECRET_KEY: z.string().min(1, 'CLERK_SECRET_KEY is required for auth verification').optional(),
  CLERK_PUBLISHABLE_KEY: z.string().min(1, 'CLERK_PUBLISHABLE_KEY is required').optional(),
  ALLOWED_ORIGINS: z.string().default('http://localhost:3000'),
});

export type Environment = z.infer<typeof EnvironmentSchema>;

export function validateEnvironment(config: Record<string, unknown>): Environment {
  const result = EnvironmentSchema.safeParse(config);
  if (!result.success) {
    console.error('❌ Invalid Environment Variables Configuration:');
    console.error(result.error.format());
    throw new Error('Invalid Environment Variables Configuration');
  }
  return result.data;
}
