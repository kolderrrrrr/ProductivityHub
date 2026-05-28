import { Check, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import Modal from '../components/Modal.jsx';
import ResourceForm from '../components/ResourceForm.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Skeleton from '../components/Skeleton.jsx';
import { useResource } from '../components/useResource.js';

const fields = [
  { name: 'title', label: 'Название', placeholder: 'Подготовить презентацию' },
  { name: 'description', label: 'Описание', type: 'textarea' },
  { name: 'priority', label: 'Приоритет', type: 'select', options: [{ value: 'LOW', label: 'Низкий' }, { value: 'MEDIUM', label: 'Средний' }, { value: 'HIGH', label: 'Высокий' }] },
  { name: 'status', label: 'Статус', type: 'select', options: [{ value: 'TODO', label: 'К выполнению' }, { value: 'IN_PROGRESS', label: 'В работе' }, { value: 'DONE', label: 'Готово' }] },
  { name: 'deadline', label: 'Дедлайн', type: 'date' }
];

const filterLabels = { all: 'Все', open: 'Активные', done: 'Готовые' };
const priorityLabels = { LOW: 'Низкий', MEDIUM: 'Средний', HIGH: 'Высокий' };

export default function Todos() {
  const { items, loading, create, update, remove } = useResource('todos');
  const [filter, setFilter] = useState('all');
  const [modal, setModal] = useState(false);
  const [values, setValues] = useState({ priority: 'MEDIUM', status: 'TODO' });
  const filtered = useMemo(() => items.filter((todo) => filter === 'all' || (filter === 'done' ? todo.completed : !todo.completed)), [items, filter]);

  async function submit(event) {
    event.preventDefault();
    await create(values);
    setModal(false);
    setValues({ priority: 'MEDIUM', status: 'TODO' });
  }

  return (
    <>
      <SectionHeader eyebrow="Выполнение" title="Задачи">
        <button className="button-primary" onClick={() => setModal(true)}><Plus size={18} />Новая задача</button>
      </SectionHeader>
      <div className="mb-5 flex gap-2">{['all', 'open', 'done'].map((item) => <button key={item} className={filter === item ? 'button-primary py-2' : 'button-soft py-2'} onClick={() => setFilter(item)}>{filterLabels[item]}</button>)}</div>
      {loading ? <Skeleton /> : <div className="grid gap-3">
        {filtered.map((todo) => (
          <div key={todo.id} className="card flex flex-col gap-4 sm:flex-row sm:items-center">
            <button className={`grid h-10 w-10 place-items-center rounded-2xl border ${todo.completed ? 'bg-mint text-white' : 'border-line dark:border-white/10'}`} onClick={() => update(todo.id, { completed: !todo.completed, status: !todo.completed ? 'DONE' : 'TODO' })}>{todo.completed && <Check size={18} />}</button>
            <div className="flex-1"><h3 className="font-extrabold">{todo.title}</h3><p className="text-sm text-slate-500">{todo.description || 'Без описания'}</p></div>
            <span className="pill">{priorityLabels[todo.priority] || todo.priority}</span>
            <span className="pill">{todo.deadline ? new Date(todo.deadline).toLocaleDateString('ru-RU') : 'Без дедлайна'}</span>
            <button className="button-soft px-3" onClick={() => remove(todo.id)}><Trash2 size={16} /></button>
          </div>
        ))}
      </div>}
      <Modal open={modal} title="Новая задача" onClose={() => setModal(false)}>
        <ResourceForm fields={fields} values={values} setValues={setValues} onSubmit={submit} />
      </Modal>
    </>
  );
}
