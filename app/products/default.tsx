// default.tsx — fallback для параллельных маршрутов (слотов), когда Next.js
// не может восстановить активное состояние слота после полной перезагрузки.
import ProductsPage from "./page";

export default function ProductsDefault() {
  return <ProductsPage />;
}
