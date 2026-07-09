// loading.tsx — мгновенный fallback (Suspense), пока стримится содержимое page.
export default function DashboardLoading() {
  return (
    <div className="space-y-8">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="aurora-card p-5">
            <div className="aurora-skeleton h-3 w-24" />
            <div className="aurora-skeleton mt-3 h-7 w-28" />
            <div className="aurora-skeleton mt-2 h-3 w-32" />
          </div>
        ))}
      </div>
      <div className="aurora-card p-6">
        <div className="aurora-skeleton h-5 w-48" />
        <div className="mt-4 space-y-3">
          {Array.from({ length: 4 }).map((_, i) => (
            <div key={i} className="aurora-skeleton h-4 w-full" />
          ))}
        </div>
      </div>
    </div>
  );
}
