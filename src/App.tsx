import Header from './components/Header'
import Layout from "./components/Layout";
import {useEffect, useState} from "react";
import RecipesGrid from "./components/RecipesGrid";
import SearchBar from "./components/SearchBar";
import Footer from "./components/Footer";
import {mockRecipes} from "./data/recipes.ts";
import type {Recipe} from "./types.ts";

function App() {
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
      <Layout>
        <Header/>
        <SearchBar query={query} setQuery={setQuery}/>
        <RecipesGrid recipes={filteredRecipes}/>
      </Layout>
      <Footer/>
    </>
  )
}

export default App
