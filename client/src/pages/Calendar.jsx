import { CalendarPlus, Plus } from 'lucide-react';
import { useMemo, useState } from 'react';
import Modal from '../components/Modal.jsx';
import ResourceForm from '../components/ResourceForm.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import { useResource } from '../components/useResource.js';

const eventFields = [
  { name: 'title', label: 'Название', placeholder: 'Фокус-блок без встреч' },
  { name: 'description', label: 'Описание', type: 'textarea' },
  { name: 'type', label: 'Тип', type: 'select', options: [{ value: 'EVENT', label: 'Событие' }, { value: 'TASK', label: 'Задача' }, { value: 'NOTE', label: 'Заметка' }] },
  { name: 'start', label: 'Начало', type: 'datetime-local' },
  { name: 'end', label: 'Конец', type: 'datetime-local' }
];

const kindLabels = { EVENT: 'Событие', TASK: 'Задача', NOTE: 'Заметка', HABIT: 'Привычка' };

function sameDay(a, b) {
  return a && new Date(a).toDateString() === b.toDateString();
}

function calendarDays(viewDate) {
  const first = new Date(viewDate.getFullYear(), viewDate.getMonth(), 1);
  const mondayOffset = (first.getDay() + 6) % 7;
  const start = new Date(first);
  start.setDate(first.getDate() - mondayOffset);
  return Array.from({ length: 42 }, (_, index) => {
    const day = new Date(start);
    day.setDate(start.getDate() + index);
    return day;
  });
}

export default function Calendar() {
  const events = useResource('events');
  const todos = useResource('todos');
  const notes = useResource('notes');
  const [selected, setSelected] = useState(new Date());
  const [modal, setModal] = useState(false);
  const [values, setValues] = useState({});

  const allItems = useMemo(() => [
    ...events.items.map((item) => ({ ...item, date: item.start, kind: item.type })),
    ...todos.items.filter((item) => item.deadline).map((item) => ({ ...item, date: item.deadline, kind: 'TASK' })),
    ...notes.items.filter((item) => item.scheduledAt).map((item) => ({ ...item, date: item.scheduledAt, kind: 'NOTE' }))
  ], [events.items, todos.items, notes.items]);

  const selectedItems = allItems.filter((item) => sameDay(item.date, selected));
  const days = calendarDays(selected);

  async function submit(event) {
    event.preventDefault();
    await events.create(values);
    setModal(false);
    setValues({});
  }

  return (
    <>
      <SectionHeader eyebrow="Расписание" title="Календарь">
        <button className="button-primary" onClick={() => { setValues({ start: selected.toISOString().slice(0, 16) }); setModal(true); }}><CalendarPlus size={18} />Новое событие</button>
      </SectionHeader>
      <div className="grid gap-6 lg:grid-cols-[1.35fr_0.65fr]">
        <div className="card">
          <div className="mb-4 flex items-center justify-between"><h2 className="text-xl font-extrabold">{selected.toLocaleString('ru-RU', { month: 'long', year: 'numeric' })}</h2><button className="button-soft py-2" onClick={() => setSelected(new Date())}>Сегодня</button></div>
          <div className="grid grid-cols-7 gap-2 text-center text-xs font-bold text-slate-500">{['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'].map((d) => <span key={d}>{d}</span>)}</div>
          <div className="mt-2 grid grid-cols-7 gap-2">
            {days.map((day) => {
              const count = allItems.filter((item) => sameDay(item.date, day)).length;
              return (
                <button key={day.toISOString()} onClick={() => setSelected(day)} className={`min-h-24 rounded-2xl border p-2 text-left transition hover:bg-white dark:hover:bg-white/10 ${sameDay(day, selected) ? 'border-ink bg-white shadow-card dark:border-white/40 dark:bg-white/10' : 'border-line bg-white/50 dark:border-white/10 dark:bg-white/5'}`}>
                  <span className={`font-bold ${day.getMonth() !== selected.getMonth() ? 'text-slate-300 dark:text-slate-600' : ''}`}>{day.getDate()}</span>
                  {count > 0 && <div className="mt-3 inline-flex rounded-full bg-brand px-2 py-1 text-[11px] font-bold text-white">{count} эл.</div>}
                </button>
              );
            })}
          </div>
        </div>
        <aside className="card">
          <h2 className="mb-4 text-xl font-extrabold">{selected.toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', year: 'numeric' })}</h2>
          <div className="space-y-3">
            {selectedItems.map((item) => <div key={`${item.kind}-${item.id}`} className="rounded-2xl bg-slate-50 p-4 dark:bg-white/5"><p className="text-xs font-bold text-brand">{kindLabels[item.kind] || item.kind}</p><p className="font-bold">{item.title}</p></div>)}
            <button className="button-soft w-full" onClick={() => { setValues({ start: selected.toISOString().slice(0, 16) }); setModal(true); }}><Plus size={18} />Добавить на этот день</button>
          </div>
        </aside>
      </div>
      <Modal open={modal} title="Событие в календаре" onClose={() => setModal(false)}>
        <ResourceForm fields={eventFields} values={values} setValues={setValues} onSubmit={submit} />
      </Modal>
    </>
  );
}
