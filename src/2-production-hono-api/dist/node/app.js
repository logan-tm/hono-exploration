"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createApp = createApp;
const hono_1 = require("hono");
const pretty_json_1 = require("hono/pretty-json");
const secure_headers_1 = require("hono/secure-headers");
const cors_config_js_1 = require("./config/cors.config.js");
const logger_middleware_js_1 = require("./middleware/logger.middleware.js");
const error_middleware_js_1 = require("./middleware/error.middleware.js");
const index_js_1 = require("./config/index.js");
const users_routes_js_1 = require("./routes/users.routes.js");
// Create app factory to handle both Node.js and Workers
function createApp() {
    const app = new hono_1.Hono();
    // Middleware that adapts to runtime
    app.use('*', async (c, next) => {
        const runtime = (0, index_js_1.getRuntime)();
        console.log("Runtime:", runtime);
        // const config = getConfig(c.env);
        // Apply CORS
        const cors = (0, cors_config_js_1.getCorsConfig)(c.env);
        await cors(c, next);
    });
    app.use('*', (0, secure_headers_1.secureHeaders)());
    // Use appropriate logger based on environment
    app.use('*', async (c, next) => {
        const config = (0, index_js_1.getConfig)(c.env);
        const loggerMiddleware = config.NODE_ENV === 'development' ? logger_middleware_js_1.devLogger : logger_middleware_js_1.logger;
        await loggerMiddleware(c, next);
    });
    app.use('*', (0, pretty_json_1.prettyJSON)());
    // Health check
    app.get('/health', (c) => {
        const runtime = (0, index_js_1.getRuntime)();
        return c.json({
            status: 'healthy',
            runtime,
            timestamp: new Date().toISOString(),
        });
    });
    // API versioning
    const api = new hono_1.Hono();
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
    api.route('/users', (0, users_routes_js_1.createUserRoutes)());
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
    app.onError(error_middleware_js_1.errorHandler);
    return app;
}
// Export default app instance for Node.js
exports.default = createApp();
//# sourceMappingURL=app.js.map