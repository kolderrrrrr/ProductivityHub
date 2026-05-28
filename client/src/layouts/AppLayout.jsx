import { NavLink, Outlet, useNavigate } from 'react-router-dom';
import { BarChart3, CalendarDays, CheckSquare, LogOut, Moon, NotebookPen, PanelLeft, Search, Sun, Target, User, Workflow } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useAuth } from '../context/AuthContext.jsx';

const nav = [
  { to: '/', label: 'Обзор', icon: BarChart3 },
  { to: '/notes', label: 'Заметки', icon: NotebookPen },
  { to: '/todos', label: 'Задачи', icon: CheckSquare },
  { to: '/calendar', label: 'Календарь', icon: CalendarDays },
  { to: '/planner', label: 'План дня', icon: Workflow },
  { to: '/habits', label: 'Привычки', icon: Target },
  { to: '/profile', label: 'Профиль', icon: User }
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dark, setDark] = useState(() => localStorage.getItem('ph_theme') === 'dark');

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('ph_theme', dark ? 'dark' : 'light');
  }, [dark]);

  const initials = useMemo(() => user?.name?.split(' ').map((part) => part[0]).slice(0, 2).join('') || 'PH', [user]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,#e0f2fe,transparent_30%),linear-gradient(135deg,#f8fafc,#eef2ff_55%,#f8fafc)] text-ink dark:bg-[linear-gradient(135deg,#0f172a,#111827_55%,#0b1120)] dark:text-slate-100">
      <aside className={`fixed inset-y-0 left-0 z-40 w-72 border-r border-white/70 bg-white/80 p-4 shadow-soft backdrop-blur-2xl transition lg:translate-x-0 dark:border-white/10 dark:bg-slate-950/80 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="mb-8 flex items-center gap-3 px-2">
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-ink text-white shadow-card dark:bg-white dark:text-slate-950">PH</div>
          <div>
            <p className="text-lg font-extrabold">ProductivityHub</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Центр управления днём</p>
          </div>
        </div>
        <nav className="space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) => `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold transition hover:bg-slate-100 dark:hover:bg-white/10 ${isActive ? 'bg-ink text-white shadow-card dark:bg-white dark:text-slate-950' : 'text-slate-600 dark:text-slate-300'}`}
              >
                <Icon size={19} />
                {item.label}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-white/70 bg-white/72 px-4 py-3 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-950/72">
          <div className="flex items-center gap-3">
            <button className="button-soft px-3 lg:hidden" onClick={() => setSidebarOpen(true)}><PanelLeft size={18} /></button>
            <div className="relative hidden flex-1 sm:block">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input className="input pl-11" placeholder="Поиск по заметкам, задачам и событиям..." />
            </div>
            <button className="button-soft px-3" onClick={() => setDark((value) => !value)} aria-label="Переключить тему">
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>
            <button className="button-soft px-3" onClick={() => { logout(); navigate('/login'); }} aria-label="Выйти"><LogOut size={18} /></button>
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-white font-bold shadow-card dark:bg-white/10">{initials}</div>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
