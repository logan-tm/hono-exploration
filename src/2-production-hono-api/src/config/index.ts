import { z } from 'zod/v3';
import dotenv from "dotenv"

dotenv.config({ path: `.env.${process.env.NODE_ENV}` })

/**
 * Universal configuration that works across Node.js and Cloudflare Workers
 * 
 * Key differences:
 * - Node.js: Uses process.env
 * - Workers: Uses env bindings passed to fetch handler
 * 
 * This config handles both by accepting an optional env parameter
 */

// Configuration schema for validation
const configSchema = z.object({
  NODE_ENV: z.enum(['development', 'staging', 'production']).default('development'),
  // PORT is optional since Workers don't use it
  PORT: z.string().default('3000').optional(),
  DATABASE_URL: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  JWT_EXPIRES_IN: z.string().default('7d'),
  // Accept both comma-separated string and array formats
  CORS_ORIGINS: z.union([
    z.string().transform(str => str.split(',').map(s => s.trim())),
    z.array(z.string()),
  ]),
  LOG_LEVEL: z.enum(['debug', 'info', 'warn', 'error']).default('info'),
  RATE_LIMIT_MAX: z.union([
    z.string().transform(Number),
    z.number(),
  ]).default(100),
});

export type Config = z.infer<typeof configSchema>;
export type Env = z.input<typeof configSchema>;

// Cache for parsed config to avoid re-parsing
let cachedConfig: Config | null = null;

/**
 * Get validated configuration
 * @param env - Optional environment object (for Workers) or uses process.env (for Node)
 */
export function getConfig(env?: Env): Config {
  const runtime = getRuntime();

  // Ensures Workers get fresh config per request, Node.js caches
  if (runtime == "workers") {
    return configSchema.parse(env)
  }

  if (cachedConfig) {
    return cachedConfig;
  }
  
  const parsed = configSchema.parse(typeof process !== 'undefined' ? process.env : {});
  cachedConfig = parsed;
  return parsed;
}

// Helper function to get runtime type
export function getRuntime(): 'node' | 'workers' {
  return typeof process !== 'undefined' && process.versions?.node
    ? 'node'
    : 'workers';
}

// Convenience helpers (for Node.js usage)
export const isDevelopment = () => getConfig().NODE_ENV === 'development';
export const isProduction = () => getConfig().NODE_ENV === 'production';
export const isStaging = () => getConfig().NODE_ENV === 'staging';

// For backward compatibility with Node.js usage
export const config = typeof process !== 'undefined' ? getConfig() : null;