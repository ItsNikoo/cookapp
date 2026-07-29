type RecipeCategory = "breakfast" | "lunch" | "dinner" | "dessert"

export type Recipe = {
  id: number;
  name: string;
  description: string;
  imageUrl: string;
  category: RecipeCategory;
}