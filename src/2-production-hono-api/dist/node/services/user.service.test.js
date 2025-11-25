"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const vitest_1 = require("vitest");
const user_service_js_1 = require("./user.service.js");
const error_middleware_js_1 = require("../middleware/error.middleware.js");
(0, vitest_1.describe)('UserService', () => {
    let userService;
    (0, vitest_1.beforeEach)(() => {
        userService = new user_service_js_1.UserService();
    });
    (0, vitest_1.describe)('createUser', () => {
        (0, vitest_1.it)('should create a new user', async () => {
            const input = {
                email: 'test@example.com',
                password: 'password123',
                firstName: 'John',
                lastName: 'Doe',
                role: 'user',
            };
            const user = await userService.createUser(input);
            (0, vitest_1.expect)(user).toMatchObject({
                email: input.email,
                firstName: input.firstName,
                lastName: input.lastName,
                role: input.role,
            });
            (0, vitest_1.expect)(user).not.toHaveProperty('password');
            (0, vitest_1.expect)(user.id).toBeDefined();
        });
        (0, vitest_1.it)('should throw ValidationError for duplicate email', async () => {
            const input = {
                email: 'test@example.com',
                password: 'password123',
                firstName: 'John',
                lastName: 'Doe',
                role: 'user',
            };
            await userService.createUser(input);
            await (0, vitest_1.expect)(userService.createUser(input)).rejects.toThrow(error_middleware_js_1.ValidationError);
        });
    });
});
// Integration test example (routes/users.routes.test.ts)
/*
import { describe, it, expect } from 'vitest';
import app from '../app';

describe('User Routes', () => {
  describe('POST /api/v1/users/register', () => {
    it('should register a new user', async () => {
      const res = await app.request('/api/v1/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'test@example.com',
          password: 'password123',
          firstName: 'John',
          lastName: 'Doe',
        }),
      });
      
      expect(res.status).toBe(201);
      const data = await res.json();
      expect(data.success).toBe(true);
      expect(data.data.email).toBe('test@example.com');
    });
    
    it('should return 400 for invalid input', async () => {
      const res = await app.request('/api/v1/users/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          email: 'invalid-email',
          password: '123',
        }),
      });
      
      expect(res.status).toBe(400);
      const data = await res.json();
      expect(data.type).toBe('validation-error');
    });
  });
});
*/ 
//# sourceMappingURL=user.service.test.js.map