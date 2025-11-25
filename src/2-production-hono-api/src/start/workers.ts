import { createApp } from '../app.js';

const app = createApp();

export default {
  fetch: app.fetch,
};

// Optional: Add scheduled tasks, durable objects, etc.
// export default {
//   fetch: app.fetch,
  
//   // Example: Scheduled task
//   async scheduled(event: ScheduledEvent, env: Env, ctx: ExecutionContext) {
//     // Run scheduled tasks
//   },
// };