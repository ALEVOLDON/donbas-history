import type { ErrorComponentProps } from "@tanstack/react-router";
import { getUi } from "@/i18n/ui";
import { getLocale } from "@/i18n/runtime";

function errorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message;
  if (typeof error === "string" && error) return error;
  return getUi(getLocale()).errorFallback;
}

export function AppErrorComponent({ error }: ErrorComponentProps) {
  const t = getUi(getLocale());
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-6 text-center text-foreground">
      <h1 className="display text-3xl text-parchment">{t.errorTitle}</h1>
      <p className="max-w-md text-sm break-words text-muted">{errorMessage(error)}</p>
    </main>
  );
}
