import type { CreateUserInput, LoginInput, UpdateUserInput, User } from '../models/user.model.js';
import { Context } from 'hono';
export declare class UserService {
    private env?;
    constructor(honoContext?: Context);
    createUser(input: CreateUserInput): Promise<Omit<User, 'password'>>;
    authenticateUser(input: LoginInput): Promise<{
        user: Omit<User, 'password'>;
        token: string;
    }>;
    getUserById(id: string): Promise<Omit<User, 'password'>>;
    updateUser(id: string, input: UpdateUserInput): Promise<Omit<User, 'password'>>;
    deleteUser(id: string): Promise<void>;
    private hashPassword;
    private verifyPassword;
}
//# sourceMappingURL=user.service.d.ts.map