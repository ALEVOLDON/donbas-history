import { cn } from "@/lib/utils";
import { useT } from "@/i18n";
import type { Certainty } from "@/data/types";

const tone: Record<Certainty, string> = {
  known: "text-known",
  inferred: "text-inferred",
  reconstruction: "text-accent",
  unknown: "text-subtle",
};

export function CertaintyBadge({
  value,
  className,
}: {
  value: Certainty;
  className?: string;
}) {
  const t = useT();
  return (
    <span
      className={cn(
        "text-[0.68rem] tracking-[0.12em] uppercase",
        tone[value],
        className,
      )}
    >
      {t.certainty[value]}
    </span>
  );
}

export function FactList({
  facts,
}: {
  facts: { text: string; certainty: Certainty }[];
}) {
  return (
    <ul className="flex flex-col gap-7">
      {facts.map((f) => (
        <li key={f.text}>
          <CertaintyBadge value={f.certainty} />
          <p className="mt-2 max-w-prose text-[0.95rem] leading-relaxed text-muted">{f.text}</p>
        </li>
      ))}
    </ul>
  );
}
