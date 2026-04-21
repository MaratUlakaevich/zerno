import type { Localized } from "./i18n";

export type EventCategory =
  | "concert"
  | "lecture"
  | "dinner"
  | "exhibition";

export type ZEvent = {
  id: string;
  category: EventCategory;
  dateIso: string;
  durationMin: number;
  price: number | "free";
  place: Localized;
  image: string;
  title: Localized;
  description: Localized;
};

export const events: ZEvent[] = [
  {
    id: "e1",
    category: "dinner",
    dateIso: "2026-05-02T19:00:00+05:00",
    durationMin: 180,
    price: 4500,
    place: { ru: "Ресторан", en: "Restaurant", zh: "餐厅" },
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1400&q=80",
    title: {
      ru: "Ужин с шефом: пять злаков",
      en: "Chef's dinner: five grains",
      zh: "主厨晚宴:五谷",
    },
    description: {
      ru: "Сет из восьми подач, в каждой — отдельная история одного зерна",
      en: "Eight-course set, each course telling the story of one grain",
      zh: "八道菜套餐,每道菜讲述一种谷物的故事",
    },
  },
  {
    id: "e2",
    category: "concert",
    dateIso: "2026-05-09T20:00:00+05:00",
    durationMin: 120,
    price: 1800,
    place: { ru: "Конференц-зал", en: "Conference hall", zh: "会议厅" },
    image:
      "https://images.unsplash.com/photo-1511192336575-5a79af67a629?auto=format&fit=crop&w=1400&q=80",
    title: {
      ru: "Камерный оркестр «Канон»",
      en: "Kanon chamber orchestra",
      zh: "Kanon 室内乐团",
    },
    description: {
      ru: "Вивальди, Пярт и Губайдулина в акустике старой мануфактуры",
      en: "Vivaldi, Pärt and Gubaidulina in the acoustics of an old mill",
      zh: "维瓦尔第、帕尔特与古拜杜丽娜 — 在旧磨坊的声学中",
    },
  },
  {
    id: "e3",
    category: "lecture",
    dateIso: "2026-05-14T18:30:00+05:00",
    durationMin: 90,
    price: "free",
    place: { ru: "Музей, зал 3", en: "Museum, hall 3", zh: "博物馆 3 号厅" },
    image:
      "https://images.unsplash.com/photo-1528605105345-5344ea20e269?auto=format&fit=crop&w=1400&q=80",
    title: {
      ru: "Лекция «Что мы будем есть в 2050 году»",
      en: "Talk 'What we will eat in 2050'",
      zh: "讲座《2050 年我们吃什么》",
    },
    description: {
      ru: "Гость — биолог-футуролог Алина Саркисова",
      en: "Guest — biologist-futurist Alina Sarkisova",
      zh: "嘉宾:生物学家、未来学家阿林娜·萨尔基索娃",
    },
  },
  {
    id: "e4",
    category: "exhibition",
    dateIso: "2026-05-18T11:00:00+05:00",
    durationMin: 600,
    price: 800,
    place: { ru: "Музей", en: "Museum", zh: "博物馆" },
    image:
      "https://images.unsplash.com/photo-1518998053901-5348d3961a04?auto=format&fit=crop&w=1400&q=80",
    title: {
      ru: "Выставка «Линии поля»",
      en: "Exhibition 'Field lines'",
      zh: "展览《田野之线》",
    },
    description: {
      ru: "Современная фотография уральских пейзажей, 40 работ",
      en: "Contemporary photography of Ural landscapes, 40 works",
      zh: "乌拉尔风景的当代摄影,40 件作品",
    },
  },
  {
    id: "e5",
    category: "concert",
    dateIso: "2026-05-23T21:00:00+05:00",
    durationMin: 150,
    price: 2400,
    place: { ru: "Конференц-зал", en: "Conference hall", zh: "会议厅" },
    image:
      "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&w=1400&q=80",
    title: {
      ru: "Zventa Sventana — акустика",
      en: "Zventa Sventana — acoustic",
      zh: "Zventa Sventana — 原声",
    },
    description: {
      ru: "Фолк-рок и русская народная поэзия в уникальной аранжировке",
      en: "Folk rock and Russian folk poetry in a unique arrangement",
      zh: "民谣摇滚与俄罗斯民间诗歌的独特编排",
    },
  },
  {
    id: "e6",
    category: "dinner",
    dateIso: "2026-05-29T19:30:00+05:00",
    durationMin: 210,
    price: 6500,
    place: { ru: "Ресторан", en: "Restaurant", zh: "餐厅" },
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=1400&q=80",
    title: {
      ru: "Ужин с винами Крыма",
      en: "Crimean wine dinner",
      zh: "克里米亚葡萄酒晚宴",
    },
    description: {
      ru: "Шесть подач, шесть винодельческих хозяйств, дегустация с энологом",
      en: "Six courses, six wineries, tasting with an enologist",
      zh: "六道菜、六家酒庄、与酿酒师共品鉴",
    },
  },
];
