import { getEra } from "@/data/eras";
import { localizeEra, useLocale } from "@/i18n";
import { useAppStore } from "@/store/app-store";
import { useMemo } from "react";

export function EraTransition() {
  const transitioning = useAppStore((s) => s.transitioning);
  const eraId = useAppStore((s) => s.eraId);
  const fromEraId = useAppStore((s) => s.fromEraId);
  const toEraId = useAppStore((s) => s.toEraId);
  const locale = useLocale();
  const era = useMemo(
    () => localizeEra(getEra(toEraId ?? eraId), locale),
    [eraId, toEraId, locale],
  );
  const from = useMemo(
    () => (fromEraId ? localizeEra(getEra(fromEraId), locale) : null),
    [fromEraId, locale],
  );

  if (!transitioning && !from) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-[60] overflow-hidden"
      aria-hidden={!transitioning}
    >
      {from && (
        <img
          src={from.heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
          style={{
            opacity: transitioning ? 0 : 1,
            filter: "saturate(0.7) brightness(0.7)",
            transition: "opacity 900ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        />
      )}
      <img
        src={era.heroImage}
        alt=""
        className="absolute inset-0 h-full w-full object-cover kenburns"
        style={{
          opacity: transitioning ? 1 : 0,
          transition: "opacity 1100ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
      <div className="absolute inset-0 scrim-hero" />
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <p className="text-sm tracking-wide text-parchment/70">{era.period}</p>
        <h2 className="display mt-4 text-4xl text-parchment md:text-7xl">{era.title}</h2>
        <p className="mt-4 text-sm text-parchment/75">{era.subtitle}</p>
      </div>
    </div>
  );
}
