import styles from "./RecipeCard.module.css"
import type {Recipe} from "../../types.ts";

export default function RecipeCard({recipe}: { recipe: Recipe }) {
  return (
    <article className={styles.card} aria-hidden="true">
      <div className={styles.media}>
        <img className={styles.mediaImg} src={recipe.imageUrl} alt={recipe.name}/>
      </div>
      <div className={styles.content}>
        <div className={styles.title}>{recipe.name}</div>
        <div className={styles.line}/>
        <div className={styles.lineShort}/>
      </div>
    </article>
  )
}
