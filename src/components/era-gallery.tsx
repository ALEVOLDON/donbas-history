import { useEffect, useRef } from "react";
import { useEra } from "@/data/use-era";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";
import { useLocalizedEras } from "@/i18n";

export function EraGallery() {
  const era = useEra();
  const eras = useLocalizedEras();
  const setEra = useAppStore((s) => s.setEra);
  const listRef = useRef<HTMLOListElement>(null);
  const activeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const btn = activeRef.current;
    const scroller = listRef.current;
    if (!btn || !scroller) return;
    const item = btn.parentElement;
    if (!item) return;
    const left = item.offsetLeft - scroller.clientWidth / 2 + item.offsetWidth / 2;
    scroller.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
  }, [era.id]);

  return (
    <ol ref={listRef} className="flex gap-3 overflow-x-auto pb-2">
      {eras.map((item) => {
        const active = item.id === era.id;
        return (
          <li key={item.id} className="w-[11.5rem] shrink-0 sm:w-52">
            <button
              type="button"
              ref={active ? activeRef : undefined}
              onClick={() => setEra(item.id)}
              className={cn(
                "w-full overflow-hidden rounded-[16px] text-left transition-transform duration-200",
                "active:scale-[0.96]",
                active ? "bg-raised" : "bg-card hover:bg-raised/80",
              )}
            >
              <img
                src={item.heroImage}
                alt=""
                className="media aspect-[16/9] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <span className="flex flex-col gap-1 px-3 py-2.5">
                <span
                  className={cn(
                    "text-[0.58rem] uppercase tracking-[0.14em]",
                    active ? "text-accent" : "text-subtle",
                  )}
                >
                  {item.label}
                </span>
                <span className="display truncate text-lg leading-tight text-parchment">
                  {item.title}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
