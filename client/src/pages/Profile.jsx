import { Mail, ShieldCheck, UserRound } from 'lucide-react';
import SectionHeader from '../components/SectionHeader.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Profile() {
  const { user } = useAuth();

  return (
    <>
      <SectionHeader eyebrow="Аккаунт" title="Профиль" />
      <div className="grid gap-6 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="card text-center">
          <div className="mx-auto mb-5 grid h-24 w-24 place-items-center rounded-[2rem] bg-ink text-3xl font-extrabold text-white dark:bg-white dark:text-slate-950">
            {user.name?.[0]}
          </div>
          <h2 className="text-2xl font-extrabold">{user.name}</h2>
          <p className="text-slate-500">{user.email}</p>
        </div>
        <div className="card">
          <h2 className="mb-5 text-xl font-extrabold">Настройки пространства</h2>
          <div className="grid gap-3">
            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-white/5"><UserRound size={19} /><span className="font-semibold">Личное пространство для продуктивности</span></div>
            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-white/5"><Mail size={19} /><span className="font-semibold">Почта: {user.email}</span></div>
            <div className="flex items-center gap-3 rounded-2xl bg-slate-50 p-4 dark:bg-white/5"><ShieldCheck size={19} /><span className="font-semibold">Защита приватных страниц включена</span></div>
          </div>
        </div>
      </div>
    </>
  );
}
