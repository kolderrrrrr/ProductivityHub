import { Router } from 'express';
import { create, list, remove, toggleHabit, update } from '../controllers/resourceController.js';
import { requireAuth } from '../middleware/auth.js';

export const resourceRouter = Router();

for (const resource of ['notes', 'todos', 'habits', 'events', 'planner']) {
  resourceRouter.get(`/${resource}`, requireAuth, list(resource));
  resourceRouter.post(`/${resource}`, requireAuth, create(resource));
  resourceRouter.patch(`/${resource}/:id`, requireAuth, update(resource));
  resourceRouter.delete(`/${resource}/:id`, requireAuth, remove(resource));
}

resourceRouter.post('/habits/:id/toggle', requireAuth, toggleHabit);
