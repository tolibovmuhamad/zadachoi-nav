import Link from "next/link";

// Рендерится, когда в коде вызывается функция forbidden().
// Next.js вернёт HTTP-статус 403.
export default function Forbidden() {
  return (
    <section className="mx-auto grid min-h-[60vh] max-w-md place-items-center px-6 text-center">
      <div className="aurora-card w-full p-10">
        <p className="text-5xl font-bold text-accent">403</p>
        <h2 className="mt-3 text-xl font-semibold">Доступ запрещён</h2>
        <p className="mt-2 text-sm text-muted">
          У вас нет прав для просмотра этого ресурса.
        </p>
        <Link
          href="/"
          className="aurora-btn mt-6 inline-block px-5 py-2.5 text-sm font-medium"
        >
          На главную
        </Link>
      </div>
    </section>
  );
}
