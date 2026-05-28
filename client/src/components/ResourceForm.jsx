import { Save } from 'lucide-react';

export default function ResourceForm({ fields, values, setValues, onSubmit, submitLabel = 'Сохранить' }) {
  return (
    <form className="grid gap-4" onSubmit={onSubmit}>
      {fields.map((field) => (
        <label key={field.name} className="grid gap-2 text-sm font-semibold">
          {field.label}
          {field.type === 'textarea' ? (
            <textarea className="input min-h-32 resize-none" value={values[field.name] || ''} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} placeholder={field.placeholder} />
          ) : field.type === 'select' ? (
            <select className="input" value={values[field.name] || field.options[0].value} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })}>
              {field.options.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
            </select>
          ) : field.type === 'checkbox' ? (
            <input className="h-5 w-5 accent-brand" type="checkbox" checked={Boolean(values[field.name])} onChange={(event) => setValues({ ...values, [field.name]: event.target.checked })} />
          ) : (
            <input className="input" type={field.type || 'text'} value={values[field.name] || ''} onChange={(event) => setValues({ ...values, [field.name]: event.target.value })} placeholder={field.placeholder} />
          )}
        </label>
      ))}
      <button className="button-primary justify-self-start"><Save size={18} />{submitLabel}</button>
    </form>
  );
}
