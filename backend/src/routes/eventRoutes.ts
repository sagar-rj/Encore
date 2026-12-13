import { Router } from 'express';
import {
    addSeats,
    createEvent,
    deleteEvent,
    getUpcomingEvents,
    searchEvents,
    updateEvent,
} from '../controller/EventController.ts';
import { bookTickets } from '../controller/BookingController.ts';
import { authenticate, requireAdmin } from '../middleware/auth.ts';

const eventRoutes = Router();

eventRoutes.use(authenticate);
eventRoutes.get('/search', searchEvents);
eventRoutes.get('/', getUpcomingEvents);
eventRoutes.post('/', requireAdmin, createEvent);
eventRoutes.put('/:id', requireAdmin, updateEvent);
eventRoutes.delete('/:id', requireAdmin, deleteEvent);
eventRoutes.post('/:id/book', bookTickets);
eventRoutes.post('/:id/add-seats', requireAdmin, addSeats);

export default eventRoutes;
