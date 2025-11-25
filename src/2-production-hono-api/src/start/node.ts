import { serve } from '@hono/node-server';
import { createApp } from '../app.js';
import { getConfig } from '../config/index.js';

// Get configuration (uses process.env)
const config = getConfig();
const port = parseInt(config.PORT || '3000');

// Create app instance
const app = createApp();

console.log(`Server starting in ${config.NODE_ENV} mode`);
console.log(`Server is running on http://localhost:${port}`);

serve({
  fetch: app.fetch,
  port,
});