import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ChevronDown } from "lucide-react";
import { useEra } from "@/data/use-era";
import { useAppStore } from "@/store/app-store";
import { cn } from "@/lib/utils";
import { useLocalizedEras, useT } from "@/i18n";

export function EraPicker() {
  const era = useEra();
  const eras = useLocalizedEras();
  const t = useT();
  const setEra = useAppStore((s) => s.setEra);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDoc = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onDoc);
    return () => document.removeEventListener("mousedown", onDoc);
  }, []);

  return (
    <div ref={ref} className="relative flex min-w-0 items-center gap-3">
      <Link to="/" className="flex min-w-0 flex-col leading-none">
        <span className="text-[0.7rem] tracking-wide text-accent">{era.date}</span>
        <span className="display text-[1.45rem] text-parchment">{t.appName}</span>
      </Link>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="hidden h-11 shrink-0 items-center gap-2 px-2 md:inline-flex"
        aria-expanded={open}
        aria-label={t.pickEra}
      >
        <span className="flex max-w-[14rem] flex-col items-start leading-none">
          <span className="truncate text-[0.7rem] text-muted">{era.period}</span>
          <span className="display mt-1 truncate text-lg text-parchment">{era.title}</span>
        </span>
        <ChevronDown
          className={cn(
            "size-3.5 text-muted transition-transform duration-200",
            open && "rotate-180",
          )}
        />
      </button>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex size-11 shrink-0 items-center justify-center md:hidden"
        aria-expanded={open}
        aria-label={t.pickEra}
      >
        <ChevronDown className={cn("size-4 text-parchment", open && "rotate-180")} />
      </button>

      {open ? (
        <div className="absolute left-0 top-full z-50 mt-2 w-[min(92vw,26rem)] max-h-[min(70vh,34rem)] overflow-y-auto bg-card p-2 shadow-elev hairline">
          <p className="mb-2 px-3 pt-2 text-sm text-muted">{t.yearsSpan}</p>
          <ol className="flex flex-col">
            {eras.map((e) => (
              <li key={e.id}>
                <button
                  type="button"
                  onClick={() => {
                    setEra(e.id);
                    setOpen(false);
                  }}
                  className={cn(
                    "flex w-full items-baseline justify-between gap-4 px-3 py-2.5 text-left",
                    e.id === era.id ? "bg-raised" : "hover:bg-raised/60",
                  )}
                >
                  <span className="display text-lg text-parchment">{e.title}</span>
                  <span className="shrink-0 text-sm tabular-nums text-accent">{e.label}</span>
                </button>
              </li>
            ))}
          </ol>
        </div>
      ) : null}
    </div>
  );
}
