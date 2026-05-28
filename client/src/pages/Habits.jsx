import { Flame, Plus, Target, Trash2 } from 'lucide-react';
import { useState } from 'react';
import Modal from '../components/Modal.jsx';
import ResourceForm from '../components/ResourceForm.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Skeleton from '../components/Skeleton.jsx';
import { resources } from '../api/client.js';
import { useResource } from '../components/useResource.js';

const fields = [
  { name: 'title', label: 'Название', placeholder: 'Утреннее чтение' },
  { name: 'description', label: 'Описание' },
  { name: 'color', label: 'Цвет', type: 'color' },
  { name: 'target', label: 'Цель на день', type: 'number' }
];

function isToday(date) {
  return new Date(date).toDateString() === new Date().toDateString();
}

function streak(completions = []) {
  const dates = new Set(completions.map((item) => new Date(item.date).toDateString()));
  let count = 0;
  const cursor = new Date();
  while (dates.has(cursor.toDateString())) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

export default function Habits() {
  const { items, loading, create, remove, setItems } = useResource('habits');
  const [modal, setModal] = useState(false);
  const [values, setValues] = useState({ color: '#14b8a6', target: 1 });

  async function submit(event) {
    event.preventDefault();
    await create({ ...values, target: Number(values.target || 1) });
    setModal(false);
    setValues({ color: '#14b8a6', target: 1 });
  }

  async function toggle(habit) {
    const updated = await resources.toggleHabit(habit.id, new Date());
    setItems((current) => current.map((item) => item.id === habit.id ? updated : item));
  }

  return (
    <>
      <SectionHeader eyebrow="Регулярность" title="Привычки">
        <button className="button-primary" onClick={() => setModal(true)}><Plus size={18} />Новая привычка</button>
      </SectionHeader>
      {loading ? <Skeleton /> : <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {items.map((habit) => {
          const done = habit.completions?.some((item) => isToday(item.date));
          return (
            <div key={habit.id} className="card">
              <div className="mb-5 flex items-start justify-between">
                <div className="flex items-center gap-3"><span className="grid h-11 w-11 place-items-center rounded-2xl text-white" style={{ background: habit.color }}><Target size={19} /></span><div><h3 className="font-extrabold">{habit.title}</h3><p className="text-sm text-slate-500">{habit.description || 'Ежедневная привычка'}</p></div></div>
                <button className="button-soft px-3" onClick={() => remove(habit.id)}><Trash2 size={16} /></button>
              </div>
              <div className="mb-5 grid grid-cols-7 gap-2">{Array.from({ length: 28 }).map((_, index) => <div key={index} className={`aspect-square rounded-lg ${habit.completions?.[index] ? 'bg-mint' : 'bg-slate-100 dark:bg-white/10'}`} />)}</div>
              <div className="flex items-center justify-between">
                <span className="pill inline-flex items-center gap-2"><Flame size={15} />Серия: {streak(habit.completions)} дн.</span>
                <button className={done ? 'button-primary py-2' : 'button-soft py-2'} onClick={() => toggle(habit)}>{done ? 'Готово сегодня' : 'Отметить'}</button>
              </div>
            </div>
          );
        })}
      </div>}
      <Modal open={modal} title="Новая привычка" onClose={() => setModal(false)}>
        <ResourceForm fields={fields} values={values} setValues={setValues} onSubmit={submit} />
      </Modal>
    </>
  );
}
