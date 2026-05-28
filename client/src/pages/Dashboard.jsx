import { useEffect, useState } from 'react';
import { Activity, CalendarDays, CheckCircle2, NotebookPen, Target } from 'lucide-react';
import SectionHeader from '../components/SectionHeader.jsx';
import Skeleton from '../components/Skeleton.jsx';
import StatCard from '../components/StatCard.jsx';
import { resources } from '../api/client.js';

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    resources.dashboard().then(setData).finally(() => setLoading(false));
  }, []);

  if (loading) return <Skeleton rows={4} />;

  return (
    <>
      <SectionHeader eyebrow="Сегодня" title={data?.greeting || 'Добро пожаловать'}>
        <button className="button-primary"><Activity size={18} />Фокус дня</button>
      </SectionHeader>
      <div className="grid gap-4 md:grid-cols-4">
        <StatCard label="Прогресс задач" value={`${data.stats.progress}%`} />
        <StatCard label="Открытые задачи" value={data.stats.totalTodos - data.stats.completedTodos} tone="bg-rose-50 text-rose-700" />
        <StatCard label="Привычки сегодня" value={data.stats.completedHabitsToday} tone="bg-teal-50 text-teal-700" />
        <StatCard label="События сегодня" value={data.events.length} tone="bg-amber-50 text-amber-700" />
      </div>
      <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
        <div className="card">
          <div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-extrabold">Задачи на сегодня</h2><CheckCircle2 size={20} /></div>
          <div className="space-y-3">
            {(data.todayTodos.length ? data.todayTodos : data.plannerTasks).slice(0, 6).map((item) => (
              <div key={item.id} className="flex items-center gap-3 rounded-2xl border border-line bg-white/70 p-4 dark:border-white/10 dark:bg-white/5">
                <span className="h-3 w-3 rounded-full bg-mint" />
                <div className="flex-1"><p className="font-bold">{item.title}</p><p className="text-xs text-slate-500">{item.startTime || item.priority || 'Сегодня'}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid gap-6">
          <div className="card">
            <div className="mb-4 flex items-center justify-between"><h2 className="font-extrabold">Последние заметки</h2><NotebookPen size={19} /></div>
            <div className="space-y-3">{data.recentNotes.map((note) => <p key={note.id} className="rounded-2xl bg-slate-50 p-3 text-sm font-semibold dark:bg-white/5">{note.title}</p>)}</div>
          </div>
          <div className="card">
            <div className="mb-4 flex items-center justify-between"><h2 className="font-extrabold">Мини-календарь</h2><CalendarDays size={19} /></div>
            <div className="grid grid-cols-7 gap-2 text-center text-xs">
              {Array.from({ length: 35 }).map((_, index) => <div key={index} className={`rounded-xl py-2 ${index === new Date().getDate() - 1 ? 'bg-ink text-white dark:bg-white dark:text-slate-950' : 'bg-slate-50 dark:bg-white/5'}`}>{index + 1 <= 31 ? index + 1 : ''}</div>)}
            </div>
          </div>
        </div>
      </div>
      <div className="mt-6 card">
        <div className="mb-5 flex items-center justify-between"><h2 className="text-xl font-extrabold">Активность привычек</h2><Target size={20} /></div>
        <div className="grid grid-cols-14 gap-2">
          {Array.from({ length: 56 }).map((_, index) => <div key={index} className={`aspect-square rounded-md ${index % 5 === 0 ? 'bg-mint' : index % 3 === 0 ? 'bg-brand/60' : 'bg-slate-100 dark:bg-white/10'}`} />)}
        </div>
      </div>
    </>
  );
}
