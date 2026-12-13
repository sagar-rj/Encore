export const isPositiveInteger = (value: unknown): boolean => {
    if (typeof value === 'number') return Number.isSafeInteger(value) && value >= 1;
    return (
        typeof value === 'string' &&
        /^[1-9]\d*$/.test(value) &&
        Number.isSafeInteger(Number(value))
    );
};

export const isNonNegativeMoney = (value: unknown): boolean => {
    const text = typeof value === 'number' ? String(value) : value;
    if (typeof text !== 'string' || !/^\d+(?:\.\d{1,2})?$/.test(text)) return false;
    return Number.isFinite(Number(text)) && Number(text) <= 99_999_999.99;
};

export const isValidDate = (value: unknown): boolean => {
    if (value instanceof Date) return Number.isFinite(value.getTime());
    return (
        typeof value === 'string' &&
        value.trim().length > 0 &&
        Number.isFinite(new Date(value).getTime())
    );
};

export const isNonEmptyString = (value: unknown): value is string =>
    typeof value === 'string' && value.trim().length > 0;

export const isValidEmail = (value: unknown): value is string =>
    typeof value === 'string' &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
