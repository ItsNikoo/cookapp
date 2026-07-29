import styles from "./SearchBar.module.css"

interface SearchBarProps {
  query: string
  setQuery: (query: string) => void;
}

export default function SearchBar({query, setQuery}: SearchBarProps) {
  return (
    <div className={styles.queryInputContainer}>
      <input className={styles.input}
             type="search"
             value={query}
             placeholder={"Найдите рецепт..."}
             onChange={(e) => setQuery(e.target.value)}/>
    </div>
  )
}