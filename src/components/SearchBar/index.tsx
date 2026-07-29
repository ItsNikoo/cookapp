import styles from "./SearchBar.module.css"
import CategoryFilter from "./CategoryFilter";
import type {CategoryFilterType} from "../../types.ts";



interface SearchBarProps {
  query: string
  setQuery: (query: string) => void;
  categoryQuery: CategoryFilterType
  setCategoryQuery: (category: CategoryFilterType) => void;
}

export default function SearchBar({query, setQuery, categoryQuery, setCategoryQuery}: SearchBarProps) {
  return (
    <div className={styles.queryInputContainer}>
      <input className={styles.input}
             type="search"
             value={query}
             placeholder={"Найдите рецепт..."}
             onChange={(e) => setQuery(e.target.value)}/>
      <CategoryFilter activeCategory={categoryQuery} setActiveCategory={setCategoryQuery}/>
    </div>
  )
}