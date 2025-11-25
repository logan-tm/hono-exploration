import { Hono } from 'hono';
import { prettyJSON } from 'hono/pretty-json';
import { secureHeaders } from 'hono/secure-headers';
import { getCorsConfig } from './config/cors.config.js';
import { logger, devLogger } from './middleware/logger.middleware.js';
import { errorHandler } from './middleware/error.middleware.js';
import { getConfig, getRuntime } from './config/index.js';
import { createUserRoutes } from './routes/users.routes.js';
import type { Env } from './config/index.js';

// Type for Cloudflare Workers environment bindings
export type WorkerEnv = {
  Bindings: Env;
};

// Create app factory to handle both Node.js and Workers
export function createApp() {
  const app = new Hono<WorkerEnv>();
  
  // Middleware that adapts to runtime
  app.use('*', async (c, next) => {
    const runtime = getRuntime();
    console.log("Runtime:", runtime);
    // const config = getConfig(c.env);
    
    // Apply CORS
    const cors = getCorsConfig(c.env);
    await cors(c, next);
  });
  
  app.use('*', secureHeaders());
  
  // Use appropriate logger based on environment
  app.use('*', async (c, next) => {
    const config = getConfig(c.env);
    const loggerMiddleware = config.NODE_ENV === 'development' ? devLogger : logger;
    await loggerMiddleware(c, next);
  });
  
  app.use('*', prettyJSON());
  
  // Health check
  app.get('/health', (c) => {
    const runtime = getRuntime();
    return c.json({
      status: 'healthy',
      runtime,
      timestamp: new Date().toISOString(),
    });
  });
  
  // API versioning
  const api = new Hono<WorkerEnv>();
  
  api.get('/', (c) => {
    return c.json({
      version: '1.0.0',
      endpoints: {
        health: '/health',
        users: '/api/v1/users',
      },
    });
  });
  
  // Mount routes - use factory function for Workers compatibility
  api.route('/users', createUserRoutes());
  
  app.route('/api/v1', api);
  
  // 404 handler
  app.notFound((c) => {
    return c.json({
      type: 'not-found',
      title: 'Not Found',
      status: 404,
      detail: 'The requested resource was not found',
      instance: c.req.path,
    }, 404);
  });
  
  // Error handler (must be last)
  app.onError(errorHandler);
  
  return app;
}

// Export default app instance for Node.js
export default createApp();