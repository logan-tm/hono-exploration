"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const jwt_1 = require("hono/jwt");
const index_js_1 = require("../config/index.js");
const error_middleware_js_1 = require("../middleware/error.middleware.js");
// This would typically interact with a database
// For example purposes, using a simple in-memory store
const users = new Map();
class UserService {
    // Accept optional env for Workers compatibility
    // If 'env' does not exist for Hono, it will be unknown
    env;
    constructor(honoContext) {
        if (honoContext && honoContext.env)
            this.env = honoContext.env;
    }
    async createUser(input) {
        // Check if user exists
        const existingUser = Array.from(users.values()).find(u => u.email === input.email);
        if (existingUser) {
            throw new error_middleware_js_1.ValidationError('User already exists', {
                email: ['Email is already registered'],
            });
        }
        // Hash password (in production, use bcrypt or argon2)
        const hashedPassword = await this.hashPassword(input.password);
        const user = {
            id: crypto.randomUUID(),
            ...input,
            password: hashedPassword,
            createdAt: new Date(),
            updatedAt: new Date(),
        };
        users.set(user.id, user);
        // Return user without password
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
    async authenticateUser(input) {
        const config = (0, index_js_1.getConfig)(this.env);
        const user = Array.from(users.values()).find(u => u.email === input.email);
        if (!user) {
            throw new error_middleware_js_1.UnauthorizedError('Invalid credentials');
        }
        const isValidPassword = await this.verifyPassword(input.password, user.password);
        if (!isValidPassword) {
            throw new error_middleware_js_1.UnauthorizedError('Invalid credentials');
        }
        // Generate JWT token
        const token = await (0, jwt_1.sign)({
            userId: user.id,
            email: user.email,
            role: user.role,
            exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24 * 7), // 7 days
        }, config.JWT_SECRET);
        const { password, ...userWithoutPassword } = user;
        return { user: userWithoutPassword, token };
    }
    async getUserById(id) {
        const user = users.get(id);
        if (!user) {
            throw new error_middleware_js_1.NotFoundError('User not found');
        }
        const { password, ...userWithoutPassword } = user;
        return userWithoutPassword;
    }
    async updateUser(id, input) {
        const user = users.get(id);
        if (!user) {
            throw new error_middleware_js_1.NotFoundError('User not found');
        }
        const updatedUser = {
            ...user,
            ...input,
            updatedAt: new Date(),
        };
        users.set(id, updatedUser);
        const { password, ...userWithoutPassword } = updatedUser;
        return userWithoutPassword;
    }
    async deleteUser(id) {
        const user = users.get(id);
        if (!user) {
            throw new error_middleware_js_1.NotFoundError('User not found');
        }
        users.delete(id);
    }
    async hashPassword(password) {
        // In production, use bcrypt or argon2
        // TODO: Set up password hashing
        return `hashed_${password}`;
    }
    async verifyPassword(password, hash) {
        // In production, use bcrypt or argon2
        // TODO: Set up password hashing
        return hash === `hashed_${password}`;
    }
}
exports.UserService = UserService;
//# sourceMappingURL=user.service.js.map