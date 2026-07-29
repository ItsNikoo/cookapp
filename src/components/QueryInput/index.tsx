import styles from "./QueryInput.module.css"

interface QueryInputProps {
  setQuery: (query: string) => void;
}

export default function QueryInput({setQuery}: QueryInputProps) {
  return (
    <div className={styles.queryInputContainer}>
      <input className={styles.input}
             type="text"
             placeholder={"Найдите рецепт..."}
             onChange={(e) => setQuery(e.target.value)}/>
    </div>
  )
}