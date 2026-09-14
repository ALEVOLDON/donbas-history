import { Link } from "@tanstack/react-router";
import { useEra } from "@/data/use-era";
import { FactList } from "@/components/certainty";
import { useT } from "@/i18n";

export function EraContext() {
  const era = useEra();
  const t = useT();
  const cultures = Object.values(era.cultures);

  return (
    <section className="px-5 py-16 md:px-12 lg:px-16">
      <p className="label-caps text-accent">{t.context}</p>
      <h2 className="display mt-3 max-w-4xl text-3xl text-parchment md:text-5xl">
        {era.environment}
      </h2>

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cultures.map((c) => (
          <article key={c.name} className="rounded-[20px] bg-card p-5">
            <p className="label-caps text-accent">{c.short}</p>
            <h3 className="display mt-2 text-2xl text-parchment">{c.name}</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted">{c.summary}</p>
          </article>
        ))}
      </div>

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        <div>
          <p className="label-caps text-accent">{t.economy}</p>
          <div className="mt-4">
            <FactList facts={era.economy} />
          </div>
        </div>
        <div>
          <p className="label-caps text-accent">{t.beliefs}</p>
          <div className="mt-4">
            <FactList facts={era.religion} />
          </div>
        </div>
      </div>

      <div className="mt-12">
        <p className="label-caps text-accent">{t.languageWorld}</p>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">
          {era.languageDisclaimer}
        </p>
        <ul className="mt-5 grid gap-3 md:grid-cols-2">
          {era.languages.map((l) => (
            <li key={l.id} className="rounded-[16px] bg-card p-4">
              <h3 className="display text-xl text-parchment">{l.name}</h3>
              <p className="mt-2 text-sm text-muted">{l.sample.meaning}</p>
              <p className="mt-2 text-sm text-subtle">{l.sample.note}</p>
            </li>
          ))}
        </ul>
        <Link
          to="/voices"
          className="mt-4 inline-flex h-11 items-center text-[0.68rem] uppercase tracking-[0.14em] text-accent"
        >
          {t.voicesArrow}
        </Link>
      </div>
    </section>
  );
}
