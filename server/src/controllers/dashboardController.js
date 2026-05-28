import { prisma } from '../db.js';

function dayRange(date = new Date()) {
  const start = new Date(date);
  start.setHours(0, 0, 0, 0);
  const end = new Date(start);
  end.setDate(end.getDate() + 1);
  return { start, end };
}

export async function dashboard(req, res, next) {
  try {
    const { start, end } = dayRange();
    const [todos, notes, habits, events, plannerTasks] = await Promise.all([
      prisma.todo.findMany({ where: { userId: req.user.id }, orderBy: { deadline: 'asc' } }),
      prisma.note.findMany({ where: { userId: req.user.id }, orderBy: { updatedAt: 'desc' }, take: 5 }),
      prisma.habit.findMany({ where: { userId: req.user.id }, include: { completions: true }, orderBy: { createdAt: 'desc' } }),
      prisma.calendarEvent.findMany({ where: { userId: req.user.id, start: { gte: start, lt: end } }, orderBy: { start: 'asc' } }),
      prisma.plannerTask.findMany({ where: { userId: req.user.id, date: { gte: start, lt: end } }, orderBy: { startTime: 'asc' } })
    ]);

    const todayTodos = todos.filter((todo) => todo.deadline && new Date(todo.deadline) >= start && new Date(todo.deadline) < end);
    const completed = todos.filter((todo) => todo.completed).length;

    res.json({
      greeting: `С возвращением, ${req.user.name}`,
      todayTodos,
      recentNotes: notes,
      habits,
      events,
      plannerTasks,
      stats: {
        totalTodos: todos.length,
        completedTodos: completed,
        progress: todos.length ? Math.round((completed / todos.length) * 100) : 0,
        completedHabitsToday: habits.filter((habit) => habit.completions.some((item) => item.date >= start && item.date < end)).length
      }
    });
  } catch (error) {
    next(error);
  }
}
