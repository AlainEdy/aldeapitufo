import { FaPaw, FaSkull, FaBomb, FaPlay } from "react-icons/fa";
import { GiSwordman, GiCastle } from "react-icons/gi";

const navItems = [
  { id: "gankeo", label: "Gankeo", icon: <FaPaw /> },
  { id: "pve", label: "PvE", icon: <GiSwordman /> },
  { id: "pvp", label: "PvP", icon: <FaSkull /> },
  { id: "ava", label: "AvA", icon: <GiCastle /> },
  { id: "bomb", label: "Bomb", icon: <FaBomb /> },
  { id: "videos", label: "Videos", icon: <FaPlay /> },
];

export default function Sidebar({ category, setCategory }) {
  return (
    <aside className="w-[220px] bg-fondoclaro border-r border-borde flex flex-col">
      
      <div className="p-5 border-b border-slate-800">
        <div className="text-amber-400  text-md uppercase">
          Aldea Pitufo
        </div>
        <div className="text-texto  text-sm">
          ya cache ya
        </div>
      </div>

      <div className="mt-2">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => setCategory(item.id)}
            className={`flex items-center gap-3 w-full px-5 py-2 border-l-2
              ${category === item.id
                ? "bg-amber-500/20 text-amber-400 border-amber-400"
                : "text-slate-300 border-transparent hover:bg-slate-900"}
            `}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </div>
    </aside>
  );
}