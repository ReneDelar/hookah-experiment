import { Product } from "@/types";

export const products: Product[] = [
  // Кальяны
  {
    id: "hookah-1",
    slug: "klassicheskiy-kalyan",
    name: "Классический кальян",
    description:
      "Традиционный кальян с качественной тягой. Идеален для небольших компаний и домашних мероприятий. Комплектуется силиконовым шлангом и керамической чашей.",
    price: 3500,
    category: "hookahs",
    image: "/images/hookah-classic.svg",
    images: ["/images/hookah-classic.svg"],
    inStock: true,
    tags: ["популярное"],
  },
  {
    id: "hookah-2",
    slug: "premium-kalyan",
    name: "Премиум кальян",
    description:
      "Кальян премиум-класса из нержавеющей стали. Уникальный дизайн, идеальная тяга, шланг с охлаждением. Для тех, кто ценит качество.",
    price: 5500,
    category: "hookahs",
    image: "/images/hookah-premium.svg",
    images: ["/images/hookah-premium.svg"],
    inStock: true,
    tags: ["премиум", "хит"],
  },
  {
    id: "hookah-3",
    slug: "ekskluzivnyy-kalyan",
    name: "Эксклюзивный кальян",
    description:
      "Кальян ручной работы с авторским дизайном. Элитная колба из богемского стекла, шахта из медицинской стали. Настоящее произведение искусства для VIP-мероприятий.",
    price: 8000,
    category: "hookahs",
    image: "/images/hookah-exclusive.svg",
    images: ["/images/hookah-exclusive.svg"],
    inStock: true,
    tags: ["эксклюзив", "VIP"],
  },
  // Табаки
  {
    id: "tobacco-1",
    slug: "fruktovyy-miks",
    name: "Фруктовый микс",
    description:
      "Свежий и сочный микс из тропических фруктов. Лёгкий, ненавязчивый вкус — отличный выбор для лета и любого мероприятия.",
    price: 500,
    category: "tobaccos",
    image: "/images/tobacco-fruit.svg",
    images: ["/images/tobacco-fruit.svg"],
    inStock: true,
    tags: ["лёгкий", "популярное"],
  },
  {
    id: "tobacco-2",
    slug: "myatnyy-briz",
    name: "Мятный бриз",
    description:
      "Освежающая мята с нотами ментола. Идеален как самостоятельный вкус и в миксах. Даёт густой, охлаждающий дым.",
    price: 500,
    category: "tobaccos",
    image: "/images/tobacco-mint.svg",
    images: ["/images/tobacco-mint.svg"],
    inStock: true,
    tags: ["свежий"],
  },
  {
    id: "tobacco-3",
    slug: "yagodnyy-sorbek",
    name: "Ягодный сорбет",
    description:
      "Сладкий микс из лесных ягод с лёгким холодком. Клубника, малина и черника в идеальном сочетании.",
    price: 600,
    category: "tobaccos",
    image: "/images/tobacco-berry.svg",
    images: ["/images/tobacco-berry.svg"],
    inStock: true,
    tags: ["сладкий", "хит"],
  },
  {
    id: "tobacco-4",
    slug: "citrusovyy-vzryv",
    name: "Цитрусовый взрыв",
    description:
      "Яркий микс апельсина, грейпфрута и лайма. Бодрящий вкус с кислинкой, дающий насыщенный ароматный дым.",
    price: 550,
    category: "tobaccos",
    image: "/images/tobacco-citrus.svg",
    images: ["/images/tobacco-citrus.svg"],
    inStock: true,
    tags: ["яркий"],
  },
  // Аксессуары
  {
    id: "acc-1",
    slug: "ugol-kokosovyy",
    name: "Кокосовый уголь (1 кг)",
    description:
      "Натуральный кокосовый уголь премиум-качества. Без запаха, долгое горение до 90 минут, равномерный нагрев.",
    price: 400,
    category: "accessories",
    image: "/images/acc-coal.svg",
    images: ["/images/acc-coal.svg"],
    inStock: true,
    tags: ["расходники"],
  },
  {
    id: "acc-2",
    slug: "mundshtuki-odnorazovye",
    name: "Мундштуки одноразовые (50 шт)",
    description:
      "Индивидуальные гигиенические мундштуки. Обязательный аксессуар для мероприятий — каждому гостю свой.",
    price: 300,
    category: "accessories",
    image: "/images/acc-tips.svg",
    images: ["/images/acc-tips.svg"],
    inStock: true,
    tags: ["гигиена"],
  },
  {
    id: "acc-3",
    slug: "kalaud",
    name: "Калауд (устройство нагрева)",
    description:
      "Устройство для управления жаром. Позволяет контролировать температуру и продлевает сессию курения. Подходит для всех чаш.",
    price: 800,
    category: "accessories",
    image: "/images/acc-kaloud.svg",
    images: ["/images/acc-kaloud.svg"],
    inStock: true,
    tags: ["профессиональное"],
  },
];
