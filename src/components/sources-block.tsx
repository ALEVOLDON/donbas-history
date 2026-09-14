import type { Source } from "@/data/types";
import { useT } from "@/i18n";

export function SourcesBlock({ sources }: { sources: Source[] }) {
  const t = useT();
  if (!sources.length) return null;
  return (
    <section className="mt-20">
      <p className="text-sm text-muted">{t.sources}</p>
      <ul className="mt-4 flex flex-col">
        {sources.map((s) => (
          <li key={s.href} className="border-t border-border py-4">
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="text-sm text-parchment hover:text-accent"
            >
              {s.title}
            </a>
            {s.note && <p className="mt-1 text-sm text-muted">{s.note}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
