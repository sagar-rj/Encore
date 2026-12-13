import assert from 'node:assert/strict';
import test from 'node:test';
import { assertCanBook, assertCanCancel } from '../src/lib/bookingRules.ts';
import { HttpError } from '../src/lib/http.ts';

const now = new Date('2030-01-01T10:00:00.000Z');

test('booking allows only future events with enough seats', () => {
    assert.doesNotThrow(() =>
        assertCanBook({ date: new Date('2030-01-01T10:00:01.000Z'), availableSeats: 2 }, 2, now),
    );
    assert.throws(
        () => assertCanBook({ date: now, availableSeats: 10 }, 1, now),
        (error: unknown) => error instanceof HttpError && error.status === 400,
    );
    assert.throws(
        () =>
            assertCanBook(
                { date: new Date('2030-01-01T11:00:00.000Z'), availableSeats: 1 },
                2,
                now,
            ),
        (error: unknown) => error instanceof HttpError && error.status === 400,
    );
});

test('cancellation is limited to the owner before the event starts and only once', () => {
    const futureConfirmed = {
        userId: 'user-1',
        status: 'CONFIRMED' as const,
        eventDate: new Date('2030-01-01T10:00:01.000Z'),
    };
    assert.doesNotThrow(() => assertCanCancel(futureConfirmed, 'user-1', now));
    assert.throws(
        () => assertCanCancel(futureConfirmed, 'user-2', now),
        (error: unknown) => error instanceof HttpError && error.status === 403,
    );
    assert.throws(
        () => assertCanCancel({ ...futureConfirmed, status: 'CANCELLED' }, 'user-1', now),
        (error: unknown) => error instanceof HttpError && error.status === 400,
    );
    assert.throws(
        () => assertCanCancel({ ...futureConfirmed, eventDate: now }, 'user-1', now),
        (error: unknown) => error instanceof HttpError && error.status === 400,
    );
});
