import styles from "./Layout.module.css"
import type {ReactNode} from "react";
import Header from "../Header";

export default function Layout({children}: { children: ReactNode }) {
  return (
    <div className={styles.layout}>
      <Header/>
      {children}
    </div>
  )
}