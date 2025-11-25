"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.config = exports.isStaging = exports.isProduction = exports.isDevelopment = void 0;
exports.getConfig = getConfig;
exports.getRuntime = getRuntime;
const v3_1 = require("zod/v3");
const dotenv_1 = __importDefault(require("dotenv"));
dotenv_1.default.config({ path: `.env.${process.env.NODE_ENV}` });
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
const configSchema = v3_1.z.object({
    NODE_ENV: v3_1.z.enum(['development', 'staging', 'production']).default('development'),
    // PORT is optional since Workers don't use it
    PORT: v3_1.z.string().default('3000').optional(),
    DATABASE_URL: v3_1.z.string().min(1),
    JWT_SECRET: v3_1.z.string().min(32),
    JWT_EXPIRES_IN: v3_1.z.string().default('7d'),
    // Accept both comma-separated string and array formats
    CORS_ORIGINS: v3_1.z.union([
        v3_1.z.string().transform(str => str.split(',').map(s => s.trim())),
        v3_1.z.array(v3_1.z.string()),
    ]),
    LOG_LEVEL: v3_1.z.enum(['debug', 'info', 'warn', 'error']).default('info'),
    RATE_LIMIT_MAX: v3_1.z.union([
        v3_1.z.string().transform(Number),
        v3_1.z.number(),
    ]).default(100),
});
// Cache for parsed config to avoid re-parsing
let cachedConfig = null;
/**
 * Get validated configuration
 * @param env - Optional environment object (for Workers) or uses process.env (for Node)
 */
function getConfig(env) {
    const runtime = getRuntime();
    // Ensures Workers get fresh config per request, Node.js caches
    if (runtime == "workers") {
        return configSchema.parse(env);
    }
    if (cachedConfig) {
        return cachedConfig;
    }
    const parsed = configSchema.parse(typeof process !== 'undefined' ? process.env : {});
    cachedConfig = parsed;
    return parsed;
}
// Helper function to get runtime type
function getRuntime() {
    return typeof process !== 'undefined' && process.versions?.node
        ? 'node'
        : 'workers';
}
// Convenience helpers (for Node.js usage)
const isDevelopment = () => getConfig().NODE_ENV === 'development';
exports.isDevelopment = isDevelopment;
const isProduction = () => getConfig().NODE_ENV === 'production';
exports.isProduction = isProduction;
const isStaging = () => getConfig().NODE_ENV === 'staging';
exports.isStaging = isStaging;
// For backward compatibility with Node.js usage
exports.config = typeof process !== 'undefined' ? getConfig() : null;
//# sourceMappingURL=index.js.map