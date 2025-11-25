import { Context } from 'hono';
import { HTTPException } from 'hono/http-exception';
import { ContentfulStatusCode } from 'hono/utils/http-status';
import { ZodError } from 'zod';

// Standard error response format (RFC 7807)
interface ProblemDetails {
  type: string;
  title: string;
  status: number;
  detail: string;
  instance: string;
  requestId?: string;
  errors?: Record<string, string[]>;
}

// Custom application errors
export class AppError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public type: string = 'about:blank'
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export class ValidationError extends AppError {
  constructor(message: string, public errors: Record<string, string[]>) {
    super(400, message, 'validation-error');
    this.name = 'ValidationError';
  }
}

export class UnauthorizedError extends AppError {
  constructor(message: string = 'Unauthorized') {
    super(401, message, 'unauthorized');
    this.name = 'UnauthorizedError';
  }
}

export class ForbiddenError extends AppError {
  constructor(message: string = 'Forbidden') {
    super(403, message, 'forbidden');
    this.name = 'ForbiddenError';
  }
}

export class NotFoundError extends AppError {
  constructor(message: string = 'Resource not found') {
    super(404, message, 'not-found');
    this.name = 'NotFoundError';
  }
}

// Error handler middleware
export const errorHandler = async (err: Error, c: Context) => {
  const requestId = c.get('requestId') as string;
  
  // Log error with context
  console.error(JSON.stringify({
    timestamp: new Date().toISOString(),
    requestId,
    error: err.name,
    message: err.message,
    stack: err.stack,
  }));
  
  // Handle Zod validation errors
  if (err instanceof ZodError) {
    const errors: Record<string, string[]> = {};
    err.issues.forEach(e => {
      const path = e.path.join('.');
      if (!errors[path]) errors[path] = [];
      errors[path].push(e.message);
    });
    
    const problem: ProblemDetails = {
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
  if (err instanceof HTTPException) {
    const problem: ProblemDetails = {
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
    const problem: ProblemDetails = {
      type: err.type,
      title: 'Validation Error',
      status: err.statusCode,
      detail: err.message,
      instance: c.req.path,
      requestId,
      errors: err.errors,
    };
    
    return c.json(problem, err.statusCode as ContentfulStatusCode);
  }
  
  if (err instanceof AppError) {
    const problem: ProblemDetails = {
      type: err.type,
      title: err.name,
      status: err.statusCode,
      detail: err.message,
      instance: c.req.path,
      requestId,
    };
    
    return c.json(problem, err.statusCode as ContentfulStatusCode);
  }
  
  // Handle unknown errors
  const problem: ProblemDetails = {
    type: 'internal-error',
    title: 'Internal Server Error',
    status: 500,
    detail: 'An unexpected error occurred',
    instance: c.req.path,
    requestId,
  };
  
  return c.json(problem, 500);
};