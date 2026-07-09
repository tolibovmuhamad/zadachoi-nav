import Link from "next/link";

// not-found.tsx — рендерится при вызове notFound() внутри сегмента /products.
export default function ProductsNotFound() {
  return (
    <div className="aurora-card p-10 text-center">
      <p className="text-5xl font-bold text-accent">404</p>
      <h2 className="mt-3 text-xl font-semibold">Товар не найден</h2>
      <p className="mt-2 text-sm text-muted">
        Такого товара нет в каталоге или он снят с продажи.
      </p>
      <Link
        href="/products"
        className="aurora-btn mt-6 inline-block px-5 py-2.5 text-sm font-medium"
      >
        В каталог
      </Link>
    </div>
  );
}
