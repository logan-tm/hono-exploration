"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateUserSchema = exports.loginSchema = exports.userSchema = void 0;
const v3_1 = require("zod/v3");
// User schema for validation
exports.userSchema = v3_1.z.object({
    email: v3_1.z.string().email(),
    password: v3_1.z.string().min(8).max(100),
    firstName: v3_1.z.string().min(1).max(50),
    lastName: v3_1.z.string().min(1).max(50),
    role: v3_1.z.enum(['user', 'admin']).default('user'),
});
exports.loginSchema = v3_1.z.object({
    email: v3_1.z.string().email(),
    password: v3_1.z.string().min(1),
});
exports.updateUserSchema = exports.userSchema.partial().omit({ password: true });
//# sourceMappingURL=user.model.js.map