import logo from '../../assets/logo.png';
import styles from './Header.module.css';
import {ROUTES} from "../../navigation.ts";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.higherContainer}>
        <img className={styles.logo} src={logo} alt="Логотип Кулинарной книги"/>
        <h1 className={styles.title}>Кулинарная книга</h1>
      </div>
      <div className={styles.lowerContainer}>
        <ul className={styles.nav}>
          {Object.values(ROUTES).map((route) => (
            <li className={styles.navItem} key={route.path}>
              {route.title}
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}