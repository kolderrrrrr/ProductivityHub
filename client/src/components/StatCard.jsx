export default function StatCard({ label, value, tone = 'bg-indigo-50 text-indigo-700' }) {
  return (
    <div className="card">
      <div className={`mb-4 inline-flex rounded-2xl px-3 py-2 text-xs font-bold ${tone}`}>{label}</div>
      <p className="text-3xl font-extrabold">{value}</p>
    </div>
  );
}
