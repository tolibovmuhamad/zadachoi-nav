// layout.tsx — самый внешний компонент сегмента, сохраняет состояние между
// переходами внутри /dashboard. Оборачивает template, error, loading, page.
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="mx-auto max-w-6xl px-6 py-12">
      <header className="mb-8">
        <span className="aurora-chip inline-block px-3 py-1 text-xs font-medium text-muted">
          Раздел
        </span>
        <h1 className="mt-3 text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="mt-1 text-sm text-muted">
          Обзор ключевых метрик и активности за последние 30 дней.
        </p>
      </header>
      {children}
    </section>
  );
}
