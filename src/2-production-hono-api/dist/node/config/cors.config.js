"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.corsConfig = void 0;
exports.getCorsConfig = getCorsConfig;
const cors_1 = require("hono/cors");
const index_js_1 = require("./index.js");
/**
 * CORS middleware factory that works with both Node.js and Workers
 * For Workers: Pass env from context
 * For Node.js: Will use process.env automatically
 */
function getCorsConfig(env) {
    const config = (0, index_js_1.getConfig)(env);
    return (0, cors_1.cors)({
        origin: config.NODE_ENV === 'development'
            ? '*'
            : config.CORS_ORIGINS,
        allowMethods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
        allowHeaders: ['Content-Type', 'Authorization'],
        exposeHeaders: ['Content-Length', 'X-Request-Id'],
        maxAge: 600,
        credentials: true,
    });
}
// For Node.js convenience (static CORS config)
exports.corsConfig = getCorsConfig();
//# sourceMappingURL=cors.config.js.map