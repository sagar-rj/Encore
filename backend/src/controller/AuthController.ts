import type { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import { prisma } from '../lib/prisma.ts';
import { createToken } from '../lib/token.ts';
import { clearAuthCookie, setAuthCookie } from '../lib/authCookie.ts';
import { HttpError } from '../lib/http.ts';
import { isNonEmptyString, isValidEmail } from '../lib/validation.ts';
import { isPrismaError } from '../lib/prismaErrors.ts';

export const register = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { email, password, name } = req.body ?? {};
        if (!isValidEmail(email) || !isNonEmptyString(password) || !isNonEmptyString(name)) {
            throw new HttpError(400, 'A valid email, password, and name are required');
        }
        if (password.length < 8) {
            throw new HttpError(400, 'Password must be at least 8 characters long');
        }

        const normalizedEmail = email.trim().toLowerCase();
        const existing = await prisma.user.findUnique({ where: { email: normalizedEmail } });
        if (existing) throw new HttpError(409, 'Email already registered');

        const user = await prisma.user.create({
            data: {
                email: normalizedEmail,
                password: await bcrypt.hash(password, 10),
                name: name.trim(),
            },
        });

        setAuthCookie(res, createToken({ userId: user.id, role: user.role }));
        res.status(201).json({
            user: { id: user.id, email: user.email, name: user.name, role: user.role },
        });
    } catch (error) {
        if (isPrismaError(error, 'P2002')) {
            next(new HttpError(409, 'Email already registered'));
            return;
        }
        next(error);
    }
};

export const login = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
    try {
        const { email, password } = req.body ?? {};
        if (!isValidEmail(email) || !isNonEmptyString(password)) {
            throw new HttpError(400, 'A valid email and password are required');
        }

        const user = await prisma.user.findUnique({
            where: { email: email.trim().toLowerCase() },
        });
        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw new HttpError(401, 'Invalid credentials');
        }

        setAuthCookie(res, createToken({ userId: user.id, role: user.role }));
        res.json({
            user: { id: user.id, email: user.email, name: user.name, role: user.role },
        });
    } catch (error) {
        next(error);
    }
};

export const logout = (_req: Request, res: Response): void => {
    clearAuthCookie(res);
    res.status(204).send();
};
