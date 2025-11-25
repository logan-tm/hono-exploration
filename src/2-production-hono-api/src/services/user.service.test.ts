import { describe, it, expect, beforeEach } from 'vitest';
import { UserService } from './user.service.js';
import { ValidationError, UnauthorizedError } from '../middleware/error.middleware.js';

describe('UserService', () => {
  let userService: UserService;
  
  beforeEach(() => {
    userService = new UserService();
  });
  
  describe('createUser', () => {
    it('should create a new user', async () => {
      const input = {
        email: 'test@example.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe',
        role: 'user' as const,
      };
      
      const user = await userService.createUser(input);
      
      expect(user).toMatchObject({
        email: input.email,
        firstName: input.firstName,
        lastName: input.lastName,
        role: input.role,
      });
      expect(user).not.toHaveProperty('password');
      expect(user.id).toBeDefined();
    });
    
    it('should throw ValidationError for duplicate email', async () => {
      const input = {
        email: 'test@example.com',
        password: 'password123',
        firstName: 'John',
        lastName: 'Doe',
        role: 'user' as const,
      };
      
      await userService.createUser(input);
      
      await expect(userService.createUser(input)).rejects.toThrow(ValidationError);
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