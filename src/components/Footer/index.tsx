import logo from "../../assets/logo.png";
import styles from "./Footer.module.css";
import { ROUTES } from "../../navigation.ts";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <img className={styles.logo} src={logo} alt="Кулинарная книга" />
        <div>
          <h2 className={styles.title}>Кулинарная книга</h2>
          <p className={styles.subtitle}>Простые рецепты и удобный поиск</p>
        </div>
      </div>

      <nav className={styles.nav} aria-label="Разделы сайта">
        {Object.values(ROUTES).map((route) => (
          <span className={styles.navItem} key={route.path}>
            {route.title}
          </span>
        ))}
      </nav>
    </footer>
  );
}
