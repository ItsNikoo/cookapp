import RecipeCard from "../RecipeCard";
import styles from "./RecipesGrid.module.css";
import type {Recipe} from "../../types.ts";

interface RecipesGridProps {
  recipes: Recipe[]
}

export default function RecipesGrid({recipes}: RecipesGridProps) {
  return (
    <section className={styles.grid} aria-label="Mock recipe grid">
      {recipes.length !== 0 ? recipes.map((recipe) => (
        <RecipeCard recipe={recipe} key={recipe.id}/>
      )) : "Ничего не найдено..."}
    </section>
  );
}
