import { Router } from 'express';
import { cancelBooking, getMyBookings } from '../controller/BookingController.ts';
import { authenticate } from '../middleware/auth.ts';

const bookingRoutes = Router();

bookingRoutes.use(authenticate);
bookingRoutes.get('/me', getMyBookings);
bookingRoutes.post('/:id/cancel', cancelBooking);

export default bookingRoutes;
