// loading.tsx — скелет-сетка, пока стримится каталог товаров.
export default function ProductsLoading() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: 6 }).map((_, i) => (
        <div key={i} className="aurora-card overflow-hidden">
          <div className="aurora-skeleton h-40 rounded-none" />
          <div className="space-y-3 p-5">
            <div className="aurora-skeleton h-4 w-3/4" />
            <div className="aurora-skeleton h-5 w-1/3" />
            <div className="aurora-skeleton h-9 w-full" />
          </div>
        </div>
      ))}
    </div>
  );
}
