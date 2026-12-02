import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import path from 'path';

import prisma from './config/db';
import authRoutes from './routes/auth.routes';
import animalRoutes from './routes/animal.routes';
import listingRoutes from './routes/listing.routes';
import chatRoutes from './routes/chat.routes';
import adminRoutes from './routes/admin.routes';
import userRoutes from './routes/user.routes';
import priceEstimatorRoutes from './routes/priceEstimator.routes';

const app: Application = express();

// Global Middlewares
app.use(cors({ origin: '*' }));
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// Static uploads directory
app.use('/uploads', express.static(path.join(__dirname, '../uploads')));

// Health check endpoint for live demo / viva validation
app.get('/api/health', (req: Request, res: Response) => {
  res.json({
    status: 'OK',
    service: 'Farm2Buyer REST API',
    uptime: Math.round(process.uptime()),
    timestamp: new Date().toISOString()
  });
});

// Categories discovery endpoint
app.get('/api/categories', async (req: Request, res: Response) => {
  try {
    const categories = await prisma.category.findMany({
      orderBy: { name: 'asc' }
    });
    return res.json({ categories });
  } catch (error: any) {
    console.error('Error fetching categories:', error);
    return res.status(500).json({ message: 'Failed to fetch categories' });
  }
});

// Primary API Endpoints
app.use('/api/auth', authRoutes);
app.use('/api/animals', animalRoutes);
app.use('/api/listings', listingRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/user', userRoutes);
app.use('/api/price-estimator', priceEstimatorRoutes);

export default app;
