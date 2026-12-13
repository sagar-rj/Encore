import type { BookingModel } from "./BookingModel.ts";

export interface EventModel {
    id: string;
    eventCode: string;
    name: string;
    venue: string;
    category: string;
    date: Date;
    price: string;
    totalSeats: number;
    availableSeats: number;
    bookings: BookingModel[];
    createdAt: Date;
    updatedAt: Date;
}