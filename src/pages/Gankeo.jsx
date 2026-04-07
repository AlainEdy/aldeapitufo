import BuildCard from "../components/BuildCard";
import { builds } from "../data/builds";

export default function Gankeo() {
  const filtered = builds.filter(b => b.category === "gankeo");

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 px-0 sm:px-8">
      {filtered.map((build, i) => (
        <BuildCard key={i} build={build} />
      ))}
    </div>
  );
}