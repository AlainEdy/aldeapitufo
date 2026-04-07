import BuildCard from "../components/BuildCard";
import { builds } from "../data/builds";

export default function Pvp({ subCategory, setSubCategory }) {
  const roles = ["all", "tank", "healer", "dps", "support"];

  const filtered = builds.filter(b => {
    if (b.category !== "pvp") return false;
    if (!subCategory || subCategory === "all") return true;
    return b.sub === subCategory;
  });

  return (
    <div>
      {/* SUB NAV */}
      <div className="flex gap-2 mb-4">
        {roles.map(role => (
          <button
            key={role}
            onClick={() => setSubCategory(role)}
            className={`px-3 py-1 rounded text-sm border
              ${
                subCategory === role || (!subCategory && role === "all")
                  ? "bg-amber-500/20 text-amber-400 border-amber-400"
                  : "border-slate-700 text-slate-400 hover:bg-slate-800"
              }
            `}
          >
            {role.toUpperCase()}
          </button>
        ))}
      </div>

      {/* CONTENIDO */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {filtered.length > 0 ? (
          filtered.map((build, i) => (
            <BuildCard key={i} build={build} />
          ))
        ) : (
          <div className="text-slate-500">
            No hay builds para esta categoría
          </div>
        )}
      </div>
    </div>
  );
}