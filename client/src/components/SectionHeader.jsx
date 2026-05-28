export default function SectionHeader({ eyebrow, title, children }) {
  return (
    <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && <p className="mb-1 text-xs font-bold uppercase tracking-wider text-brand">{eyebrow}</p>}
        <h1 className="text-3xl font-extrabold tracking-normal text-ink dark:text-white">{title}</h1>
      </div>
      {children}
    </div>
  );
}
