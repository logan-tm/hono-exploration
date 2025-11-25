"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.devLogger = exports.logger = void 0;
const logger_1 = require("hono/logger");
// Custom structured logger
const logger = async (c, next) => {
    const start = Date.now();
    const requestId = crypto.randomUUID();
    // Add request ID to context
    c.set('requestId', requestId);
    await next();
    const duration = Date.now() - start;
    // Structured log output
    const logEntry = {
        timestamp: new Date().toISOString(),
        requestId,
        method: c.req.method,
        path: c.req.path,
        status: c.res.status,
        duration: `${duration}ms`,
        userAgent: c.req.header('user-agent'),
        ip: c.req.header('cf-connecting-ip') || c.req.header('x-forwarded-for'),
    };
    console.log(JSON.stringify(logEntry));
};
exports.logger = logger;
// For simple development logging, use Hono's built-in logger
exports.devLogger = (0, logger_1.logger)();
//# sourceMappingURL=logger.middleware.js.map