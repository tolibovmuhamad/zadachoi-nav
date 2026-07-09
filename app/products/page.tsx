// page.tsx — UI, уникальный для маршрута /products (Server Component).

// Отключаем статический пререндер, чтобы данные «грузились» при каждом заходе
// и был виден loading.tsx.
export const dynamic = "force-dynamic";

const products = [
  { name: "Aurora Keyboard", price: "₽ 8 990", tag: "Хит", stock: true },
  { name: "Nebula Mouse", price: "₽ 3 490", tag: "Новинка", stock: true },
  { name: "Photon Monitor 27\"", price: "₽ 42 900", tag: "", stock: true },
  { name: "Quasar Headset", price: "₽ 12 200", tag: "-15%", stock: false },
  { name: "Pulsar Webcam 4K", price: "₽ 9 750", tag: "", stock: true },
  { name: "Comet Desk Mat", price: "₽ 1 890", tag: "", stock: false },
];

export default async function ProductsPage() {
  // Имитация загрузки каталога — пока идёт await, показывается loading.tsx.
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((p) => (
        <article
          key={p.name}
          className="aurora-card flex flex-col overflow-hidden"
        >
          <div className="relative grid h-40 place-items-center bg-gradient-to-br from-accent/20 to-accent-2/20 text-4xl">
            🛰️
            {p.tag && (
              <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-1 text-xs font-medium text-white">
                {p.tag}
              </span>
            )}
          </div>
          <div className="flex flex-1 flex-col p-5">
            <h2 className="font-semibold">{p.name}</h2>
            <p className="mt-1 text-lg font-bold">{p.price}</p>
            <p
              className={`mt-1 text-xs font-medium ${
                p.stock ? "text-accent-2" : "text-muted"
              }`}
            >
              {p.stock ? "В наличии" : "Нет в наличии"}
            </p>
            <button
              disabled={!p.stock}
              className="aurora-btn mt-4 px-4 py-2 text-sm font-medium disabled:cursor-not-allowed disabled:opacity-40"
            >
              В корзину
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
