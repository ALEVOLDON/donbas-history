import { useCallback, useMemo, useSyncExternalStore } from "react";
import { useRouter, useRouterState } from "@tanstack/react-router";
import { ERAS, getEra } from "@/data/eras";
import type { Era } from "@/data/types";
import { localizeEra } from "./eras";
import { parseLocalePath, withLocalePrefix, type Locale } from "./locale";
import { getLocale, setLocale, subscribeLocale } from "./runtime";
import { getUi, type UiDict } from "./ui";

export function useLocale(): Locale {
  return useSyncExternalStore(subscribeLocale, getLocale, getLocale);
}

export function useT(): UiDict {
  const locale = useLocale();
  return getUi(locale);
}

export function useLocalizedEra(eraId?: string): Era {
  const locale = useLocale();
  const id = eraId;
  return useMemo(() => localizeEra(getEra(id ?? ""), locale), [id, locale]);
}

export function useLocalizedEras(): Era[] {
  const locale = useLocale();
  return useMemo(() => ERAS.map((era) => localizeEra(era, locale)), [locale]);
}

export function useSwitchLocale() {
  const router = useRouter();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const searchStr = useRouterState({ select: (s) => s.location.searchStr });
  const hash = useRouterState({ select: (s) => s.location.hash });

  return useCallback(
    (next: Locale) => {
      setLocale(next, true);
      const internal = parseLocalePath(pathname).pathname;
      const href = `${withLocalePrefix(internal, next)}${searchStr || ""}${hash || ""}`;
      // Same internal route is a no-op for navigate(), so replace the public URL.
      router.history.replace(href);
    },
    [router, pathname, searchStr, hash],
  );
}
