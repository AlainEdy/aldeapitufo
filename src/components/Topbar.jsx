export default function Topbar({ category, subCategory }) {
  return (
    <div className="h-[52px] border-b border-borde flex items-center px-6 bg-fondoclaro text-texto gap-2">
      <span>Aldea Pitufo /</span>
      <span className="capitalize">{category}</span>

      {subCategory && (
        <>
          <span>/</span>
          <span className="capitalize text-amber-400">
            {subCategory}
          </span>
        </>
      )}
    </div>
  );
}