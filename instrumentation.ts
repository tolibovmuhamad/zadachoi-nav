import { type Instrumentation } from "next";

// Вызывается один раз при старте сервера Next.js — здесь подключают
// системы наблюдаемости (OpenTelemetry и т.п.).
export function register() {
  console.log(`[instrumentation] server started · runtime=${process.env.NEXT_RUNTIME}`);
}

// Срабатывает, когда сервер Next.js перехватывает ошибку запроса.
export const onRequestError: Instrumentation.onRequestError = (
  err,
  request,
  context,
) => {
  const message = err instanceof Error ? err.message : String(err);
  const digest =
    typeof err === "object" && err !== null && "digest" in err
      ? String((err as { digest?: unknown }).digest)
      : undefined;

  console.error("[instrumentation] request error", {
    message,
    digest,
    path: request.path,
    method: request.method,
    routerKind: context.routerKind,
    routePath: context.routePath,
    routeType: context.routeType,
  });
};
