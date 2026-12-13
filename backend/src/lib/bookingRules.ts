import { HttpError } from './http.ts';

export interface BookableEvent {
    date: Date;
    availableSeats: number;
}

export interface CancellableBooking {
    userId: string;
    status: 'CONFIRMED' | 'CANCELLED';
    eventDate: Date;
}

export const assertCanBook = (
    event: BookableEvent,
    tickets: number,
    now: Date = new Date(),
): void => {
    if (event.date <= now) throw new HttpError(400, 'Past events cannot be booked');
    if (event.availableSeats < tickets) throw new HttpError(400, 'Not enough available seats');
};

export const assertCanCancel = (
    booking: CancellableBooking,
    userId: string,
    now: Date = new Date(),
): void => {
    if (booking.userId !== userId) {
        throw new HttpError(403, 'You can only cancel your own bookings');
    }
    if (booking.status === 'CANCELLED') {
        throw new HttpError(400, 'Booking is already cancelled');
    }
    if (booking.eventDate <= now) {
        throw new HttpError(400, 'Bookings can only be cancelled before the event starts');
    }
};
