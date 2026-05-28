import { Clock, Plus } from 'lucide-react';
import { useState } from 'react';
import Modal from '../components/Modal.jsx';
import ResourceForm from '../components/ResourceForm.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Skeleton from '../components/Skeleton.jsx';
import { useResource } from '../components/useResource.js';

const fields = [
  { name: 'title', label: 'Название', placeholder: 'Ревью дизайна' },
  { name: 'description', label: 'Описание' },
  { name: 'date', label: 'Дата', type: 'date' },
  { name: 'startTime', label: 'Начало', type: 'time' },
  { name: 'endTime', label: 'Конец', type: 'time' }
];

export default function Planner() {
  const { items, loading, create, update } = useResource('planner');
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [modal, setModal] = useState(false);
  const [values, setValues] = useState({ date, startTime: '09:00', endTime: '10:00' });
  const dayItems = items.filter((item) => item.date?.slice(0, 10) === date).sort((a, b) => a.startTime.localeCompare(b.startTime));

  async function submit(event) {
    event.preventDefault();
    await create(values);
    setModal(false);
    setValues({ date, startTime: '09:00', endTime: '10:00' });
  }

  return (
    <>
      <SectionHeader eyebrow="План на день" title="Планировщик">
        <button className="button-primary" onClick={() => setModal(true)}><Plus size={18} />Добавить блок</button>
      </SectionHeader>
      <div className="mb-5 max-w-xs"><input className="input" type="date" value={date} onChange={(event) => setDate(event.target.value)} /></div>
      {loading ? <Skeleton /> : (
        <div className="card">
          <div className="space-y-4">
            {Array.from({ length: 13 }, (_, index) => `${String(index + 7).padStart(2, '0')}:00`).map((hour) => {
              const slot = dayItems.filter((item) => item.startTime.startsWith(hour.slice(0, 2)));
              return (
                <div key={hour} className="grid gap-3 border-b border-line pb-4 last:border-b-0 dark:border-white/10 sm:grid-cols-[90px_1fr]">
                  <div className="flex items-center gap-2 text-sm font-bold text-slate-500"><Clock size={16} />{hour}</div>
                  <div className="grid gap-3">
                    {slot.length === 0 ? <div className="rounded-2xl border border-dashed border-line p-4 text-sm text-slate-400 dark:border-white/10">Свободный слот для фокуса</div> : slot.map((task) => (
                      <button key={task.id} onClick={() => update(task.id, { completed: !task.completed })} className={`rounded-2xl p-4 text-left transition hover:-translate-y-0.5 ${task.completed ? 'bg-mint/15 text-slate-500 line-through' : 'bg-white shadow-card dark:bg-white/10'}`}>
                        <p className="font-extrabold">{task.title}</p>
                        <p className="text-sm text-slate-500">{task.startTime} - {task.endTime}</p>
                      </button>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
      <Modal open={modal} title="Запланировать блок времени" onClose={() => setModal(false)}>
        <ResourceForm fields={fields} values={values} setValues={setValues} onSubmit={submit} />
      </Modal>
    </>
  );
}
