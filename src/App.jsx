import { useState } from "react";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Gankeo from "./pages/Gankeo";
import Pve from "./pages/Pve";
import Pvp from "./pages/Pvp";
import Ava from "./pages/Ava";
import Bomb from "./pages/Bomb";
import Videos from "./pages/Videos";

export default function App() {
  const [category, setCategory] = useState("gankeo");
  const [subCategory, setSubCategory] = useState(null);

  const renderPage = () => {
    switch (category) {
      case "gankeo":
        return <Gankeo />;

      case "pve":
        return <Pve />;

      case "pvp":
        return <Pvp subCategory={subCategory} setSubCategory={setSubCategory} />;

      case "ava":
        return <Ava />;

      case "bomb":
        return <Bomb />;

      case "videos":
        return <Videos />;

      default:
        return <Gankeo />;
    }
  };

  return (
    <div className="flex h-screen bg-fondooscuro">
      <Sidebar
        category={category}
        setCategory={(cat) => {
          setCategory(cat);
          setSubCategory(null); // reset cuando cambias sección
        }}
      />

      <div className="flex-1 flex flex-col">
        <Topbar category={category} subCategory={subCategory} />
        <div className="p-6 overflow-y-auto">
          {renderPage()}
        </div>
      </div>
    </div>
  );
}