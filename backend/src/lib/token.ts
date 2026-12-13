import 'dotenv/config';
import jwt from 'jsonwebtoken';
import { HttpError } from './http.ts';

export interface AuthUser {
    userId: string;
    role: 'USER' | 'ADMIN';
}

const getSecret = (): string => {
    const secret = process.env.JWT_SECRET;
    if (!secret) throw new Error('JWT_SECRET must be configured');
    return secret;
};

export const assertJwtSecretConfigured = (): void => {
    getSecret();
};

export const createToken = (user: AuthUser): string =>
    jwt.sign(user, getSecret(), { expiresIn: '24h' });

export const verifyToken = (token: string): AuthUser => {
    try {
        const decoded = jwt.verify(token, getSecret());
        if (
            typeof decoded === 'string' ||
            typeof decoded.userId !== 'string' ||
            (decoded.role !== 'USER' && decoded.role !== 'ADMIN')
        ) {
            throw new HttpError(401, 'Unauthorized: Invalid or expired token');
        }
        return { userId: decoded.userId, role: decoded.role };
    } catch (error) {
        if (error instanceof HttpError) throw error;
        throw new HttpError(401, 'Unauthorized: Invalid or expired token');
    }
};
