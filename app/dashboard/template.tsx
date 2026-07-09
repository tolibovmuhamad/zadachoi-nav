// template.tsx — как layout, но получает уникальный key и пересоздаётся
// при каждом переходе, сбрасывая состояние вложенных клиентских компонентов.
export default function DashboardTemplate({
  children,
}: {
  children: React.ReactNode;
}) {
  return <div className="aurora-fade">{children}</div>;
}
