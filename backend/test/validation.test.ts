import assert from 'node:assert/strict';
import test from 'node:test';
import { isNonNegativeMoney, isPositiveInteger, isValidDate } from '../src/lib/validation.ts';

test('ticket counts accept only whole numbers of at least one', () => {
    assert.equal(isPositiveInteger(1), true);
    assert.equal(isPositiveInteger('2'), true);
    assert.equal(isPositiveInteger(0), false);
    assert.equal(isPositiveInteger(1.5), false);
    assert.equal(isPositiveInteger('2tickets'), false);
});

test('prices accept finite non-negative numbers', () => {
    assert.equal(isNonNegativeMoney(0), true);
    assert.equal(isNonNegativeMoney('19.99'), true);
    assert.equal(isNonNegativeMoney(-1), false);
    assert.equal(isNonNegativeMoney('free'), false);
});

test('date validation rejects invalid date strings', () => {
    assert.equal(isValidDate('2030-01-01T10:00:00.000Z'), true);
    assert.equal(isValidDate('not-a-date'), false);
    assert.equal(isValidDate(''), false);
});
