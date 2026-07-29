import {useParams} from "react-router";
import {mockRecipes} from "../../data/recipes.ts";
import styles from "./RecipeDetailPage.module.css";

const categoryTitles: Record<string, string> = {
  breakfast: "Завтраки",
  lunch: "Обеды",
  dinner: "Ужины",
  dessert: "Десерты",
};

export default function RecipeDetailPage() {
  const {id} = useParams();

  const recipe = mockRecipes.find((item) => item.id === Number(id));

  if (!recipe) {
    return (
      <section className={styles.notFound}>
        <h2 className={styles.notFoundTitle}>Рецепт не найден</h2>
        <p className={styles.notFoundText}>Проверьте ссылку или выберите рецепт из списка.</p>
      </section>
    );
  }

  return (
    <article className={styles.detailCard}>
      <div className={styles.mediaWrap}>
        <img className={styles.media} src={recipe.imageUrl} alt={recipe.name}/>
      </div>

      <div className={styles.content}>
        <span className={styles.category}>
          {categoryTitles[recipe.category]}
        </span>
        <h2 className={styles.title}>{recipe.name}</h2>
        <p className={styles.description}>{recipe.description}</p>
        <div className={styles.detailsBlock}>
          <h3 className={styles.detailsTitle}>Подробный рецепт</h3>
          <p className={styles.detailsText}>{recipe.detailedRecipe}</p>
        </div>
      </div>
    </article>
  );
}
