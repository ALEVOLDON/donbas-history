import type { Era } from "@/data/types";
import type { Locale } from "../locale";
import { applyEraPack, type EraPack } from "../pack";
import { paleoEn } from "./paleo";
import { neoEn } from "./neo";
import { bronzeEn } from "./bronze";
import { scythianEn } from "./scythian";
import { migrationEn } from "./migration";
import { saltovoEn } from "./saltovo";
import { cumanEn } from "./cuman";
import { frontierEn } from "./frontier";
import { cossackEn } from "./cossack";
import { industryEn } from "./industry";
import { donbassEn } from "./donbass";
import { industrialXxEn } from "./industrial-xx";
import { xxiEn } from "./xxi";
import { todayEn } from "./today";

const PACKS: Record<string, EraPack> = {
  paleo: paleoEn,
  neo: neoEn,
  bronze: bronzeEn,
  scythian: scythianEn,
  migration: migrationEn,
  "era-800": saltovoEn,
  cuman: cumanEn,
  frontier: frontierEn,
  cossack: cossackEn,
  industry: industryEn,
  donbass: donbassEn,
  "industrial-xx": industrialXxEn,
  xxi: xxiEn,
  today: todayEn,
};

export function localizeEra(era: Era, locale: Locale): Era {
  if (locale === "ru") return era;
  const pack = PACKS[era.id];
  if (!pack) return era;
  return applyEraPack(era, pack);
}

export function localizeEras(eras: Era[], locale: Locale): Era[] {
  if (locale === "ru") return eras;
  return eras.map((era) => localizeEra(era, locale));
}
