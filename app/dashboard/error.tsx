"use client"; // Границы ошибок обязаны быть клиентскими компонентами

import { useEffect } from "react";

export default function DashboardError({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  useEffect(() => {
    // Логируем в сервис отслеживания ошибок
    console.error(error);
  }, [error]);

  return (
    <div className="aurora-card p-10 text-center">
      <p className="text-4xl">⚠️</p>
      <h2 className="mt-3 text-xl font-semibold">Что-то пошло не так</h2>
      <p className="mt-2 text-sm text-muted">
        Не удалось загрузить данные дашборда.
        {error.digest ? ` (код: ${error.digest})` : ""}
      </p>
      <button
        onClick={() => unstable_retry()}
        className="aurora-btn mt-6 px-5 py-2.5 text-sm font-medium"
      >
        Повторить
      </button>
    </div>
  );
}
