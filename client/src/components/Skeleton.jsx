export default function Skeleton({ rows = 3 }) {
  return (
    <div className="space-y-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div key={index} className="h-24 animate-pulse rounded-3xl bg-white/70 dark:bg-white/10" />
      ))}
    </div>
  );
}
