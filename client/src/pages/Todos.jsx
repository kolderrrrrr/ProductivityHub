import { Check, Plus, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import Modal from '../components/Modal.jsx';
import ResourceForm from '../components/ResourceForm.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Skeleton from '../components/Skeleton.jsx';
import { useResource } from '../components/useResource.js';

const fields = [
  { name: 'title', label: 'Title', placeholder: 'Ship landing page' },
  { name: 'description', label: 'Description', type: 'textarea' },
  { name: 'priority', label: 'Priority', type: 'select', options: [{ value: 'LOW', label: 'Low' }, { value: 'MEDIUM', label: 'Medium' }, { value: 'HIGH', label: 'High' }] },
  { name: 'status', label: 'Status', type: 'select', options: [{ value: 'TODO', label: 'Todo' }, { value: 'IN_PROGRESS', label: 'In progress' }, { value: 'DONE', label: 'Done' }] },
  { name: 'deadline', label: 'Deadline', type: 'date' }
];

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
      <SectionHeader eyebrow="Execution" title="Todos">
        <button className="button-primary" onClick={() => setModal(true)}><Plus size={18} />New task</button>
      </SectionHeader>
      <div className="mb-5 flex gap-2">{['all', 'open', 'done'].map((item) => <button key={item} className={filter === item ? 'button-primary py-2' : 'button-soft py-2'} onClick={() => setFilter(item)}>{item}</button>)}</div>
      {loading ? <Skeleton /> : <div className="grid gap-3">
        {filtered.map((todo) => (
          <div key={todo.id} className="card flex flex-col gap-4 sm:flex-row sm:items-center">
            <button className={`grid h-10 w-10 place-items-center rounded-2xl border ${todo.completed ? 'bg-mint text-white' : 'border-line dark:border-white/10'}`} onClick={() => update(todo.id, { completed: !todo.completed, status: !todo.completed ? 'DONE' : 'TODO' })}>{todo.completed && <Check size={18} />}</button>
            <div className="flex-1"><h3 className="font-extrabold">{todo.title}</h3><p className="text-sm text-slate-500">{todo.description || 'No description'}</p></div>
            <span className="pill">{todo.priority}</span>
            <span className="pill">{todo.deadline ? new Date(todo.deadline).toLocaleDateString() : 'No deadline'}</span>
            <button className="button-soft px-3" onClick={() => remove(todo.id)}><Trash2 size={16} /></button>
          </div>
        ))}
      </div>}
      <Modal open={modal} title="New task" onClose={() => setModal(false)}>
        <ResourceForm fields={fields} values={values} setValues={setValues} onSubmit={submit} />
      </Modal>
    </>
  );
}
