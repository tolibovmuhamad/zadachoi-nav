// default.tsx — fallback для параллельных маршрутов (слотов), когда Next.js
// не может восстановить активное состояние слота после полной перезагрузки.
// Для обычного сегмента показываем то же, что и основная страница.
import DashboardPage from "./page";

export default function DashboardDefault() {
  return <DashboardPage />;
}
