import { sign } from 'hono/jwt';
import { getConfig, type Env } from '../config/index.js';
import { NotFoundError, UnauthorizedError, ValidationError } from '../middleware/error.middleware.js';
import type { CreateUserInput, LoginInput, UpdateUserInput, User } from '../models/user.model.js';
import { Context } from 'hono';

// This would typically interact with a database
// For example purposes, using a simple in-memory store
const users: Map<string, User> = new Map();

export class UserService {
  // Accept optional env for Workers compatibility
  // If 'env' does not exist for Hono, it will be unknown
  private env?: Env
  constructor(honoContext?: Context) {
    if (honoContext && honoContext.env) this.env = honoContext.env;
  }

  async createUser(input: CreateUserInput): Promise<Omit<User, 'password'>> {
    // Check if user exists
    const existingUser = Array.from(users.values()).find(u => u.email === input.email);
    if (existingUser) {
      throw new ValidationError('User already exists', {
        email: ['Email is already registered'],
      });
    }
    
    // Hash password (in production, use bcrypt or argon2)
    const hashedPassword = await this.hashPassword(input.password);
    
    const user: User = {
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
  
  async authenticateUser(input: LoginInput): Promise<{ user: Omit<User, 'password'>, token: string }> {
    const config = getConfig(this.env);
    const user = Array.from(users.values()).find(u => u.email === input.email);
    
    if (!user) {
      throw new UnauthorizedError('Invalid credentials');
    }
    
    const isValidPassword = await this.verifyPassword(input.password, user.password);
    
    if (!isValidPassword) {
      throw new UnauthorizedError('Invalid credentials');
    }
    
    // Generate JWT token
    const token = await sign(
      {
        userId: user.id,
        email: user.email,
        role: user.role,
        exp: Math.floor(Date.now() / 1000) + (60 * 60 * 24 * 7), // 7 days
      },
      config.JWT_SECRET
    );
    
    const { password, ...userWithoutPassword } = user;
    return { user: userWithoutPassword, token };
  }
  
  async getUserById(id: string): Promise<Omit<User, 'password'>> {
    const user = users.get(id);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }
    
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
  
  async updateUser(id: string, input: UpdateUserInput): Promise<Omit<User, 'password'>> {
    const user = users.get(id);
    
    if (!user) {
      throw new NotFoundError('User not found');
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
  
  async deleteUser(id: string): Promise<void> {
    const user = users.get(id);
    
    if (!user) {
      throw new NotFoundError('User not found');
    }
    
    users.delete(id);
  }
  
  private async hashPassword(password: string): Promise<string> {
    // In production, use bcrypt or argon2
    // TODO: Set up password hashing
    return `hashed_${password}`;
  }
  
  private async verifyPassword(password: string, hash: string): Promise<boolean> {
    // In production, use bcrypt or argon2
    // TODO: Set up password hashing
    return hash === `hashed_${password}`;
  }
}