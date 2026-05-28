import { useCallback, useEffect, useState } from 'react';
import { resources } from '../api/client.js';
import { useToast } from '../context/ToastContext.jsx';

const names = {
  notes: 'заметки',
  todos: 'задачи',
  habits: 'привычки',
  events: 'события',
  planner: 'план дня'
};

export function useResource(name) {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    setLoading(true);
    resources.list(name)
      .then(setItems)
      .catch(() => toast.push(`Не удалось загрузить ${names[name] || 'данные'}`, 'info'))
      .finally(() => setLoading(false));
  }, [name, toast]);

  useEffect(() => reload(), [reload]);

  async function create(data) {
    const item = await resources.create(name, data);
    setItems((current) => [item, ...current]);
    toast.push('Сохранено');
    return item;
  }

  async function update(id, data) {
    const item = await resources.update(name, id, data);
    setItems((current) => current.map((entry) => entry.id === id ? item : entry));
    toast.push('Обновлено');
    return item;
  }

  async function remove(id) {
    await resources.remove(name, id);
    setItems((current) => current.filter((entry) => entry.id !== id));
    toast.push('Удалено');
  }

  return { items, loading, reload, create, update, remove, setItems };
}
