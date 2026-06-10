import React from 'react';
import styles from './styles.module.css';
import { NavLink } from 'react-router-dom';

const Navigation = () => {
  return (
    <nav className={styles.navigation}>
      <ul className={styles.navList}>
        <li className={styles.navItem}>
          <NavLink
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            to="/">
            База вопросов
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            to="a">
            Тренажер
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            to="b">
            Материалы
          </NavLink>
        </li>
        <li>
          <NavLink
            className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ''}`}
            to="c">
            Навыки (hh)
          </NavLink>
        </li>
      </ul>
    </nav>
  );
};

export default Navigation;
