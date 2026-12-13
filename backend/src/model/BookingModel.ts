import type { EventModel } from './EventModel.ts';
import type { UserModel } from './UserModel.ts';

export interface BookingModel {
    id: string;
    userId: string;
    eventId: string;
    tickets: number;
    totalPrice: string;
    status: 'CONFIRMED' | 'CANCELLED';
    user: UserModel;
    event: EventModel;
    createdAt: Date;
}