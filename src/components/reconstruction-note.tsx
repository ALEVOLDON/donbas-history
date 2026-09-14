import { mediaKind, type MediaKind } from "@/lib/media-kind";
import { useT } from "@/i18n";

export function ReconstructionNote({
  kind,
  src,
  artifactsPlate,
}: {
  kind?: MediaKind;
  src?: string;
  artifactsPlate?: string;
}) {
  const t = useT();
  const resolved = kind ?? mediaKind(src, { artifactsPlate });
  const text =
    resolved === "figure"
      ? t.figureNote
      : resolved === "plate"
        ? t.plateNote
        : t.reconstructionNote;
  return <p className="max-w-xl text-sm leading-relaxed text-subtle">{text}</p>;
}
