import { useEffect, useRef } from "react";
import { eraIndex } from "@/data/eras";
import { useEra } from "@/data/use-era";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { useLocalizedEras, useT } from "@/i18n";

export function TimelineBar({
  compact = false,
}: {
  compact?: boolean;
}) {
  const era = useEra();
  const eras = useLocalizedEras();
  const t = useT();
  const setEra = useAppStore((s) => s.setEra);
  const idx = Math.max(0, eraIndex(era.id));
  const listRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const scroller = listRef.current;
    if (!scroller) return;
    const btn = scroller.querySelector<HTMLButtonElement>("[data-active='true']");
    if (!btn) return;
    const item = btn.parentElement;
    if (!item) return;
    const left = item.offsetLeft - scroller.clientWidth / 2 + item.offsetWidth / 2;
    scroller.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [era.id]);

  return (
    <div className="w-full">
      <div className={cn("px-5 md:px-6", compact ? "pt-1 pb-0" : "pt-3 pb-1")}>
        <input
          type="range"
          min={0}
          max={eras.length - 1}
          step={1}
          value={idx}
          aria-label={t.timelineAria}
          aria-valuetext={`${era.title} · ${era.date}`}
          onChange={(e) => {
            const next = eras[Number(e.target.value)];
            if (next) setEra(next.id);
          }}
          className="era-slider w-full"
          style={{ caretColor: "transparent" }}
          suppressHydrationWarning
        />
      </div>
      <ol
        ref={listRef}
        className="era-strip flex snap-x snap-mandatory overflow-x-auto px-2 pb-3 pt-1"
      >
        {eras.map((item) => {
          const active = item.id === era.id;
          return (
            <li key={item.id} className="snap-center">
              <button
                type="button"
                data-active={active ? "true" : "false"}
                onClick={() => setEra(item.id)}
                className={cn(
                  "flex min-h-11 min-w-[5.25rem] flex-col items-center justify-end px-3 py-1 whitespace-nowrap",
                  "transition-colors duration-200",
                  active ? "text-parchment" : "text-subtle hover:text-muted",
                )}
              >
                <span
                  className={cn(
                    "display leading-none tabular-nums whitespace-nowrap",
                    active ? "text-[1.35rem]" : "text-[0.95rem]",
                  )}
                >
                  {item.label}
                </span>
                <span
                  className={cn(
                    "mt-2 block h-px w-7",
                    active ? "bg-accent" : "bg-transparent",
                  )}
                />
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
