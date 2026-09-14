import { useCallback, useRef, useState, type PointerEvent, type WheelEvent } from "react";
import { cn } from "@/lib/utils";
import type { Hotspot } from "@/data/types";
import { HotspotMark } from "@/components/hotspot";

type Props = {
  src: string;
  alt: string;
  hotspots?: Hotspot[];
  inspect?: boolean;
  onHotspot?: (hotspot: Hotspot) => void;
  className?: string;
  fit?: "cover" | "contain";
  aspect?: string;
};

/**
 * 2.5D image stage. Swap `src` for a GLB later via a sibling GlbStage —
 * the hotspot contract stays the same.
 */
export function ImageStage({
  src,
  alt,
  hotspots = [],
  inspect = false,
  onHotspot,
  className,
  fit = "cover",
  aspect = "2 / 3",
}: Props) {
  const [scale, setScale] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const drag = useRef<{ x: number; y: number; px: number; py: number } | null>(null);

  const onWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    setScale((s) => Math.min(2.4, Math.max(1, s - e.deltaY * 0.0015)));
  }, []);

  const onPointerDown = (e: PointerEvent) => {
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY, px: pan.x, py: pan.y };
  };
  const onPointerMove = (e: PointerEvent) => {
    if (!drag.current) return;
    setPan({
      x: drag.current.px + (e.clientX - drag.current.x),
      y: drag.current.py + (e.clientY - drag.current.y),
    });
  };
  const onPointerUp = () => {
    drag.current = null;
  };

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-background touch-none flex items-center justify-center",
        className,
      )}
      onWheel={onWheel}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
    >
      <div
        className={cn("relative", fit === "contain" ? "h-full max-w-full" : "h-full w-full")}
        style={fit === "contain" ? { aspectRatio: aspect } : undefined}
      >
        <img
          src={src}
          alt={alt}
          draggable={false}
          className={cn(
            "select-none",
            fit === "contain" ? "h-full w-full object-contain" : "absolute inset-0 h-full w-full object-cover",
          )}
          style={{
            transform: `translate(${pan.x}px, ${pan.y}px) scale(${scale})`,
          }}
        />
        {hotspots.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onHotspot?.(h);
            }}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${h.x}%`, top: `${h.y}%` }}
            aria-label={h.label}
          >
            <HotspotMark label={h.label} layout="side" quiet={!inspect} />
          </button>
        ))}
      </div>
    </div>
  );
}
