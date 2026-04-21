import type { Localized } from "./i18n";

export type MenuCategory = "breakfast" | "mains" | "desserts" | "drinks";

export type MenuItem = {
  id: string;
  category: MenuCategory;
  name: Localized;
  description: Localized;
  price: number;
  image: string;
  tag?: "bestseller" | "new" | "veg";
};

export const menu: MenuItem[] = [
  // Завтраки
  {
    id: "b1",
    category: "breakfast",
    name: {
      ru: "Каша из 5 злаков с инжиром",
      en: "5-grain porridge with figs",
      zh: "无花果五谷粥",
    },
    description: {
      ru: "Полба, овёс, рожь, ячмень, киноа, томлёные с молоком и кленовым сиропом",
      en: "Spelt, oats, rye, barley and quinoa simmered in milk with maple syrup",
      zh: "斯佩尔特小麦、燕麦、黑麦、大麦与藜麦,用牛奶与枫糖浆慢煮",
    },
    price: 420,
    image:
      "https://images.unsplash.com/photo-1533089860892-a7c6f0a88666?auto=format&fit=crop&w=900&q=80",
    tag: "bestseller",
  },
  {
    id: "b2",
    category: "breakfast",
    name: {
      ru: "Сырники из домашнего творога",
      en: "Curd cheese pancakes",
      zh: "自制凝乳奶酪饼",
    },
    description: {
      ru: "С густой сметаной и вареньем из жимолости",
      en: "Served with thick sour cream and honeysuckle jam",
      zh: "搭配浓稠酸奶油与忍冬果酱",
    },
    price: 350,
    image:
      "https://images.unsplash.com/photo-1484723091739-30a097e8f929?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b3",
    category: "breakfast",
    name: {
      ru: "Авокадо-тост на ржаном",
      en: "Avocado toast on rye",
      zh: "黑麦牛油果吐司",
    },
    description: {
      ru: "Цельнозерновой ржаной хлеб, авокадо, томаты конкассе, семена",
      en: "Wholegrain rye bread, avocado, tomato concassé, seeds",
      zh: "全麦黑麦面包、牛油果、番茄丁、种子",
    },
    price: 520,
    image:
      "https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=900&q=80",
    tag: "veg",
  },
  {
    id: "b4",
    category: "breakfast",
    name: {
      ru: "Бенедикт с лососем",
      en: "Salmon eggs Benedict",
      zh: "三文鱼班尼迪克蛋",
    },
    description: {
      ru: "Слабосолёный лосось, английская булочка, голландез на тимьяне",
      en: "Lightly cured salmon, English muffin, thyme hollandaise",
      zh: "微腌三文鱼、英式松饼、百里香荷兰酱",
    },
    price: 640,
    image:
      "https://images.unsplash.com/photo-1493770348161-369560ae357d?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "b5",
    category: "breakfast",
    name: {
      ru: "Завтрак фермера",
      en: "Farmer's breakfast",
      zh: "农夫早餐",
    },
    description: {
      ru: "Яичница, домашняя колбаса, гриль-овощи, фермерский хлеб",
      en: "Fried eggs, house sausage, grilled vegetables, farmer's bread",
      zh: "煎蛋、自制香肠、烤蔬菜、农夫面包",
    },
    price: 750,
    image:
      "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?auto=format&fit=crop&w=900&q=80",
  },

  // Основные
  {
    id: "m1",
    category: "mains",
    name: {
      ru: "Котлета из бычка с пюре",
      en: "Beef cutlet with mash",
      zh: "黄牛肉饼配土豆泥",
    },
    description: {
      ru: "Уральский бычок, картофельное пюре с маслом и копчёный лук",
      en: "Ural beef, butter mash and smoked onion",
      zh: "乌拉尔牛肉、奶油土豆泥与烟熏洋葱",
    },
    price: 890,
    image:
      "https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=900&q=80",
    tag: "bestseller",
  },
  {
    id: "m2",
    category: "mains",
    name: {
      ru: "Пельмени с уткой",
      en: "Duck pelmeni",
      zh: "鸭肉饺",
    },
    description: {
      ru: "Тончайшее тесто, конфи из утки, бульон с эстрагоном",
      en: "Delicate dough, duck confit, tarragon broth",
      zh: "薄面皮、油封鸭肉、龙蒿高汤",
    },
    price: 1280,
    image:
      "https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "m3",
    category: "mains",
    name: {
      ru: "Стейк рибай dry-aged",
      en: "Dry-aged ribeye steak",
      zh: "干式熟成肋眼牛排",
    },
    description: {
      ru: "30 дней выдержки, гриль на берёзовых углях, соус биф-демиглас",
      en: "30 days aged, grilled over birch coals, beef demi-glace",
      zh: "熟成 30 天,桦木炭烤,牛肉demi-glace 酱",
    },
    price: 1800,
    image:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=900&q=80",
    tag: "new",
  },
  {
    id: "m4",
    category: "mains",
    name: {
      ru: "Ризотто из перловки с грибами",
      en: "Pearl-barley risotto with mushrooms",
      zh: "蘑菇大麦烩饭",
    },
    description: {
      ru: "Лесные грибы, твёрдый сыр, чёрный трюфель",
      en: "Forest mushrooms, hard cheese, black truffle",
      zh: "野生蘑菇、硬质奶酪、黑松露",
    },
    price: 760,
    image:
      "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=900&q=80",
    tag: "veg",
  },
  {
    id: "m5",
    category: "mains",
    name: {
      ru: "Судак на угле",
      en: "Coal-roasted pike-perch",
      zh: "炭烤白梭鲈",
    },
    description: {
      ru: "Свежий судак с Тургояка, печёная свёкла, хрен и сметана",
      en: "Fresh pike-perch from Lake Turgoyak, baked beetroot, horseradish cream",
      zh: "图尔戈亚克湖鲜白梭鲈、烤甜菜根、辣根酸奶油",
    },
    price: 1150,
    image:
      "https://images.unsplash.com/photo-1432139509613-5c4255815697?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "m6",
    category: "mains",
    name: {
      ru: "Чёрный бургер с грибами",
      en: "Black mushroom burger",
      zh: "黑色蘑菇汉堡",
    },
    description: {
      ru: "Угольная булочка, котлета из шампиньонов, томлёный лук, моцарелла",
      en: "Charcoal bun, mushroom patty, slow-cooked onion, mozzarella",
      zh: "竹炭面包、蘑菇肉饼、慢炖洋葱、马苏里拉",
    },
    price: 950,
    image:
      "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=900&q=80",
    tag: "veg",
  },

  // Десерты
  {
    id: "d1",
    category: "desserts",
    name: {
      ru: "Медовик «Зерно»",
      en: "Zerno honey cake",
      zh: "Zerno 蜂蜜蛋糕",
    },
    description: {
      ru: "Двенадцать слоёв, гречишный мёд, сметанный крем",
      en: "Twelve layers, buckwheat honey, sour-cream filling",
      zh: "十二层、荞麦蜜、酸奶油夹心",
    },
    price: 450,
    image:
      "https://images.unsplash.com/photo-1464195244916-405fa0a82545?auto=format&fit=crop&w=900&q=80",
    tag: "bestseller",
  },
  {
    id: "d2",
    category: "desserts",
    name: {
      ru: "Тыквенный чизкейк",
      en: "Pumpkin cheesecake",
      zh: "南瓜芝士蛋糕",
    },
    description: {
      ru: "Печёная тыква, маскарпоне, корица и облепиха",
      en: "Roasted pumpkin, mascarpone, cinnamon and sea-buckthorn",
      zh: "烤南瓜、马斯卡彭、肉桂与沙棘",
    },
    price: 380,
    image:
      "https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "d3",
    category: "desserts",
    name: {
      ru: "Шоколадный фондан",
      en: "Chocolate fondant",
      zh: "巧克力熔岩蛋糕",
    },
    description: {
      ru: "Тёмный шоколад 70%, мороженое из ванили Бурбон",
      en: "70% dark chocolate, Bourbon vanilla ice cream",
      zh: "70% 黑巧克力,波旁香草冰淇淋",
    },
    price: 590,
    image:
      "https://images.unsplash.com/photo-1511910849309-0dffb8785146?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "d4",
    category: "desserts",
    name: {
      ru: "Тарт с лесными ягодами",
      en: "Forest berry tart",
      zh: "森林莓果挞",
    },
    description: {
      ru: "Песочное тесто, заварной крем, дикая малина и черника",
      en: "Shortcrust, custard, wild raspberry and blueberry",
      zh: "酥皮、卡仕达、野生覆盆子与蓝莓",
    },
    price: 350,
    image:
      "https://images.unsplash.com/photo-1505253758473-96b7015fcd40?auto=format&fit=crop&w=900&q=80",
  },

  // Напитки
  {
    id: "dr1",
    category: "drinks",
    name: {
      ru: "Раф «Зерно»",
      en: "Zerno raf",
      zh: "Zerno 拿铁",
    },
    description: {
      ru: "Эспрессо, сливки, ванильное зерно, цветочный мёд",
      en: "Espresso, cream, vanilla bean, flower honey",
      zh: "浓缩咖啡、奶油、香草豆、花蜜",
    },
    price: 320,
    image:
      "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "dr2",
    category: "drinks",
    name: {
      ru: "Какао с маршмеллоу",
      en: "Cocoa with marshmallows",
      zh: "棉花糖可可",
    },
    description: {
      ru: "Бельгийский шоколад, домашние маршмеллоу",
      en: "Belgian chocolate, house-made marshmallows",
      zh: "比利时巧克力、自制棉花糖",
    },
    price: 280,
    image:
      "https://images.unsplash.com/photo-1542990253-a781e04c0082?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "dr3",
    category: "drinks",
    name: {
      ru: "Лимонад облепиха-розмарин",
      en: "Sea-buckthorn rosemary lemonade",
      zh: "沙棘迷迭香柠檬水",
    },
    description: {
      ru: "Свежевыжатая облепиха, веточка розмарина, тоник",
      en: "Fresh sea-buckthorn, rosemary sprig, tonic",
      zh: "鲜榨沙棘、迷迭香枝、汤力水",
    },
    price: 290,
    image:
      "https://images.unsplash.com/photo-1556881286-fc6915169721?auto=format&fit=crop&w=900&q=80",
    tag: "new",
  },
  {
    id: "dr4",
    category: "drinks",
    name: {
      ru: "Вино «Долина», красное сухое",
      en: "Dolina red dry wine",
      zh: "Dolina 红干葡萄酒",
    },
    description: {
      ru: "Краснодарский край, бокал 150 мл",
      en: "Krasnodar region, 150 ml glass",
      zh: "克拉斯诺达尔产区,150 毫升杯",
    },
    price: 450,
    image:
      "https://images.unsplash.com/photo-1470337458703-46ad1756a187?auto=format&fit=crop&w=900&q=80",
  },
  {
    id: "dr5",
    category: "drinks",
    name: {
      ru: "Игристое «Абрау»",
      en: "Abrau sparkling",
      zh: "阿布劳气泡酒",
    },
    description: {
      ru: "Брют, бокал 150 мл",
      en: "Brut, 150 ml glass",
      zh: "极干型,150 毫升杯",
    },
    price: 550,
    image:
      "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?auto=format&fit=crop&w=900&q=80",
  },
];
