"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.authorize = exports.authenticate = void 0;
const jwt_1 = require("hono/jwt");
const index_js_1 = require("../config/index.js");
const error_middleware_js_1 = require("./error.middleware.js");
// Authentication middleware - works with both Node.js and Workers
const authenticate = async (c, next) => {
    // Get config from context env (Workers) or process.env (Node)
    const config = (0, index_js_1.getConfig)(c.env);
    const authHeader = c.req.header('Authorization');
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
        throw new error_middleware_js_1.UnauthorizedError('Missing or invalid authorization header');
    }
    const token = authHeader.substring(7);
    try {
        const payload = await (0, jwt_1.verify)(token, config.JWT_SECRET);
        // Add user data to context
        c.set('userId', payload.userId);
        c.set('userEmail', payload.email);
        c.set('userRole', payload.role);
        await next();
    }
    catch (error) {
        throw new error_middleware_js_1.UnauthorizedError('Invalid or expired token');
    }
};
exports.authenticate = authenticate;
// Authorization middleware factory
const authorize = (...allowedRoles) => {
    return async (c, next) => {
        const userRole = c.get('userRole');
        if (!allowedRoles.includes(userRole)) {
            throw new error_middleware_js_1.ForbiddenError('Insufficient permissions');
        }
        await next();
    };
};
exports.authorize = authorize;
//# sourceMappingURL=auth.middleware.js.map