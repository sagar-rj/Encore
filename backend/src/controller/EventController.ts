import type { NextFunction, Request, Response } from 'express';
import { Prisma } from '@prisma/client';
import { prisma } from '../lib/prisma.ts';
import { HttpError } from '../lib/http.ts';
import {
    isNonEmptyString,
    isNonNegativeMoney,
    isPositiveInteger,
    isValidDate,
} from '../lib/validation.ts';
import { isPrismaError } from '../lib/prismaErrors.ts';

export const createEvent = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const { eventCode, name, venue, category, date, price, totalSeats } = req.body ?? {};
        if (
            !isNonEmptyString(eventCode) ||
            !isNonEmptyString(name) ||
            !isNonEmptyString(venue) ||
            !isNonEmptyString(category) ||
            !isValidDate(date) ||
            !isNonNegativeMoney(price) ||
            !isPositiveInteger(totalSeats)
        ) {
            throw new HttpError(
                400,
                'Event code, name, venue, category, valid date, non-negative price, and positive totalSeats are required',
            );
        }

        const event = await prisma.event.create({
            data: {
                eventCode: eventCode.trim(),
                name: name.trim(),
                venue: venue.trim(),
                category: category.trim(),
                date: new Date(date),
                price: new Prisma.Decimal(String(price)),
                totalSeats: Number(totalSeats),
                availableSeats: Number(totalSeats),
            },
        });
        res.status(201).json(event);
    } catch (error) {
        if (isPrismaError(error, 'P2002')) {
            next(new HttpError(409, 'Event code already exists'));
            return;
        }
        next(error);
    }
};

export const getUpcomingEvents = async (
    _req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const events = await prisma.event.findMany({
            where: { date: { gt: new Date() } },
            orderBy: { date: 'asc' },
        });
        res.json(events);
    } catch (error) {
        next(error);
    }
};

export const searchEvents = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const { name, venue, category, startDate, endDate, minPrice, maxPrice } = req.query;
        const dateFrom = getQueryString(startDate);
        const dateTo = getQueryString(endDate);
        const min = getQueryString(minPrice);
        const max = getQueryString(maxPrice);

        if ((dateFrom && !isValidDate(dateFrom)) || (dateTo && !isValidDate(dateTo))) {
            throw new HttpError(400, 'Date filters must be valid dates');
        }
        if ((min && !isNonNegativeMoney(min)) || (max && !isNonNegativeMoney(max))) {
            throw new HttpError(400, 'Price filters must be non-negative amounts with at most 2 decimals');
        }
        if (dateFrom && dateTo && new Date(dateFrom) > new Date(dateTo)) {
            throw new HttpError(400, 'startDate must be before or equal to endDate');
        }
        if (min && max && Number(min) > Number(max)) {
            throw new HttpError(400, 'minPrice must be less than or equal to maxPrice');
        }

        const where: Prisma.EventWhereInput = { date: { gt: new Date() } };
        const nameFilter = getQueryString(name);
        const venueFilter = getQueryString(venue);
        const categoryFilter = getQueryString(category);
        if (nameFilter) where.name = { contains: nameFilter, mode: 'insensitive' };
        if (venueFilter) where.venue = { contains: venueFilter, mode: 'insensitive' };
        if (categoryFilter) where.category = { equals: categoryFilter, mode: 'insensitive' };
        if (dateFrom || dateTo) {
            where.date = {
                gt: new Date(),
                ...(dateFrom ? { gte: new Date(dateFrom) } : {}),
                ...(dateTo ? { lte: new Date(dateTo) } : {}),
            };
        }
        if (min || max) {
            where.price = {
                ...(min ? { gte: new Prisma.Decimal(min) } : {}),
                ...(max ? { lte: new Prisma.Decimal(max) } : {}),
            };
        }

        const events = await prisma.event.findMany({ where, orderBy: { date: 'asc' } });
        res.json(events);
    } catch (error) {
        next(error);
    }
};

export const updateEvent = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const { eventCode, name, venue, category, date, price } = req.body ?? {};
        const data: Prisma.EventUpdateInput = {};

        if (eventCode !== undefined) {
            if (!isNonEmptyString(eventCode)) throw new HttpError(400, 'eventCode must be a non-empty string');
            data.eventCode = eventCode.trim();
        }
        if (name !== undefined) {
            if (!isNonEmptyString(name)) throw new HttpError(400, 'name must be a non-empty string');
            data.name = name.trim();
        }
        if (venue !== undefined) {
            if (!isNonEmptyString(venue)) throw new HttpError(400, 'venue must be a non-empty string');
            data.venue = venue.trim();
        }
        if (category !== undefined) {
            if (!isNonEmptyString(category)) throw new HttpError(400, 'category must be a non-empty string');
            data.category = category.trim();
        }
        if (date !== undefined) {
            if (!isValidDate(date)) throw new HttpError(400, 'date must be a valid date');
            data.date = new Date(date);
        }
        if (price !== undefined) {
            if (!isNonNegativeMoney(price)) {
                throw new HttpError(400, 'price must be a non-negative amount with at most 2 decimals');
            }
            data.price = new Prisma.Decimal(String(price));
        }
        if (Object.keys(data).length === 0) throw new HttpError(400, 'At least one event field is required');

        const event = await prisma.event.update({
            where: { id: String(req.params.id) },
            data,
        });
        res.json(event);
    } catch (error) {
        if (isPrismaError(error, 'P2002')) {
            next(new HttpError(409, 'Event code already exists'));
            return;
        }
        if (isPrismaError(error, 'P2025')) {
            next(new HttpError(404, 'Event not found'));
            return;
        }
        next(error);
    }
};

export const deleteEvent = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        await prisma.event.delete({ where: { id: String(req.params.id) } });
        res.status(204).send();
    } catch (error) {
        if (isPrismaError(error, 'P2025')) {
            next(new HttpError(404, 'Event not found'));
            return;
        }
        if (isPrismaError(error, 'P2003')) {
            next(new HttpError(409, 'Event cannot be deleted while bookings exist'));
            return;
        }
        next(error);
    }
};

export const addSeats = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const { seats } = req.body ?? {};
        if (!isPositiveInteger(seats)) throw new HttpError(400, 'Seats must be a positive integer');

        const event = await prisma.event.update({
            where: { id: String(req.params.id) },
            data: {
                totalSeats: { increment: Number(seats) },
                availableSeats: { increment: Number(seats) },
            },
        });
        res.json(event);
    } catch (error) {
        if (isPrismaError(error, 'P2025')) {
            next(new HttpError(404, 'Event not found'));
            return;
        }
        next(error);
    }
};

const getQueryString = (value: unknown): string | undefined =>
    typeof value === 'string' && value.trim() ? value.trim() : undefined;
