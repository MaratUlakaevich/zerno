import type { Localized } from "./i18n";

export type Hall = {
  id: "history" | "culture" | "future";
  number: string;
  title: Localized;
  subtitle: Localized;
  description: Localized;
  image: string;
  highlights: { title: Localized; description: Localized }[];
};

export const halls: Hall[] = [
  {
    id: "history",
    number: "01",
    title: {
      ru: "История хлеба",
      en: "The history of bread",
      zh: "面包的历史",
    },
    subtitle: {
      ru: "От древних зёрен до индустриальных мельниц",
      en: "From ancient grains to industrial mills",
      zh: "从古代谷物到工业磨坊",
    },
    description: {
      ru: "Путешествие сквозь 10 000 лет: первые посевы Плодородного полумесяца, римские пекарни, средневековые гильдии, мукомольные мануфактуры Урала и хлеб блокадного Ленинграда.",
      en: "A journey through 10,000 years: the first sowings of the Fertile Crescent, Roman bakeries, medieval guilds, Ural flour mills and the bread of besieged Leningrad.",
      zh: "穿越一万年的旅程:新月沃土的最早播种、罗马面包房、中世纪行会、乌拉尔面粉厂和列宁格勒围城面包。",
    },
    image:
      "https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=1600&q=80",
    highlights: [
      {
        title: {
          ru: "Аутентичные артефакты",
          en: "Original artefacts",
          zh: "原版文物",
        },
        description: {
          ru: "Серпы, жернова, формы и инструменты XII–XX вв.",
          en: "Sickles, millstones, moulds and tools of the 12th–20th c.",
          zh: "12—20 世纪的镰刀、磨石、模具与工具。",
        },
      },
      {
        title: {
          ru: "Авторский аудиогид",
          en: "Author's audio guide",
          zh: "原创语音导览",
        },
        description: {
          ru: "Голосом Сергея Чонишвили — 45 минут историй.",
          en: "Voiced by Sergey Chonishvili — 45 minutes of stories.",
          zh: "由谢尔盖·乔尼什维利配音 — 45 分钟故事。",
        },
      },
      {
        title: {
          ru: "Дегустация в финале",
          en: "Tasting at the finale",
          zh: "尾声品鉴",
        },
        description: {
          ru: "Хлеб по рецептам разных эпох — от лепёшки до бородинского.",
          en: "Bread from recipes of different eras — from flatbread to Borodinsky.",
          zh: "不同时代的面包配方 — 从扁饼到博罗金诺。",
        },
      },
    ],
  },
  {
    id: "culture",
    number: "02",
    title: {
      ru: "Культура зерна",
      en: "The culture of grain",
      zh: "谷物文化",
    },
    subtitle: {
      ru: "Зерно в искусстве и культуре народов мира",
      en: "Grain in the art and culture of the peoples of the world",
      zh: "谷物在世界各民族艺术与文化中",
    },
    description: {
      ru: "Зал-обсерватория: иконы и натюрморты, японская керамика, хлебные ритуалы славян и скандинавов, видеоарт о современных пекарях со всего света.",
      en: "Observatory hall: icons and still lifes, Japanese ceramics, bread rituals of Slavs and Scandinavians, and video art about contemporary bakers from around the world.",
      zh: "观察展厅:圣像与静物、日本陶器、斯拉夫与北欧的面包仪式,以及当代世界各地烘焙师的影像艺术。",
    },
    image:
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=1600&q=80",
    highlights: [
      {
        title: {
          ru: "Коллекция живописи",
          en: "Painting collection",
          zh: "绘画收藏",
        },
        description: {
          ru: "12 работ из частных собраний России и Европы.",
          en: "12 works from private collections of Russia and Europe.",
          zh: "来自俄罗斯与欧洲私人收藏的 12 件作品。",
        },
      },
      {
        title: {
          ru: "Видео-инсталляция",
          en: "Video installation",
          zh: "影像装置",
        },
        description: {
          ru: "Многоканальное видео «Хлеб мира» — 7 пекарен с 5 континентов.",
          en: "Multi-channel video 'Bread of the World' — 7 bakeries from 5 continents.",
          zh: "多频影像《世界之面包》— 来自 5 大洲的 7 家面包房。",
        },
      },
      {
        title: {
          ru: "Тактильная экспозиция",
          en: "Tactile exhibition",
          zh: "触觉展区",
        },
        description: {
          ru: "Можно потрогать всё — от сорта пшеницы до закваски.",
          en: "You can touch everything — from wheat varieties to sourdough.",
          zh: "一切皆可触摸 — 从小麦品种到酵种。",
        },
      },
    ],
  },
  {
    id: "future",
    number: "03",
    title: {
      ru: "Будущее питания",
      en: "The future of food",
      zh: "饮食的未来",
    },
    subtitle: {
      ru: "Интерактивная экспозиция о следующих 30 годах",
      en: "An interactive exhibition about the next 30 years",
      zh: "关于未来 30 年的互动展览",
    },
    description: {
      ru: "Лаборатория, где можно вырастить миниатюрное поле, попробовать клеточное мясо и узнать, какие злаки накормят планету в 2055 году.",
      en: "A lab where you can grow a miniature field, taste cell-cultivated meat and learn which grains will feed the planet in 2055.",
      zh: "一座实验室,你可以种植微型麦田,品尝细胞培养肉,并了解哪些谷物将在 2055 年养活地球。",
    },
    image:
      "https://images.unsplash.com/photo-1606787366850-de6330128bfc?auto=format&fit=crop&w=1600&q=80",
    highlights: [
      {
        title: {
          ru: "VR-экскурсия",
          en: "VR tour",
          zh: "VR 导览",
        },
        description: {
          ru: "10-минутный полёт над фермой будущего.",
          en: "A 10-minute flight over the farm of the future.",
          zh: "在未来农场上空进行 10 分钟飞行。",
        },
      },
      {
        title: {
          ru: "Дегустационный модуль",
          en: "Tasting module",
          zh: "品鉴模块",
        },
        description: {
          ru: "Растительное мясо, водоросли, насекомые-снеки.",
          en: "Plant-based meat, algae, insect snacks.",
          zh: "植物肉、海藻、昆虫小食。",
        },
      },
      {
        title: {
          ru: "Детская зона",
          en: "Kids' zone",
          zh: "儿童区",
        },
        description: {
          ru: "Интерактивная карта мировых злаков и игровой огород.",
          en: "An interactive map of world grains and a play garden.",
          zh: "互动世界谷物地图与游乐花园。",
        },
      },
    ],
  },
];
