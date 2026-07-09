// page.tsx — UI, уникальный для маршрута /dashboard (Server Component).

// Отключаем статический пререндер, чтобы данные «грузились» при каждом заходе
// и был виден loading.tsx.
export const dynamic = "force-dynamic";

const stats = [
  { label: "Выручка", value: "₽ 1.24M", delta: "+12.4%", up: true },
  { label: "Активные пользователи", value: "8 429", delta: "+3.1%", up: true },
  { label: "Конверсия", value: "4.7%", delta: "-0.6%", up: false },
  { label: "Возвраты", value: "112", delta: "-8.9%", up: true },
];

const activity = [
  { who: "Ирина К.", what: "оформила заказ #4821", when: "2 мин назад" },
  { who: "Система", what: "завершила синхронизацию склада", when: "18 мин назад" },
  { who: "Павел М.", what: "оставил отзыв 5★", when: "1 час назад" },
  { who: "Алекс Т.", what: "вернул товар #4790", when: "3 часа назад" },
];

export default async function DashboardPage() {
  // Имитация загрузки данных — пока идёт await, показывается loading.tsx.
  await new Promise((resolve) => setTimeout(resolve, 1500));

  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="aurora-card p-5">
            <p className="text-sm text-muted">{s.label}</p>
            <p className="mt-2 text-2xl font-semibold">{s.value}</p>
            <p
              className={`mt-1 text-xs font-medium ${
                s.up ? "text-accent-2" : "text-red-500"
              }`}
            >
              {s.delta} к прошлому месяцу
            </p>
          </div>
        ))}
      </div>

      <div className="aurora-card p-6">
        <h2 className="text-lg font-semibold">Последняя активность</h2>
        <ul className="mt-4 divide-y divide-card-border">
          {activity.map((a, i) => (
            <li key={i} className="flex items-center justify-between py-3 text-sm">
              <span>
                <span className="font-medium">{a.who}</span>{" "}
                <span className="text-muted">{a.what}</span>
              </span>
              <span className="text-xs text-muted">{a.when}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
