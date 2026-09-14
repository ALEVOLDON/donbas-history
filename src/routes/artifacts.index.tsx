import { createFileRoute, Link } from "@tanstack/react-router";
import { useEra } from "@/data/use-era";
import { CertaintyBadge } from "@/components/certainty";
import { ObjectStill } from "@/components/object-still";
import { useT } from "@/i18n";

export const Route = createFileRoute("/artifacts/")({ component: ArtifactsPage });

function ArtifactsPage() {
  const era = useEra();
  const t = useT();

  return (
    <div className="page-pad pt-28 pb-16">
      <p className="text-sm text-muted">
        {t.artifactsKicker} · {era.date}
      </p>
      <h1 className="display mt-3 text-5xl text-parchment md:text-7xl">{t.artifactsTitle}</h1>
      <p className="mt-5 max-w-2xl leading-relaxed text-muted">{t.artifactsLead}</p>
      <div className="mt-12 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {era.artifacts.map((a) => (
          <Link
            key={a.id}
            to="/artifacts/$id"
            params={{ id: a.id }}
            className="group block"
          >
            <ObjectStill
              src={a.image}
              alt={a.name}
              name={a.name}
              material={a.material}
              artifactsPlate={era.artifactsPlate}
            />
            <div className="mt-4">
              <CertaintyBadge value={a.certainty} />
              <h2 className="display mt-2 text-2xl text-parchment">{a.name}</h2>
              <p className="mt-1 text-sm text-muted">
                {a.period} · {a.material}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
