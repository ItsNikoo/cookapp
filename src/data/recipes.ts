import type {Recipe} from "../types.ts";

export const mockRecipes: Recipe[] = [
  // Breakfast
  {
    id: 1,
    name: "Овсянка с ягодами и мёдом",
    description: "Нежная овсяная каша на молоке с свежими ягодами, мёдом и щепоткой корицы.",
    imageUrl: "https://images.unsplash.com/photo-1517673132405-a56a62b18caf?w=600",
    category: "breakfast",
  },
  {
    id: 2,
    name: "Омлет с сыром и зеленью",
    description: "Пышный омлет на трёх яйцах с плавленым сыром, укропом и петрушкой.",
    imageUrl: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=600",
    category: "breakfast",
  },
  {
    id: 3,
    name: "Панкейки с кленовым сиропом",
    description: "Пушистые американские панкейки, политые кленовым сиропом и маслом.",
    imageUrl: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600",
    category: "breakfast",
  },

  // Lunch
  {
    id: 4,
    name: "Куриный суп с лапшой",
    description: "Классический наваристый бульон с кусочками курицы, морковью и домашней лапшой.",
    imageUrl: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600",
    category: "lunch",
  },
  {
    id: 5,
    name: "Салат Цезарь с курицей",
    description: "Хрустящий салат ромэн с обжаренной курицей, пармезаном, гренками и соусом Цезарь.",
    imageUrl: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?w=600",
    category: "lunch",
  },
  {
    id: 6,
    name: "Паста Карбонара",
    description: "Итальянская паста со сливочным соусом, беконом, яйцом и пармезаном.",
    imageUrl: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=600",
    category: "lunch",
  },

  // Dinner
  {
    id: 7,
    name: "Стейк из говядины с овощами гриль",
    description: "Сочный стейк средней прожарки в сопровождении овощей, приготовленных на гриле.",
    imageUrl: "https://images.unsplash.com/photo-1544025162-d76694265947?w=600",
    category: "dinner",
  },
  {
    id: 8,
    name: "Лосось на пару с рисом",
    description: "Филе лосося, приготовленное на пару, подаётся с рассыпчатым рисом и лимоном.",
    imageUrl: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?w=600",
    category: "dinner",
  },
  {
    id: 9,
    name: "Плов с бараниной",
    description: "Ароматный плов с нежной бараниной, морковью и специями по узбекскому рецепту.",
    imageUrl: "https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=600",
    category: "dinner",
  },

  // Dessert
  {
    id: 10,
    name: "Тирамису",
    description: "Классический итальянский десерт из маскарпоне, кофе и печенья савоярди.",
    imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=600",
    category: "dessert",
  },
  {
    id: 11,
    name: "Шоколадный фондан",
    description: "Тёплый шоколадный кекс с жидкой сердцевиной, подаётся с шариком ванильного мороженого.",
    imageUrl: "https://images.unsplash.com/photo-1624353365286-3f8d62daad51?w=600",
    category: "dessert",
  },
  {
    id: 12,
    name: "Чизкейк Нью-Йорк",
    description: "Классический сливочный чизкейк на песочной основе с ягодным соусом.",
    imageUrl: "https://images.unsplash.com/photo-1524351199678-941a58a3df50?w=600",
    category: "dessert",
  },
];