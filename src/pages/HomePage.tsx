import {useEffect, useState} from "react";
import type {CategoryFilterType, Recipe} from "../types.ts";
import {mockRecipes} from "../data/recipes.ts";
import SearchBar from "../components/SearchBar";
import RecipesGrid from "../components/RecipesGrid";

function HomePage() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [categoryQuery, setCategoryQuery] = useState<CategoryFilterType>("all");

  //debounce
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedQuery(query);
    }, 400)
    return () => clearTimeout(timeoutId);
  }, [query])

  //filter function
  function filterRecipes(
    recipes: Recipe[],
    query: string,
    categoryQuery: CategoryFilterType
  ): Recipe[] {
    return recipes
      .filter((recipe) => {
        return categoryQuery === "all" || recipe.category === categoryQuery;
      })
      .filter((recipe) => {
        return recipe.name.toLowerCase().includes(query.toLowerCase());
      });
  }

  const normalizedQuery = debouncedQuery.trim().toLowerCase();

  const filteredRecipes = filterRecipes(mockRecipes, normalizedQuery, categoryQuery);
  return (
    <>
      <SearchBar query={query}
                 setQuery={setQuery}
                 categoryQuery={categoryQuery}
                 setCategoryQuery={setCategoryQuery}/>
      <RecipesGrid recipes={filteredRecipes}/>
    </>
  )
}

export default HomePage