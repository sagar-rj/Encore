import type { Request, Response, NextFunction } from 'express';
import { HttpError } from '../lib/http.ts';
import { verifyToken } from '../lib/token.ts';
import { AUTH_COOKIE_NAME } from '../lib/authCookie.ts';

declare global {
    namespace Express {
        interface Request {
            user?: import('../lib/token.ts').AuthUser;
        }
    }
}

export const authenticate = (req: Request, _res: Response, next: NextFunction): void => {
    const token = req.cookies?.[AUTH_COOKIE_NAME];
    if (typeof token !== 'string') {
        next(new HttpError(401, 'Unauthorized: Missing or invalid token'));
        return;
    }

    try {
        req.user = verifyToken(token);
        next();
    } catch (error) {
        next(error);
    }
};

export const requireAdmin = (req: Request, _res: Response, next: NextFunction): void => {
    if (req.user?.role !== 'ADMIN') {
        next(new HttpError(403, 'Forbidden: Admin access required'));
        return;
    }
    next();
};
