import {
  artifacts,
  buildings,
  clothing,
  cultures,
  dayPhases,
  languages,
  LANGUAGE_DISCLAIMER,
  mapPins,
  materials,
  people,
  quote,
} from "../catalog";
import type { Era } from "../types";
import { ERA_MUSIC } from "../music";
import { f } from "./helpers";

export const saltovoEra: Era = {
  id: "era-800",
  music: ERA_MUSIC["era-800"],
  year: 800,
  date: "~800 н.э.",
  label: "800 н.э.",
  title: "Северский Донец",
  subtitle: "Около 800 года",
  kicker: "Донбасс",
  description:
    "Салтово-маяцкая культура. Лесостепь и степь Северского Донца: аланы, тюркские группы хазарского круга и ранние славяне.",
  period: "Салтово-маяцкий мир · Хазарский каганат",
  environment:
    "Лесостепное пограничье: дубравы и открытая степь, река как дорога, укреплённые поселения и катакомбные могильники.",
  homeLead:
    "Исследуйте людей, поселения и культуры, которые существовали здесь более тысячи лет назад.",
  peopleTitle: "Пять фигур одного пограничья",
  peopleLead:
    "Не один народ. Аланы, тюркские группы хазарского круга и ранние славяне делили лесостепь. Ниже — типы, не портреты конкретных людей.",
  clothingLead:
    "Нажимайте на вещи. Каждая карточка говорит, что известно, что предполагается и где начинается реконструкция.",
  worldTitle: "Поселение у Северского Донца",
  worldLead:
    "Реконструкция по типу салтово-маяцких памятников, не план одного раскопа. Нажмите на точку.",
  mapTitle: "Лесостепь и степь",
  mapKicker: "Карта · ~800 н.э.",
  quote,
  heroImage: "/images/hero.jpg",
  worldImage: "/images/world.jpg",
  mapImage: "/images/map.jpg",
  materialsImage: "/images/materials.jpg",
  footwearImage: "/images/footwear.jpg",
  headwearImage: "/images/headwear.jpg",
  artifactsPlate: "/images/artifacts-plate.jpg",
  tint: "oklch(0.45 0.06 70)",
  sound: {
    wind: 0.22,
    water: 0.12,
    fire: 0.04,
    animals: 0.06,
    work: 0.08,
    horses: 0.1,
    industrial: 0,
    urban: 0,
    birds: 0.05,
  },
  cultures,
  clothing,
  artifacts,
  people,
  buildings,
  worldHotspots: [
    { id: "wall", label: "Поселение", x: 29, y: 20, kind: "spot" },
    { id: "people", label: "Люди", x: 47, y: 66, kind: "route", to: "/people" },
    { id: "smithy", label: "Ремесла", x: 20, y: 40, kind: "spot" },
    { id: "stable", label: "Лошади", x: 11, y: 56, kind: "spot" },
    { id: "gear", label: "Оружие", x: 37, y: 30, kind: "route", to: "/artifacts" },
    { id: "cloth", label: "Одежда", x: 68, y: 34, kind: "route", to: "/clothing" },
    { id: "houses", label: "Жилища", x: 44, y: 44, kind: "spot" },
    { id: "field", label: "Земледелие", x: 80, y: 52, kind: "spot" },
    { id: "river", label: "Река", x: 56, y: 84, kind: "spot" },
  ],
  mapPins,
  dayPhases,
  languages,
  languageDisclaimer: LANGUAGE_DISCLAIMER,
  materials,
  sources: [
    {
      title: "Салтово-маяцкая культура — обзор ареала и памятников",
      href: "https://ru.wikipedia.org/wiki/%D0%A1%D0%B0%D0%BB%D1%82%D0%BE%D0%B2%D0%BE-%D0%BC%D0%B0%D1%8F%D1%86%D0%BA%D0%B0%D1%8F_%D0%BA%D1%83%D0%BB%D1%8C%D1%82%D1%83%D1%80%D0%B0",
      note: "Сводка по Верхнему Салтову, Маяцкому и широкому кругу.",
    },
    {
      title: "Кравченко Э. Е. Сидоровский археологический комплекс на Северском Донце",
      href: "https://cyberleninka.ru/article/n/sidorovskiy-arheologicheskiy-kompleks-na-r-severskiy-donets",
      note: "Крупнейшее раннесредневековое поселение среднего течения Донца.",
    },
    {
      title: "Плетнёва С. А. Салтово-маяцкая культура (классические работы)",
      href: "https://www.e-anthropology.com/English/Catalog/Archaeology/STM_DWL_tagj_48HYfAhEotyd.aspx",
      note: "Аланский лесостепной и тюркский степной варианты.",
    },
    {
      title: "Шрамко Б. А. Древности Северского Донца. Харьков, 1962",
      href: "http://kronk.spb.ru/library/shramko-ba-1962.htm",
      note: "Сводка памятников бассейна от камня до Древней Руси.",
    },
  ],
  sites: [
    {
      name: "Верхний Салтов",
      note: "Эталонный катакомбный могильник и городище на Донце (Харьковская область).",
      certainty: "known",
    },
    {
      name: "Сидорово",
      note: "Крупный комплекс в среднем течении Донца: городище, селища, некрополи.",
      certainty: "known",
    },
    {
      name: "Маяцкое городище",
      note: "Белокаменное укрепление на Тихой Сосне, дало имя культуре вместе с Салтовом.",
      certainty: "known",
    },
  ],
  religion: [
    f("Погребальный обряд разнообразен: катакомбы, ямы, иногда кремации — единого «храма» нет.", "known"),
    f("Часть поздних комплексов несёт следы ислама и христианства без господства одной религии.", "inferred"),
    f("Конкретные молитвы и имена богов для двора на этой точке Донца неизвестны.", "unknown"),
  ],
  economy: [
    f("Сочетание земледелия, скотоводства, чёрной металлургии и дальней торговли.", "known"),
    f("Импорт: стекло, иногда шёлк, амфорная тара.", "known"),
    f("Доля пашни и стада на каждом участке реки разная.", "inferred"),
  ],
  activities: ["Кузница", "Поле", "Река", "Всадники", "Ткачество", "Торговый обмен"],
  nature: [
    { name: "Лесостепь", note: "Дубравы и открытая степь на одной реке." },
    { name: "Северский Донец", note: "Дорога, рыба, вода." },
    { name: "Конь", note: "Основа степной подвижности." },
    { name: "Пашня", note: "Просо, ячмень, пшеница — по находкам зёрен." },
  ],
};
