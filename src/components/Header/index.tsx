import logo from '../../assets/logo.png';
import styles from './Header.module.css';

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.higherContainer}>
        <img className={styles.logo} src={logo} alt="Логотип Кулинарной книги"/>
        <h1 className={styles.title}>Кулинарная книга</h1>
      </div>
      <div className={styles.lowerContainer}>
        <ul className={styles.nav}>
          <li className={styles.navItem}>Завтраки</li>
          <li className={styles.navItem}>Обеды</li>
          <li className={styles.navItem}>Ужины</li>
          <li className={styles.navItem}>Десерты</li>
        </ul>
      </div>
    </header>
  );
}