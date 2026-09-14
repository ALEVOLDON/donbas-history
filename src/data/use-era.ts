import { getEra } from "@/data/eras";
import { localizeEra } from "@/i18n/eras";
import { useLocale } from "@/i18n/hooks";
import { useAppStore } from "@/store/app-store";
import { useMemo } from "react";

export function useEra() {
  const eraId = useAppStore((s) => s.eraId);
  const locale = useLocale();
  return useMemo(() => localizeEra(getEra(eraId), locale), [eraId, locale]);
}

export function useEraId() {
  return useAppStore((s) => s.eraId);
}
