import React from 'react';
import logo from '../../assets/logo_yeahub.svg';
import styles from './styles.module.css';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.header__left}>
        <a href="/">
          <img src={logo} alt="logo_yeahub" />
        </a>
        <nav>
          <ul className={styles.nav__list}>
            <li className={styles.nav__item}>
              <a className={styles.nav__link} href="/">
                База вопросов
              </a>
            </li>
            <li>
              <a className={styles.nav__link} href="/">
                Тренажер
              </a>
            </li>
            <li>
              <a className={styles.nav__link} href="/">
                Материалы
              </a>
            </li>
            <li>
              <a className={styles.nav__link} href="/">
                Навыки (hh)
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <div className={styles.header__right}>
        <button className={styles.btn__login}>Вход</button>
        <button className={styles.btn__register}>Регистрация</button>
      </div>
    </header>
  );
};

export default Header;
