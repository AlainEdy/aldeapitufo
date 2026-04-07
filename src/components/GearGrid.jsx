export default function GearGrid({ items }) {
  return (
    <div className="grid grid-cols-3">
      {items.map((item, i) => (
        <div key={i} className=" p-0.5 text-center">
          <img src={item.img} className="max-w-full min-h-8 min-w-8 max-h-20 mx-auto" />
          <div className="text-xs text-slate-400">{item.name}</div>
        </div>
      ))}
    </div>
  );
}