import type { Localized } from "./i18n";

export type WorkshopLevel =
  | "beginner"
  | "intermediate"
  | "advanced"
  | "all";

export type Workshop = {
  id: string;
  title: Localized;
  description: Localized;
  dateIso: string;
  durationMin: number;
  price: number;
  seatsLeft: number;
  level: WorkshopLevel;
  mentor: Localized;
  image: string;
};

export const workshops: Workshop[] = [
  {
    id: "w1",
    title: {
      ru: "Хлеб на закваске с нуля",
      en: "Sourdough bread from scratch",
      zh: "从零开始的酵种面包",
    },
    description: {
      ru: "Собственная закваска, деревенский каравай и тёплая дегустация с маслом",
      en: "Your own starter, a rustic loaf and a warm tasting with butter",
      zh: "自制酵种、乡村面包、涂黄油的热品鉴",
    },
    dateIso: "2026-04-26T11:00:00+05:00",
    durationMin: 180,
    price: 2500,
    seatsLeft: 3,
    level: "all",
    mentor: {
      ru: "Анна Лапина, шеф-пекарь",
      en: "Anna Lapina, head baker",
      zh: "主烘焙师 安娜·拉皮娜",
    },
    image:
      "https://images.unsplash.com/photo-1568376794508-ae52c6ab3929?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "w2",
    title: {
      ru: "Керамика: пиала на круге",
      en: "Ceramics: bowl on the wheel",
      zh: "陶艺:拉坯碗",
    },
    description: {
      ru: "Три часа у гончарного круга — и ваша собственная пиала",
      en: "Three hours at the potter's wheel — and your very own bowl",
      zh: "三小时拉坯 — 带走你自己的陶碗",
    },
    dateIso: "2026-04-29T18:00:00+05:00",
    durationMin: 150,
    price: 3000,
    seatsLeft: 6,
    level: "beginner",
    mentor: {
      ru: "Игорь Поздеев, керамист",
      en: "Igor Pozdeev, ceramist",
      zh: "陶艺家 伊戈尔·波兹杰耶夫",
    },
    image:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "w3",
    title: {
      ru: "Кулинарный класс: пельмени мира",
      en: "Cooking class: dumplings of the world",
      zh: "烹饪课:世界饺子",
    },
    description: {
      ru: "Русские пельмени, китайские цзяоцзы и итальянская равиоли за один вечер",
      en: "Russian pelmeni, Chinese jiaozi and Italian ravioli in one evening",
      zh: "一晚间完成俄式饺、中式饺与意式饺",
    },
    dateIso: "2026-05-03T14:00:00+05:00",
    durationMin: 240,
    price: 3500,
    seatsLeft: 4,
    level: "intermediate",
    mentor: {
      ru: "Андрей Коротков, шеф-повар",
      en: "Andrey Korotkov, chef",
      zh: "主厨 安德烈·科罗特科夫",
    },
    image:
      "https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "w4",
    title: {
      ru: "Арт-класс для детей: краски природы",
      en: "Kids' art class: colours of nature",
      zh: "儿童艺术课:自然的色彩",
    },
    description: {
      ru: "Натуральные пигменты из куркумы, свёклы и угля — для детей 6–12 лет",
      en: "Natural pigments from turmeric, beetroot and charcoal — for kids 6–12",
      zh: "来自姜黄、甜菜根与木炭的天然颜料 — 6–12 岁儿童",
    },
    dateIso: "2026-05-08T12:00:00+05:00",
    durationMin: 120,
    price: 1500,
    seatsLeft: 8,
    level: "all",
    mentor: {
      ru: "Мария Орехова, художница",
      en: "Maria Orekhova, artist",
      zh: "艺术家 玛丽亚·奥列霍娃",
    },
    image:
      "https://images.unsplash.com/photo-1503454537195-1dcabb73ffb9?auto=format&fit=crop&w=1400&q=80",
  },
  {
    id: "w5",
    title: {
      ru: "Круассаны и слоёное тесто",
      en: "Croissants and puff pastry",
      zh: "牛角包与千层酥",
    },
    description: {
      ru: "Продвинутый курс по ламинированному тесту: 24 слоя масла",
      en: "Advanced course in laminated dough: 24 layers of butter",
      zh: "千层面团进阶课:24 层黄油",
    },
    dateIso: "2026-05-12T19:00:00+05:00",
    durationMin: 180,
    price: 2800,
    seatsLeft: 5,
    level: "advanced",
    mentor: {
      ru: "Пьер Ламбер, пекарь (Лион)",
      en: "Pierre Lambert, baker (Lyon)",
      zh: "烘焙师 皮埃尔·朗贝尔(里昂)",
    },
    image:
      "https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&w=1400&q=80",
  },
];
