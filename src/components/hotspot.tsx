import { cn } from "@/lib/utils";

export function HotspotMark({
  label,
  active = false,
  quiet = false,
  layout = "stack",
  className,
}: {
  label: string;
  active?: boolean;
  quiet?: boolean;
  layout?: "stack" | "side";
  className?: string;
}) {
  return (
    <span
      className={cn(
        "hotspot",
        active && "is-on",
        quiet && "hotspot-quiet",
        layout === "side" && "is-side",
        className,
      )}
    >
      <span className="hotspot-ring" />
      <span className="hotspot-label">{label}</span>
    </span>
  );
}
