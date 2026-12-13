import type { ErrorRequestHandler } from 'express';

export class HttpError extends Error {
    public readonly status: number;

    constructor(
        status: number,
        message: string,
    ) {
        super(message);
        this.name = 'HttpError';
        this.status = status;
    }
}

export const errorHandler: ErrorRequestHandler = (error: unknown, _req, res, _next) => {
    if (
        typeof error === 'object' &&
        error !== null &&
        'type' in error &&
        error.type === 'entity.parse.failed'
    ) {
        res.status(400).json({ error: 'Request body must be valid JSON' });
        return;
    }

    if (error instanceof HttpError) {
        res.status(error.status).json({ error: error.message });
        return;
    }

    console.error(error);
    res.status(500).json({ error: 'An unexpected error occurred' });
};
