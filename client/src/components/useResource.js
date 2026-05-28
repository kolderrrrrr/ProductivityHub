import { useCallback, useEffect, useState } from 'react';
import { resources } from '../api/client.js';
import { useToast } from '../context/ToastContext.jsx';

export function useResource(name) {
  const toast = useToast();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(() => {
    setLoading(true);
    resources.list(name)
      .then(setItems)
      .catch(() => toast.push(`Could not load ${name}`, 'info'))
      .finally(() => setLoading(false));
  }, [name, toast]);

  useEffect(() => reload(), [reload]);

  async function create(data) {
    const item = await resources.create(name, data);
    setItems((current) => [item, ...current]);
    toast.push('Saved');
    return item;
  }

  async function update(id, data) {
    const item = await resources.update(name, id, data);
    setItems((current) => current.map((entry) => entry.id === id ? item : entry));
    toast.push('Updated');
    return item;
  }

  async function remove(id) {
    await resources.remove(name, id);
    setItems((current) => current.filter((entry) => entry.id !== id));
    toast.push('Deleted');
  }

  return { items, loading, reload, create, update, remove, setItems };
}
