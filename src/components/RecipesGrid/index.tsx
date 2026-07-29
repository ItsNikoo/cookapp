import RecipeCard from "../RecipeCard";
import styles from "./RecipesGrid.module.css";
import {mockRecipes} from "../../data/recipes.ts";

export default function RecipesGrid() {
  return (
    <section className={styles.grid} aria-label="Mock recipe grid">
      {mockRecipes.map((recipe) => (
        <RecipeCard recipe={recipe} key={recipe.id}/>
      ))}
    </section>
  );
}
