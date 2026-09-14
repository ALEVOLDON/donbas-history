export type MediaKind = "object" | "figure" | "plate" | "none";

const PLATE = /(?:artifacts-plate|artifacts\.jpg|materials\.jpg)$/i;
const FIGURE = /(?:\/people\/|\/person-)/i;

export function mediaKind(
  src: string | undefined,
  era?: { artifactsPlate?: string },
): MediaKind {
  if (!src) return "none";
  if (era?.artifactsPlate && src === era.artifactsPlate) return "plate";
  if (PLATE.test(src)) return "plate";
  if (FIGURE.test(src)) return "figure";
  return "object";
}
