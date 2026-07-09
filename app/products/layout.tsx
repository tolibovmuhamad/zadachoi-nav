// layout.tsx — внешняя оболочка сегмента /products, сохраняется между переходами.
export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span className="aurora-chip inline-block px-3 py-1 text-xs font-medium text-muted">
            Раздел
          </span>
          <h1 className="mt-3 text-3xl font-bold tracking-tight">Products</h1>
          <p className="mt-1 text-sm text-muted">
            Каталог товаров с наличием и ценами.
          </p>
        </div>
        <span className="aurora-chip px-4 py-2 text-sm text-muted">
          6 позиций
        </span>
      </header>
      {children}
    </section>
  );
}
