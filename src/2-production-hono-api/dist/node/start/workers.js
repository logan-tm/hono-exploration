"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const app_js_1 = require("../app.js");
// Create app instance
const app = (0, app_js_1.createApp)();
// Export for Cloudflare Workers
// The env parameter will contain all environment variables and bindings
exports.default = {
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
//# sourceMappingURL=workers.js.map