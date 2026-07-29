import styles from "./CategoryFilter.module.css"
import type {CategoryFilterType} from "../../../types.ts";

interface CategoryFilterProps {
  activeCategory: CategoryFilterType;
  setActiveCategory: (activeCategory: CategoryFilterType) => void;
}

const categories: { category: CategoryFilterType; title: string }[] = [
  {category: "all", title: "Все"},
  {category: "breakfast", title: "Завтрак"},
  {category: "lunch", title: "Обед"},
  {category: "dinner", title: "Ужин"},
  {category: "dessert", title: "Десерт"},
];

export default function CategoryFilter({activeCategory, setActiveCategory}: CategoryFilterProps) {

  function handleClick(category: CategoryFilterType) {
    setActiveCategory(category);
  }

  return (
    <div className={styles.categoryInput}>
      {categories.map((cat) => (
        <div
          key={cat.category}
          className={`${styles.category} ${
            activeCategory === cat.category ? styles.active : ""
          }`}
          onClick={() => handleClick(cat.category)}
        >{cat.title}</div>
      ))}
    </div>
  )
}