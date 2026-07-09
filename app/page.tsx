import Link from "next/link";

const sections = [
  {
    href: "/dashboard",
    title: "Dashboard",
    description:
      "Метрики, карточки статистики и лента активности. Свой layout, template и loading-скелет.",
    accent: "from-accent to-accent-2",
  },
  {
    href: "/products",
    title: "Products",
    description:
      "Каталог товаров с сеткой карточек. Собственные состояния загрузки, ошибки и 404.",
    accent: "from-accent-2 to-accent",
  },
];

export default function Home() {
  return (
    <section className="mx-auto max-w-6xl px-6 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <span className="aurora-chip inline-block px-3 py-1 text-xs font-medium text-muted">
          Next.js 16 · App Router
        </span>
        <h1 className="mt-5 text-balance text-4xl font-bold tracking-tight sm:text-5xl">
          Два раздела с полным набором{" "}
          <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">
            специальных файлов
          </span>
        </h1>
        <p className="mt-4 text-pretty text-muted">
          Каждый раздел содержит <code>layout</code>, <code>template</code>,{" "}
          <code>page</code>, <code>loading</code>, <code>error</code>,{" "}
          <code>not-found</code> и <code>default</code>. На уровне приложения —{" "}
          <code>forbidden</code> и <code>instrumentation</code>.
        </p>
      </div>

      <div className="mt-14 grid gap-6 sm:grid-cols-2">
        {sections.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="aurora-card group relative overflow-hidden p-7 transition-transform hover:-translate-y-1"
          >
            <div
              className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${s.accent}`}
            />
            <h2 className="text-2xl font-semibold">{s.title}</h2>
            <p className="mt-2 text-sm text-muted">{s.description}</p>
            <span className="mt-6 inline-flex items-center gap-1 text-sm font-medium text-accent">
              Открыть раздел
              <span className="transition-transform group-hover:translate-x-1">
                →
              </span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
