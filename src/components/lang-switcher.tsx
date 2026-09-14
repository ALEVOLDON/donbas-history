import { cn } from "@/lib/utils";
import { useLocale, useSwitchLocale, useT } from "@/i18n";
import type { Locale } from "@/i18n/locale";

const OPTIONS: Locale[] = ["ru", "en"];

export function LangSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const switchLocale = useSwitchLocale();
  const t = useT();

  return (
    <div
      className={cn("flex items-center", className)}
      role="group"
      aria-label={t.langAria}
    >
      {OPTIONS.map((code, i) => {
        const active = locale === code;
        return (
          <span key={code} className="inline-flex items-center">
            {i > 0 && (
              <span className="px-0.5 text-[0.65rem] text-subtle/50" aria-hidden>
                /
              </span>
            )}
            <button
              type="button"
              lang={code}
              onClick={() => switchLocale(code)}
              aria-pressed={active}
              aria-current={active ? "true" : undefined}
              className={cn(
                "h-11 px-1.5 text-[0.68rem] font-medium tracking-[0.16em]",
                active ? "text-parchment" : "text-subtle hover:text-parchment",
              )}
            >
              {code.toUpperCase()}
            </button>
          </span>
        );
      })}
    </div>
  );
}
