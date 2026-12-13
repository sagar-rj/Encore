import type { BookingModel } from './BookingModel.ts';

export interface UserModel {
    id: string;
    email: string;
    password: string;
    name: string;
    role: 'USER' | 'ADMIN';
    bookings: BookingModel[];
    createdAt: Date;
}