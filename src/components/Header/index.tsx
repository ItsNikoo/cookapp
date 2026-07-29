import logo from '../../assets/logo.png';
import styles from './Header.module.css';
import {ROUTES} from "../../navigation.ts";
import {NavLink} from "react-router";

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.higherContainer}>
        <NavLink to={"/"}>
          <img className={styles.logo} src={logo} alt="Логотип Кулинарной книги"/>
        </NavLink>
        <h1 className={styles.title}>Кулинарная книга</h1>
      </div>
      <div className={styles.lowerContainer}>
        <ul className={styles.nav}>
          {Object.values(ROUTES).map((route) => (
            <NavLink className={styles.navItem} key={route.path} to={route.path}>
              {route.title}
            </NavLink>
          ))}
        </ul>
      </div>
    </header>
  );
}