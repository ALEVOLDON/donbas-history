import { Link } from "@tanstack/react-router";
import { useEra } from "@/data/use-era";
import { CertaintyBadge } from "@/components/certainty";
import { useT } from "@/i18n";

export function EraPlate() {
  const era = useEra();
  const t = useT();
  const tools = era.artifacts.slice(0, 6);
  const life = era.buildings.slice(0, 4);
  const nature = era.nature.slice(0, 4);

  return (
    <section className="bg-card px-5 py-14 md:px-12 lg:px-16">
      <p className="label-caps text-accent">{t.dossier}</p>
      <h2 className="display mt-3 text-3xl text-parchment md:text-5xl">
        {era.period}
      </h2>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted md:text-base">
        {era.description}
      </p>

      <div className="mt-10 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
        <div>
          <p className="label-caps text-accent">{t.peopleOfTime}</p>
          <ul className="mt-4 flex flex-col gap-3">
            {era.people.map((p) => (
              <li key={p.id}>
                <Link
                  to="/people/$id"
                  params={{ id: p.id }}
                  className="flex items-center gap-3 rounded-[14px] p-1 hover:bg-raised"
                >
                  <img
                    src={p.portrait}
                    alt={p.name}
                    className="media size-14 shrink-0 rounded-[10px] object-cover object-top"
                  />
                  <div className="min-w-0">
                    <p className="display text-xl leading-tight text-parchment">{p.name}</p>
                    <p className="mt-0.5 truncate text-[0.62rem] uppercase tracking-[0.12em] text-subtle">
                      {p.role}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label-caps text-accent">{t.toolsAndThings}</p>
          <ul className="mt-4 flex flex-col gap-2">
            {tools.map((a) => (
              <li key={a.id}>
                <Link
                  to="/artifacts/$id"
                  params={{ id: a.id }}
                  className="flex items-center justify-between gap-3 rounded-[12px] px-1 py-2 hover:bg-raised"
                >
                  <span className="display text-lg text-parchment">{a.name}</span>
                  <CertaintyBadge value={a.certainty} />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label-caps text-accent">{t.lifeAndDwelling}</p>
          <ul className="mt-4 flex flex-col gap-3">
            {life.map((b) => (
              <li key={b.id}>
                <Link to="/world" search={{ spot: b.id }} className="block hover:text-parchment">
                  <p className="display text-lg text-parchment">{b.name}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted">{b.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
          <ul className="mt-4 flex flex-wrap gap-2">
            {era.activities.map((a) => (
              <li
                key={a}
                className="rounded-full px-3 py-1 text-[0.62rem] uppercase tracking-[0.12em] text-subtle shadow-[0_0_0_1px_color-mix(in_oklab,var(--color-parchment)_12%,transparent)]"
              >
                {a}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="label-caps text-accent">{t.natureAndMap}</p>
          <ul className="mt-4 flex flex-col gap-3">
            {nature.map((n) => (
              <li key={n.name}>
                <p className="display text-lg text-parchment">{n.name}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted">{n.note}</p>
              </li>
            ))}
          </ul>
          <Link to="/map" className="mt-4 block overflow-hidden rounded-[16px]">
            <img
              src={era.mapImage}
              alt={era.mapTitle}
              className="media h-32 w-full object-cover"
            />
            <p className="mt-2 text-[0.62rem] uppercase tracking-[0.14em] text-accent">
              {era.mapKicker} →
            </p>
          </Link>
        </div>
      </div>
    </section>
  );
}
