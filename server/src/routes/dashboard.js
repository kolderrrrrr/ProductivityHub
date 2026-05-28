import { Router } from 'express';
import { dashboard } from '../controllers/dashboardController.js';
import { requireAuth } from '../middleware/auth.js';

export const dashboardRouter = Router();

dashboardRouter.get('/', requireAuth, dashboard);
