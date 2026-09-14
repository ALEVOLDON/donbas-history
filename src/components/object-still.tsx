import { mediaKind } from "@/lib/media-kind";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

export function ObjectStill({
  src,
  alt,
  name,
  material,
  artifactsPlate,
  className,
}: {
  src?: string;
  alt: string;
  name: string;
  material?: string;
  artifactsPlate?: string;
  className?: string;
}) {
  const t = useT();
  const kind = mediaKind(src, { artifactsPlate });

  if (kind === "object" && src) {
    return (
      <div className={cn("flex items-center justify-center bg-raised", className)}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="vitrine max-h-full max-w-full object-contain p-6"
        />
      </div>
    );
  }

  if (kind === "figure" && src) {
    return (
      <figure className={cn("bg-raised", className)}>
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="aspect-[2/3] w-full object-cover object-top"
        />
        <figcaption className="px-4 py-3 text-sm text-subtle">{t.figureNote}</figcaption>
      </figure>
    );
  }

  return (
    <div
      className={cn(
        "flex aspect-square flex-col justify-end bg-raised px-5 py-5",
        className,
      )}
    >
      <p className="text-[0.68rem] tracking-[0.14em] uppercase text-accent">{t.noSeparateImage}</p>
      <p className="display mt-3 text-3xl leading-tight text-parchment">{name}</p>
      {material ? <p className="mt-2 text-sm text-muted">{material}</p> : null}
    </div>
  );
}
