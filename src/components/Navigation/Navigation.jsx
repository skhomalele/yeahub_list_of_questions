import React from 'react';
import styles from './styles.module.css';

const Navigation = () => {
  return (
    <nav className={styles.navigation}>
      <ul className={styles.navList}>
        <li className={styles.navItem}>
          <a className={styles.navLink} href="/">
            База вопросов
          </a>
        </li>
        <li>
          <a className={styles.navLink} href="/">
            Тренажер
          </a>
        </li>
        <li>
          <a className={styles.navLink} href="/">
            Материалы
          </a>
        </li>
        <li>
          <a className={styles.navLink} href="/">
            Навыки (hh)
          </a>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
