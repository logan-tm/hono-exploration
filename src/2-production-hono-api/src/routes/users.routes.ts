import { Hono } from 'hono';
import { zValidator } from '@hono/zod-validator';
import { UserService } from '../services/user.service.js';
import { userSchema, loginSchema, updateUserSchema } from '../models/user.model.js';
import { authenticate, authorize } from '../middleware/auth.middleware.js';

// Factory function to create routes with proper env binding
export function createUserRoutes() {
  const users = new Hono();
  
  // Public routes
  users.post('/register', zValidator('json', userSchema), async (c) => {
    const input = c.req.valid('json');
    // Pass env to service for Workers compatibility
    const userService = new UserService(c);
    const user = await userService.createUser(input);
    
    return c.json({
      success: true,
      data: user,
    }, 201);
  });
  
  users.post('/login', zValidator('json', loginSchema), async (c) => {
    const input = c.req.valid('json');
    const userService = new UserService(c);
    const result = await userService.authenticateUser(input);
    
    return c.json({
      success: true,
      data: result,
    });
  });
  
  // Protected routes
  // users.use('/me/*', authenticate);
  
  users.get('/me', authenticate, async (c) => {
    const userId = c.get('userId') as string;
    const userService = new UserService(c);
    const user = await userService.getUserById(userId);
    
    return c.json({
      success: true,
      data: user,
    });
  });
  
  users.patch('/me', authenticate, zValidator('json', updateUserSchema), async (c) => {
    const userId = c.get('userId') as string;
    const input = c.req.valid('json');
    const userService = new UserService(c);
    const user = await userService.updateUser(userId, input);
    
    return c.json({
      success: true,
      data: user,
    });
  });
  
  users.delete('/me', authenticate, async (c) => {
    const userId = c.get('userId') as string;
    const userService = new UserService(c);
    await userService.deleteUser(userId);
    
    return c.json({
      success: true,
      message: 'User deleted successfully',
    });
  });
  
  // Admin-only routes
  users.use('/admin/*', authenticate, authorize('admin'));
  
  users.get('/admin/:id', async (c) => {
    const id = c.req.param('id');
    const userService = new UserService(c);
    const user = await userService.getUserById(id);
    
    return c.json({
      success: true,
      data: user,
    });
  });
  
  return users;
}

// For Node.js - create and export directly
export default createUserRoutes();