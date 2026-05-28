import { Edit3, Plus, Search, Star, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import EmptyState from '../components/EmptyState.jsx';
import Modal from '../components/Modal.jsx';
import ResourceForm from '../components/ResourceForm.jsx';
import SectionHeader from '../components/SectionHeader.jsx';
import Skeleton from '../components/Skeleton.jsx';
import { useResource } from '../components/useResource.js';

const fields = [
  { name: 'title', label: 'Название', placeholder: 'Итоги недели' },
  { name: 'content', label: 'Текст заметки', type: 'textarea', placeholder: 'Запишите мысль, идею или план...' },
  { name: 'tags', label: 'Теги', placeholder: 'работа, идеи, фокус' },
  { name: 'scheduledAt', label: 'Дата в календаре', type: 'date' },
  { name: 'isFavorite', label: 'Добавить в избранное', type: 'checkbox' }
];

export default function Notes() {
  const { items, loading, create, update, remove } = useResource('notes');
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState(null);
  const [modal, setModal] = useState(false);
  const [values, setValues] = useState({});
  const filtered = useMemo(() => items.filter((note) => `${note.title} ${note.content} ${note.tags?.join(' ')}`.toLowerCase().includes(query.toLowerCase())), [items, query]);

  function open(note = null) {
    setEditing(note);
    setValues(note ? { ...note, tags: note.tags?.join(', '), scheduledAt: note.scheduledAt?.slice(0, 10) } : {});
    setModal(true);
  }

  async function submit(event) {
    event.preventDefault();
    const payload = { ...values, tags: values.tags ? values.tags.split(',').map((tag) => tag.trim()).filter(Boolean) : [] };
    editing ? await update(editing.id, payload) : await create(payload);
    setModal(false);
    setEditing(null);
    setValues({});
  }

  return (
    <>
      <SectionHeader eyebrow="Идеи и мысли" title="Заметки">
        <button className="button-primary" onClick={() => open()}><Plus size={18} />Новая заметка</button>
      </SectionHeader>
      <div className="relative mb-5"><Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} /><input className="input pl-11" placeholder="Искать заметки..." value={query} onChange={(e) => setQuery(e.target.value)} /></div>
      {loading ? <Skeleton /> : filtered.length === 0 ? <EmptyState title="Пока нет заметок" text="Сохраняйте идеи, выводы после встреч и важные мысли в пару кликов." action={<button className="button-primary mt-5" onClick={() => open()}><Plus size={18} />Создать заметку</button>} /> : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((note) => (
            <article key={note.id} className="card transition hover:-translate-y-1">
              <div className="mb-3 flex items-start justify-between gap-3">
                <h3 className="text-lg font-extrabold">{note.title}</h3>
                {note.isFavorite && <Star className="fill-amber text-amber" size={18} />}
              </div>
              <p className="line-clamp-4 min-h-20 text-sm leading-6 text-slate-600 dark:text-slate-300">{note.content}</p>
              <div className="mt-5 flex flex-wrap gap-2">{note.tags?.map((tag) => <span className="pill" key={tag}>{tag}</span>)}</div>
              <div className="mt-5 flex gap-2"><button className="button-soft px-3" onClick={() => open(note)}><Edit3 size={16} /></button><button className="button-soft px-3" onClick={() => remove(note.id)}><Trash2 size={16} /></button></div>
            </article>
          ))}
        </div>
      )}
      <Modal open={modal} title={editing ? 'Редактировать заметку' : 'Новая заметка'} onClose={() => { setModal(false); setEditing(null); setValues({}); }}>
        <ResourceForm fields={fields} values={values} setValues={setValues} onSubmit={submit} />
      </Modal>
    </>
  );
}
