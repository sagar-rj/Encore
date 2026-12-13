import assert from 'node:assert/strict';
import test from 'node:test';
import type { NextFunction, Request, Response } from 'express';
import { errorHandler } from '../src/lib/http.ts';

test('malformed JSON receives a clear 400 response', () => {
    let responseStatus = 0;
    let responseBody: unknown;
    const response = {
        status(status: number) {
            responseStatus = status;
            return this;
        },
        json(body: unknown) {
            responseBody = body;
            return this;
        },
    } as Response;

    errorHandler(
        { type: 'entity.parse.failed', status: 400 },
        {} as Request,
        response,
        (() => undefined) as NextFunction,
    );

    assert.equal(responseStatus, 400);
    assert.deepEqual(responseBody, { error: 'Request body must be valid JSON' });
});
