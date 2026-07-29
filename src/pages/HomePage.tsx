import {useEffect, useState} from "react";
import type {Recipe} from "../types.ts";
import {mockRecipes} from "../data/recipes.ts";
import SearchBar from "../components/SearchBar";
import RecipesGrid from "../components/RecipesGrid";

function HomePage() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedQuery(query);
    }, 400)
    return () => clearTimeout(timeoutId);
  }, [query])

  function filterRecipes(recipes: Recipe[], query: string): Recipe[] {
    return recipes.filter((recipe) => {
      return recipe.name
        .toLowerCase()
        .includes(query);
    })
  }

  const normalizedQuery = debouncedQuery.trim().toLowerCase();

  const filteredRecipes = filterRecipes(mockRecipes, normalizedQuery);
  return (
    <>
      <SearchBar query={query} setQuery={setQuery}/>
      <RecipesGrid recipes={filteredRecipes}/>
    </>
  )
}

export default HomePage