import { createFileRoute, Link } from "@tanstack/react-router";
import { useEra } from "@/data/use-era";
import { useT } from "@/i18n";

export const Route = createFileRoute("/people/")({ component: PeoplePage });

function PeoplePage() {
  const era = useEra();
  const t = useT();

  return (
    <div className="page-pad pt-28 pb-16">
      <p className="text-sm text-muted">
        {t.peopleKicker} · {era.date}
      </p>
      <h1 className="display mt-3 text-5xl text-parchment md:text-7xl">{t.peopleTitle}</h1>
      <p className="mt-5 max-w-2xl leading-relaxed text-muted">{era.peopleLead}</p>
      <div className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 xl:grid-cols-3">
        {era.people.map((p) => (
          <Link
            key={p.id}
            to="/people/$id"
            params={{ id: p.id }}
            className="group block"
          >
            <div className="overflow-hidden">
              <img
                src={p.portrait}
                alt={p.name}
                loading="lazy"
                decoding="async"
                className="aspect-[2/3] w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
              />
            </div>
            <p className="mt-4 text-sm text-accent">
              {era.cultures[p.cultureId]?.short ?? p.role}
            </p>
            <h2 className="display mt-1 text-3xl text-parchment">{p.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
