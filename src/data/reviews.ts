import type { Localized } from "./i18n";

export type Review = {
  id: string;
  name: Localized;
  role: Localized;
  rating: 1 | 2 | 3 | 4 | 5;
  text: Localized;
  avatar: string;
};

export const reviews: Review[] = [
  {
    id: "r1",
    name: { ru: "Мария Соловьёва", en: "Maria Solovyova", zh: "玛丽亚·索洛维约娃" },
    role: { ru: "фуд-блогер", en: "food blogger", zh: "美食博主" },
    rating: 5,
    text: {
      ru: "Были на ужине с шефом — это опыт, а не просто еда. Каждая подача — маленький спектакль, а музейная часть добавила смысла.",
      en: "We went to the chef's dinner — this is an experience, not just a meal. Every course is a little show, and the museum part gave it meaning.",
      zh: "参加了主厨晚宴 — 这是体验,不只是用餐。每一道菜都是一场小戏,博物馆部分赋予其意义。",
    },
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "r2",
    name: { ru: "Дмитрий Ковалёв", en: "Dmitry Kovalev", zh: "德米特里·科瓦廖夫" },
    role: { ru: "архитектор", en: "architect", zh: "建筑师" },
    rating: 5,
    text: {
      ru: "Реставрация старой мануфактуры сделана с таким вкусом, что хочется ходить сюда каждую неделю. Отдельный респект звуку в зале.",
      en: "The restoration of the old mill is done with such taste that you want to come back every week. Huge respect for the hall's acoustics.",
      zh: "旧磨坊的修复极具品味,让人每周都想来。特别赞赏礼堂的声学。",
    },
    avatar:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "r3",
    name: { ru: "Екатерина Жук", en: "Ekaterina Zhuk", zh: "叶卡捷琳娜·茹克" },
    role: { ru: "мама двух детей", en: "mother of two", zh: "两个孩子的妈妈" },
    rating: 5,
    text: {
      ru: "Дети в восторге от третьего зала и арт-класса. Мы с мужем — от вина и чизкейка. Идеальный семейный выходной.",
      en: "The kids loved the third hall and the art class. My husband and I loved the wine and cheesecake. A perfect family weekend.",
      zh: "孩子们爱上了第三展厅和艺术课。我和丈夫爱上了葡萄酒和芝士蛋糕。完美的家庭周末。",
    },
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "r4",
    name: { ru: "Артём Новиков", en: "Artem Novikov", zh: "阿尔乔姆·诺维科夫" },
    role: { ru: "CEO", en: "CEO", zh: "首席执行官" },
    rating: 4,
    text: {
      ru: "Проводили конференцию на 180 человек — команда Зерна взяла на себя всё. Мы только говорили со сцены.",
      en: "Hosted a conference for 180 people — the Zerno team took care of everything. We only had to speak on stage.",
      zh: "为 180 人举办会议 — Zerno 团队全包。我们只需上台讲话。",
    },
    avatar:
      "https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "r5",
    name: { ru: "Полина Миронова", en: "Polina Mironova", zh: "波琳娜·米罗诺娃" },
    role: { ru: "журналист", en: "journalist", zh: "记者" },
    rating: 5,
    text: {
      ru: "Сходила на лекцию о будущем еды — редкий формат для Челябинска. Плюс авторский аудиогид в музее.",
      en: "Went to the lecture about the future of food — a rare format for Chelyabinsk. Plus the author's audio guide in the museum.",
      zh: "参加了关于未来饮食的讲座 — 车里雅宾斯克少见的形式。还有博物馆的原创语音导览。",
    },
    avatar:
      "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "r6",
    name: { ru: "Сергей Ильин", en: "Sergey Ilyin", zh: "谢尔盖·伊林" },
    role: { ru: "фотограф", en: "photographer", zh: "摄影师" },
    rating: 5,
    text: {
      ru: "Свет — просто кайф. Каждый угол — готовый кадр. Мастер-класс по керамике тоже не подвёл.",
      en: "The light is gorgeous. Every corner is a ready-made frame. The ceramics workshop didn't disappoint either.",
      zh: "光线极美,每个角落都是现成的画面。陶艺工作坊也没让人失望。",
    },
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "r7",
    name: { ru: "Ольга Павлова", en: "Olga Pavlova", zh: "奥尔加·帕夫洛娃" },
    role: { ru: "винный эксперт", en: "wine expert", zh: "葡萄酒专家" },
    rating: 5,
    text: {
      ru: "Сомелье на ужине показал наше крымское вино с неожиданной стороны. Хочется повторить.",
      en: "The sommelier at the dinner showed our Crimean wine from an unexpected angle. I want to come back.",
      zh: "晚宴的侍酒师展现了克里米亚葡萄酒出乎意料的一面,想再来一次。",
    },
    avatar:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=200&h=200&q=80",
  },
  {
    id: "r8",
    name: { ru: "Илья Цветков", en: "Ilya Tsvetkov", zh: "伊利亚·茨维特科夫" },
    role: { ru: "предприниматель", en: "entrepreneur", zh: "企业家" },
    rating: 4,
    text: {
      ru: "Офис-пати на 60 человек прошла тепло. Меню и обслуживание на высоте.",
      en: "An office party for 60 people went warmly. Menu and service at the top level.",
      zh: "60 人办公室派对氛围温暖,菜单与服务一流。",
    },
    avatar:
      "https://images.unsplash.com/photo-1463453091185-61582044d556?auto=format&fit=crop&w=200&h=200&q=80",
  },
];
