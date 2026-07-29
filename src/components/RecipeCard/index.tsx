import styles from "./RecipeCard.module.css"
import type {Recipe} from "../../types.ts";
import {Link} from "react-router";

const categories = [
  {category: "breakfast", title: "Завтраки"},
  {category: "lunch", title: "Обеды"},
  {category: "dinner", title: "Ужины"},
  {category: "dessert", title: "Десерты"}
]

export default function RecipeCard({recipe}: { recipe: Recipe }) {
  return (
    <Link to={`/${recipe.category}/${recipe.id}`}>
      <article className={styles.card} aria-hidden="true">
        <div className={styles.media}>
          <img className={styles.mediaImg} src={recipe.imageUrl} alt={recipe.name}/>
        </div>
        <div className={styles.content}>
          <div className={styles.title}>{recipe.name}</div>
          <div className={styles.category}>
            {categories.find((c) => c.category === recipe.category)?.title}
          </div>
        </div>
      </article>
    </Link>
  )
}
