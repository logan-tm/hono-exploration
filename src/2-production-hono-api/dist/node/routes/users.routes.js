"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.createUserRoutes = createUserRoutes;
const hono_1 = require("hono");
const zod_validator_1 = require("@hono/zod-validator");
const user_service_js_1 = require("../services/user.service.js");
const user_model_js_1 = require("../models/user.model.js");
const auth_middleware_js_1 = require("../middleware/auth.middleware.js");
// Factory function to create routes with proper env binding
function createUserRoutes() {
    const users = new hono_1.Hono();
    // Public routes
    users.post('/register', (0, zod_validator_1.zValidator)('json', user_model_js_1.userSchema), async (c) => {
        const input = c.req.valid('json');
        // Pass env to service for Workers compatibility
        const userService = new user_service_js_1.UserService(c);
        const user = await userService.createUser(input);
        return c.json({
            success: true,
            data: user,
        }, 201);
    });
    users.post('/login', (0, zod_validator_1.zValidator)('json', user_model_js_1.loginSchema), async (c) => {
        const input = c.req.valid('json');
        const userService = new user_service_js_1.UserService(c);
        const result = await userService.authenticateUser(input);
        return c.json({
            success: true,
            data: result,
        });
    });
    // Protected routes
    // users.use('/me/*', authenticate);
    users.get('/me', auth_middleware_js_1.authenticate, async (c) => {
        const userId = c.get('userId');
        const userService = new user_service_js_1.UserService(c);
        const user = await userService.getUserById(userId);
        return c.json({
            success: true,
            data: user,
        });
    });
    users.patch('/me', auth_middleware_js_1.authenticate, (0, zod_validator_1.zValidator)('json', user_model_js_1.updateUserSchema), async (c) => {
        const userId = c.get('userId');
        const input = c.req.valid('json');
        const userService = new user_service_js_1.UserService(c);
        const user = await userService.updateUser(userId, input);
        return c.json({
            success: true,
            data: user,
        });
    });
    users.delete('/me', auth_middleware_js_1.authenticate, async (c) => {
        const userId = c.get('userId');
        const userService = new user_service_js_1.UserService(c);
        await userService.deleteUser(userId);
        return c.json({
            success: true,
            message: 'User deleted successfully',
        });
    });
    // Admin-only routes
    users.use('/admin/*', auth_middleware_js_1.authenticate, (0, auth_middleware_js_1.authorize)('admin'));
    users.get('/admin/:id', async (c) => {
        const id = c.req.param('id');
        const userService = new user_service_js_1.UserService(c);
        const user = await userService.getUserById(id);
        return c.json({
            success: true,
            data: user,
        });
    });
    return users;
}
// For Node.js - create and export directly
exports.default = createUserRoutes();
//# sourceMappingURL=users.routes.js.map