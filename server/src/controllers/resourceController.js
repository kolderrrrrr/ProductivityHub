import { prisma } from '../db.js';

const ownedModels = {
  notes: 'note',
  todos: 'todo',
  habits: 'habit',
  events: 'calendarEvent',
  planner: 'plannerTask'
};

function normalizeDates(data) {
  const dateFields = ['deadline', 'scheduledAt', 'start', 'end', 'date'];
  return Object.fromEntries(
    Object.entries(data).map(([key, value]) => [
      key,
      dateFields.includes(key) ? (value ? new Date(value) : null) : value
    ])
  );
}

export function list(resource) {
  return async (req, res, next) => {
    try {
      const model = prisma[ownedModels[resource]];
      const q = req.query.q?.toString().trim();
      const where = { userId: req.user.id };

      if (q && ['notes', 'todos', 'habits', 'events', 'planner'].includes(resource)) {
        where.OR = [
          { title: { contains: q, mode: 'insensitive' } },
          { description: { contains: q, mode: 'insensitive' } },
          { content: { contains: q, mode: 'insensitive' } }
        ].filter((condition) => {
          const key = Object.keys(condition)[0];
          return resource === 'notes' ? ['title', 'content'].includes(key) : key !== 'content';
        });
      }

      const include = resource === 'habits' ? { completions: true } : undefined;
      const items = await model.findMany({ where, include, orderBy: { createdAt: 'desc' } });
      res.json(items);
    } catch (error) {
      next(error);
    }
  };
}

export function create(resource) {
  return async (req, res, next) => {
    try {
      const model = prisma[ownedModels[resource]];
      const item = await model.create({
        data: { ...normalizeDates(req.body), userId: req.user.id },
        include: resource === 'habits' ? { completions: true } : undefined
      });
      res.status(201).json(item);
    } catch (error) {
      next(error);
    }
  };
}

export function update(resource) {
  return async (req, res, next) => {
    try {
      const model = prisma[ownedModels[resource]];
      const existing = await model.findFirst({ where: { id: req.params.id, userId: req.user.id } });

      if (!existing) {
        return res.status(404).json({ message: 'Запись не найдена' });
      }

      const item = await model.update({
        where: { id: req.params.id },
        data: normalizeDates(req.body),
        include: resource === 'habits' ? { completions: true } : undefined
      });
      res.json(item);
    } catch (error) {
      next(error);
    }
  };
}

export function remove(resource) {
  return async (req, res, next) => {
    try {
      const model = prisma[ownedModels[resource]];
      const existing = await model.findFirst({ where: { id: req.params.id, userId: req.user.id } });

      if (!existing) {
        return res.status(404).json({ message: 'Запись не найдена' });
      }

      await model.delete({ where: { id: req.params.id } });
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}

export async function toggleHabit(req, res, next) {
  try {
    const habit = await prisma.habit.findFirst({ where: { id: req.params.id, userId: req.user.id } });

    if (!habit) {
      return res.status(404).json({ message: 'Привычка не найдена' });
    }

    const day = new Date(req.body.date || new Date());
    day.setHours(0, 0, 0, 0);

    const existing = await prisma.habitCheckIn.findUnique({
      where: { habitId_date: { habitId: habit.id, date: day } }
    });

    if (existing) {
      await prisma.habitCheckIn.delete({ where: { id: existing.id } });
    } else {
      await prisma.habitCheckIn.create({ data: { habitId: habit.id, date: day, value: req.body.value || 1 } });
    }

    const updated = await prisma.habit.findUnique({ where: { id: habit.id }, include: { completions: true } });
    res.json(updated);
  } catch (error) {
    next(error);
  }
}
