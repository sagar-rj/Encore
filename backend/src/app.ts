import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import authRoutes from './routes/authRoutes.ts';
import bookingRoutes from './routes/bookingRoutes.ts';
import eventRoutes from './routes/eventRoutes.ts';
import { errorHandler } from './lib/http.ts';

const app = express();

app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());
app.get('/', (_req, res) => {
    res.json({ message: 'Event Ticket Booking API is running' });
});
app.use('/api/auth', authRoutes);
app.use('/api/events', eventRoutes);
app.use('/api/bookings', bookingRoutes);
app.use(errorHandler);

export default app;
