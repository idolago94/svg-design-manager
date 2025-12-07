import { Router, Request, Response } from 'express';
import mongoose from 'mongoose';
import designRoutes from './designs';

const router = Router();

// Health check endpoint
router.get('/health', (req: Request, res: Response) => {
  const dbStatus = mongoose.connection.readyState === 1 ? 'connected' : 'disconnected';

  res.json({
    success: true,
    status: 'ok',
    database: dbStatus,
    timestamp: new Date().toISOString(),
  });
});

// Design routes
router.use('/designs', designRoutes);

export default router;
