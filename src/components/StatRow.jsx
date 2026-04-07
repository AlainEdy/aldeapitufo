export default function StatRow({ stats }) {
  return (
    <div className="flex border-t border-slate-800">
      {stats.map((s, i) => (
        <div key={i} className="flex-1 text-center">
          <div className="text-slate-200">{s.value}</div>
          <div className="text-xs text-slate-500">{s.label}</div>
        </div>
      ))}
    </div>
  );
}