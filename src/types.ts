export type RecipeCategory = "breakfast" | "lunch" | "dinner" | "dessert"

export type CategoryFilterType = RecipeCategory | "all";

export type Recipe = {
  id: number;
  name: string;
  description: string;
  detailedRecipe: string;
  imageUrl: string;
  category: RecipeCategory;
}
