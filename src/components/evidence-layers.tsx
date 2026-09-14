import { useState } from "react";
import type { Artifact } from "@/data/types";
import { CertaintyBadge } from "@/components/certainty";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

type Layer = "reconstruction" | "evidence" | "unknown";

export function EvidenceLayers({ item }: { item: Artifact }) {
  const t = useT();
  const [layer, setLayer] = useState<Layer>("reconstruction");
  const tabs: { id: Layer; label: string }[] = [
    { id: "reconstruction", label: t.evidenceReconstruction },
    { id: "evidence", label: t.evidenceFind },
    { id: "unknown", label: t.evidenceUnknown },
  ];

  return (
    <div className="mt-10">
      <div className="flex flex-wrap gap-5" role="tablist" aria-label={t.evidenceAria}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={layer === tab.id}
            onClick={() => setLayer(tab.id)}
            className={cn(
              "h-11 border-b text-sm tracking-wide",
              layer === tab.id
                ? "border-accent text-parchment"
                : "border-transparent text-muted hover:text-parchment",
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-8 max-w-xl text-sm leading-relaxed text-muted">
        {layer === "reconstruction" && (
          <p>
            {t.evidenceReconstructionBody} {item.context}
          </p>
        )}
        {layer === "evidence" && (
          <div className="flex flex-col gap-5">
            <p>
              {t.evidenceFindLead} {item.analogue}.
            </p>
            <p>
              {item.period} · {item.material}
            </p>
            <CertaintyBadge value={item.certainty} />
          </div>
        )}
        {layer === "unknown" && (
          <p>{t.evidenceUnknownBody(item.name)}</p>
        )}
      </div>
    </div>
  );
}
