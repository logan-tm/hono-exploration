"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const node_server_1 = require("@hono/node-server");
const app_js_1 = require("../app.js");
const index_js_1 = require("../config/index.js");
// Get configuration (uses process.env)
const config = (0, index_js_1.getConfig)();
const port = parseInt(config.PORT || '3000');
// Create app instance
const app = (0, app_js_1.createApp)();
console.log(`Server starting in ${config.NODE_ENV} mode`);
console.log(`Server is running on http://localhost:${port}`);
(0, node_server_1.serve)({
    fetch: app.fetch,
    port,
});
//# sourceMappingURL=node.js.map