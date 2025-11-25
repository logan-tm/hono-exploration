import { Context, Next, MiddlewareHandler } from 'hono';
import { verify } from 'hono/jwt';
import { getConfig } from '../config/index.js';
import { ForbiddenError, UnauthorizedError } from './error.middleware.js';

export interface JWTPayload {
  userId: string;
  email: string;
  role: string;
  iat: number;
  exp: number;
}

type Env = {
  Variables: {
    userId: string;
    userEmail: string;
    userRole: string;
  }
}

// Authentication middleware - works with both Node.js and Workers
export const authenticate: MiddlewareHandler<Env> = async (c: Context, next: Next) => {
  // Get config from context env (Workers) or process.env (Node)
  const config = getConfig(c.env);

  const authHeader = c.req.header('Authorization');
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    throw new UnauthorizedError('Missing or invalid authorization header');
  }
  
  const token = authHeader.substring(7);
  
  try {
    const payload = await verify(token, config.JWT_SECRET);
    
    // Add user data to context
    c.set('userId', payload.userId);
    c.set('userEmail', payload.email);
    c.set('userRole', payload.role);
    
    await next();
  } catch (error) {
    throw new UnauthorizedError('Invalid or expired token');
  }
};

// Authorization middleware factory
export const authorize = (...allowedRoles: string[]): MiddlewareHandler => {
  return async (c: Context, next: Next) => {
    const userRole = c.get('userRole') as string;
    
    if (!allowedRoles.includes(userRole)) {
      throw new ForbiddenError('Insufficient permissions');
    }
    
    await next();
  };
};