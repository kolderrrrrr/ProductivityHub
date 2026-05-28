import { Plus } from 'lucide-react';

export default function EmptyState({ title, text, action }) {
  return (
    <div className="card flex min-h-56 flex-col items-center justify-center text-center">
      <div className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 dark:bg-white/10">
        <Plus size={22} />
      </div>
      <h3 className="font-bold">{title}</h3>
      <p className="mt-2 max-w-sm text-sm text-slate-500 dark:text-slate-400">{text}</p>
      {action}
    </div>
  );
}
