"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.errorHandler = exports.NotFoundError = exports.ForbiddenError = exports.UnauthorizedError = exports.ValidationError = exports.AppError = void 0;
const http_exception_1 = require("hono/http-exception");
const zod_1 = require("zod");
// Custom application errors
class AppError extends Error {
    statusCode;
    type;
    constructor(statusCode, message, type = 'about:blank') {
        super(message);
        this.statusCode = statusCode;
        this.type = type;
        this.name = 'AppError';
    }
}
exports.AppError = AppError;
class ValidationError extends AppError {
    errors;
    constructor(message, errors) {
        super(400, message, 'validation-error');
        this.errors = errors;
        this.name = 'ValidationError';
    }
}
exports.ValidationError = ValidationError;
class UnauthorizedError extends AppError {
    constructor(message = 'Unauthorized') {
        super(401, message, 'unauthorized');
        this.name = 'UnauthorizedError';
    }
}
exports.UnauthorizedError = UnauthorizedError;
class ForbiddenError extends AppError {
    constructor(message = 'Forbidden') {
        super(403, message, 'forbidden');
        this.name = 'ForbiddenError';
    }
}
exports.ForbiddenError = ForbiddenError;
class NotFoundError extends AppError {
    constructor(message = 'Resource not found') {
        super(404, message, 'not-found');
        this.name = 'NotFoundError';
    }
}
exports.NotFoundError = NotFoundError;
// Error handler middleware
const errorHandler = async (err, c) => {
    const requestId = c.get('requestId');
    // Log error with context
    console.error(JSON.stringify({
        timestamp: new Date().toISOString(),
        requestId,
        error: err.name,
        message: err.message,
        stack: err.stack,
    }));
    // Handle Zod validation errors
    if (err instanceof zod_1.ZodError) {
        const errors = {};
        err.issues.forEach(e => {
            const path = e.path.join('.');
            if (!errors[path])
                errors[path] = [];
            errors[path].push(e.message);
        });
        const problem = {
            type: 'validation-error',
            title: 'Validation Error',
            status: 400,
            detail: 'Request validation failed',
            instance: c.req.path,
            requestId,
            errors,
        };
        return c.json(problem, 400);
    }
    // Handle HTTP exceptions
    if (err instanceof http_exception_1.HTTPException) {
        const problem = {
            type: 'about:blank',
            title: 'HTTP Error',
            status: err.status,
            detail: err.message,
            instance: c.req.path,
            requestId,
        };
        return c.json(problem, err.status);
    }
    // Handle custom app errors
    if (err instanceof ValidationError) {
        const problem = {
            type: err.type,
            title: 'Validation Error',
            status: err.statusCode,
            detail: err.message,
            instance: c.req.path,
            requestId,
            errors: err.errors,
        };
        return c.json(problem, err.statusCode);
    }
    if (err instanceof AppError) {
        const problem = {
            type: err.type,
            title: err.name,
            status: err.statusCode,
            detail: err.message,
            instance: c.req.path,
            requestId,
        };
        return c.json(problem, err.statusCode);
    }
    // Handle unknown errors
    const problem = {
        type: 'internal-error',
        title: 'Internal Server Error',
        status: 500,
        detail: 'An unexpected error occurred',
        instance: c.req.path,
        requestId,
    };
    return c.json(problem, 500);
};
exports.errorHandler = errorHandler;
//# sourceMappingURL=error.middleware.js.map