import type { NextFunction, Request, Response } from 'express';
import { prisma } from '../lib/prisma.ts';
import { HttpError } from '../lib/http.ts';
import { isPositiveInteger } from '../lib/validation.ts';
import { assertCanBook, assertCanCancel } from '../lib/bookingRules.ts';

export const bookTickets = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    const userId = req.user?.userId;
    if (!userId) {
        next(new HttpError(401, 'Unauthorized'));
        return;
    }

    const ticketsInput: unknown = req.body?.tickets;
    if (!isPositiveInteger(ticketsInput)) {
        next(new HttpError(400, 'Tickets must be a positive integer'));
        return;
    }
    const tickets = Number(ticketsInput);
    const eventId = String(req.params.id);

    try {
        const booking = await prisma.$transaction(async (tx) => {
            const event = await tx.event.findUnique({ where: { id: eventId } });
            if (!event) throw new HttpError(404, 'Event not found');
            assertCanBook(event, tickets);

            const reserved = await tx.event.updateMany({
                where: {
                    id: eventId,
                    date: { gt: new Date() },
                    availableSeats: { gte: tickets },
                },
                data: { availableSeats: { decrement: tickets } },
            });
            if (reserved.count !== 1) {
                const currentEvent = await tx.event.findUnique({ where: { id: eventId } });
                if (!currentEvent) throw new HttpError(404, 'Event not found');
                assertCanBook(currentEvent, tickets);
                throw new HttpError(400, 'Not enough available seats');
            }

            return tx.booking.create({
                data: {
                    userId,
                    eventId,
                    tickets,
                    totalPrice: event.price.mul(tickets),
                },
                include: { event: true },
            });
        });

        res.status(201).json(booking);
    } catch (error) {
        next(error);
    }
};

export const getMyBookings = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const userId = req.user?.userId;
        if (!userId) throw new HttpError(401, 'Unauthorized');

        const bookings = await prisma.booking.findMany({
            where: { userId },
            include: { event: true },
            orderBy: { createdAt: 'desc' },
        });
        res.json(bookings);
    } catch (error) {
        next(error);
    }
};

export const cancelBooking = async (
    req: Request,
    res: Response,
    next: NextFunction,
): Promise<void> => {
    try {
        const userId = req.user?.userId;
        if (!userId) throw new HttpError(401, 'Unauthorized');

        const result = await prisma.$transaction(async (tx) => {
            const booking = await tx.booking.findUnique({
                where: { id: String(req.params.id) },
                include: { event: true },
            });
            if (!booking) throw new HttpError(404, 'Booking not found');
            assertCanCancel(
                {
                    userId: booking.userId,
                    status: booking.status,
                    eventDate: booking.event.date,
                },
                userId,
            );

            const cancelled = await tx.booking.updateMany({
                where: { id: booking.id, status: 'CONFIRMED' },
                data: { status: 'CANCELLED' },
            });
            if (cancelled.count !== 1) {
                throw new HttpError(400, 'Booking is already cancelled');
            }

            await tx.event.update({
                where: { id: booking.eventId },
                data: { availableSeats: { increment: booking.tickets } },
            });
            return tx.booking.findUnique({
                where: { id: booking.id },
                include: { event: true },
            });
        });

        if (!result) throw new HttpError(404, 'Booking not found');
        res.json(result);
    } catch (error) {
        next(error);
    }
};
