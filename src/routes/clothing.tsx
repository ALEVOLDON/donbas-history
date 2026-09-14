import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useEra } from "@/data/use-era";
import { CertaintyBadge } from "@/components/certainty";
import { ReconstructionNote } from "@/components/reconstruction-note";
import { mediaKind } from "@/lib/media-kind";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

export const Route = createFileRoute("/clothing")({ component: ClothingPage });

function ClothingPage() {
  const era = useEra();
  const t = useT();
  const [openId, setOpenId] = useState<string | null>(era.clothing[0]?.id ?? null);
  useEffect(() => {
    setOpenId(era.clothing[0]?.id ?? null);
  }, [era.id]);
  const open = era.clothing.find((c) => c.id === openId) ?? era.clothing[0];
  const openKind = mediaKind(open?.image, era);

  return (
    <div className="page-pad pt-24 pb-16">
      <p className="text-sm text-muted lg:hidden">
        {t.clothingKicker} · {era.date}
      </p>
      <h1 className="display mt-2 text-4xl text-parchment lg:hidden">{t.clothingTitle}</h1>

      <div className="mt-6 lg:mt-0 lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(17rem,0.85fr)] lg:items-start lg:gap-12">
        <div className="lg:sticky lg:top-20">
          {open?.image && (openKind === "object" || openKind === "figure") ? (
            <figure className="recon-figure">
              <img src={open.image} alt={open.name} decoding="async" />
            </figure>
          ) : (
            <p className="border-t border-border py-10 text-sm text-muted">{t.noVisual}</p>
          )}
        </div>

        <div className="mt-8 lg:mt-0">
          <p className="hidden text-sm text-muted lg:block">
            {t.clothingKicker} · {era.date}
          </p>
          <h1 className="display mt-2 hidden text-5xl text-parchment lg:block xl:text-6xl">
            {t.clothingTitle}
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-muted md:text-base">
            {era.clothingLead}
          </p>

          {open && (
            <article className="mt-8">
              <CertaintyBadge value={open.certainty} />
              <div className="mt-4">
                <ReconstructionNote kind={openKind} src={open.image} artifactsPlate={era.artifactsPlate} />
              </div>
              {open.slot && (
                <p className="mt-3 text-sm text-accent">{t.slots[open.slot]}</p>
              )}
              <h2 className="display mt-2 text-4xl text-parchment">{open.name}</h2>
              <dl className="mt-8 flex flex-col">
                <Row k={t.madeOf} v={open.material} />
                <Row k={t.purpose} v={open.purpose} />
                <Row
                  k={t.wornBy}
                  v={
                    open.wornBy
                      .map((id) => era.people.find((p) => p.id === id)?.name)
                      .filter(Boolean)
                      .join(" · ") || t.notTiedToFigure
                  }
                />
                <Row k={t.culturalContext} v={open.context} />
                <Row k={t.archaeologicalAnalogues} v={open.analogue} />
                <Row k={t.reliability} v={t.certaintyExplain[open.certainty]} />
              </dl>
            </article>
          )}

          <ul className="mt-10 flex flex-col">
            {era.clothing.map((c) => (
              <li key={c.id} className="border-t border-border">
                <button
                  type="button"
                  onClick={() => setOpenId(c.id)}
                  className={cn(
                    "flex min-h-11 w-full items-baseline justify-between gap-4 py-4 text-left",
                    openId === c.id ? "text-parchment" : "text-muted hover:text-parchment",
                  )}
                >
                  <span className="display text-2xl">{c.name}</span>
                  {c.slot && (
                    <span className="shrink-0 text-sm text-subtle">{t.slots[c.slot]}</span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <section className="mt-20">
        <h2 className="display text-3xl text-parchment">{t.materialsOfEra}</h2>
        <figure className="recon-still mt-6">
          <img
            src={era.materialsImage}
            alt={t.materialsAlt}
            loading="lazy"
            decoding="async"
          />
        </figure>
        <dl className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {era.materials.map((m) => (
            <div key={m.id}>
              <dt className="display text-xl text-parchment">{m.name}</dt>
              <dd className="mt-2 text-sm leading-relaxed text-muted">{m.note}</dd>
            </div>
          ))}
        </dl>
      </section>

      {(era.footwearImage || era.headwearImage) && (
        <div className="mt-16 grid gap-8 md:grid-cols-2">
          {era.footwearImage && (
            <figure>
              <div className="recon-still">
                <img src={era.footwearImage} alt={t.footwear} loading="lazy" decoding="async" />
              </div>
              <figcaption className="mt-3 text-sm text-muted">{t.footwear}</figcaption>
            </figure>
          )}
          {era.headwearImage && (
            <figure>
              <div className="recon-still">
                <img src={era.headwearImage} alt={t.headwear} loading="lazy" decoding="async" />
              </div>
              <figcaption className="mt-3 text-sm text-muted">{t.headwear}</figcaption>
            </figure>
          )}
        </div>
      )}
    </div>
  );
}

function Row({ k, v }: { k: string; v: string }) {
  return (
    <div className="border-t border-border py-4">
      <dt className="text-sm text-accent">{k}</dt>
      <dd className="mt-2 text-sm leading-relaxed text-muted">{v}</dd>
    </div>
  );
}
