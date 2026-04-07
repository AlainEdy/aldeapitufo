import GearGrid from "./GearGrid";
import StatRow from "./StatRow";

export default function BuildCard({ build }) {
  return (
    <div className="bg-fondoclaro max-w-80 border-1 border-borde hover:border-dorado/40 rounded-lg overflow-hidden">
      
      <div className="p-3 border-b border-borde text-gray-100 flex justify-between">
        <span>{build.name}</span>
        <span className="text-xs text-slate-400">{build.role}</span>
      </div>

      <div className="p-3">
        <GearGrid items={build.gear} />
      </div>

      <div className="p-0 text-xs text-slate-400">
        {build.rotation}
      </div>
    </div>
  );
}