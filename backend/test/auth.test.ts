import assert from 'node:assert/strict';
import test from 'node:test';
import type { NextFunction, Request, Response } from 'express';
import { AUTH_COOKIE_NAME, clearAuthCookie, setAuthCookie } from '../src/lib/authCookie.ts';
import { createToken } from '../src/lib/token.ts';
import { authenticate } from '../src/middleware/auth.ts';

test('auth cookie is HTTP-only and restricted to the current site', () => {
    const previousNodeEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';
    let cookieName = '';
    let cookieToken = '';
    let cookieOptions: Record<string, unknown> | undefined;
    const response = {
        cookie(name: string, token: string, options: Record<string, unknown>) {
            cookieName = name;
            cookieToken = token;
            cookieOptions = options;
            return this;
        },
    } as unknown as Response;

    try {
        setAuthCookie(response, 'signed-token');
    } finally {
        if (previousNodeEnv === undefined) delete process.env.NODE_ENV;
        else process.env.NODE_ENV = previousNodeEnv;
    }

    assert.equal(cookieName, AUTH_COOKIE_NAME);
    assert.equal(cookieToken, 'signed-token');
    assert.equal(cookieOptions?.httpOnly, true);
    assert.equal(cookieOptions?.secure, true);
    assert.equal(cookieOptions?.sameSite, 'strict');
    assert.equal(cookieOptions?.path, '/');
    assert.equal(cookieOptions?.maxAge, 24 * 60 * 60 * 1000);
});

test('logout clears the auth cookie using the same cookie scope', () => {
    const previousNodeEnv = process.env.NODE_ENV;
    process.env.NODE_ENV = 'production';
    let cookieName = '';
    let cookieOptions: Record<string, unknown> | undefined;
    const response = {
        clearCookie(name: string, options: Record<string, unknown>) {
            cookieName = name;
            cookieOptions = options;
            return this;
        },
    } as unknown as Response;

    try {
        clearAuthCookie(response);
    } finally {
        if (previousNodeEnv === undefined) delete process.env.NODE_ENV;
        else process.env.NODE_ENV = previousNodeEnv;
    }

    assert.equal(cookieName, AUTH_COOKIE_NAME);
    assert.equal(cookieOptions?.httpOnly, true);
    assert.equal(cookieOptions?.secure, true);
    assert.equal(cookieOptions?.sameSite, 'strict');
    assert.equal(cookieOptions?.path, '/');
    assert.equal(cookieOptions?.maxAge, undefined);
});

test('authentication verifies the token from the auth cookie', () => {
    const previousSecret = process.env.JWT_SECRET;
    process.env.JWT_SECRET = 'test-secret';
    const request = {
        cookies: {
            [AUTH_COOKIE_NAME]: createToken({ userId: 'user-1', role: 'USER' }),
        },
    } as Request;
    let receivedError: unknown;
    const next = ((error?: unknown) => {
        receivedError = error;
    }) as NextFunction;

    try {
        authenticate(request, {} as Response, next);
    } finally {
        if (previousSecret === undefined) delete process.env.JWT_SECRET;
        else process.env.JWT_SECRET = previousSecret;
    }

    assert.equal(receivedError, undefined);
    assert.deepEqual(request.user, { userId: 'user-1', role: 'USER' });
});
