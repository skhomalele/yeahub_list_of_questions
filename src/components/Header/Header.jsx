import React from 'react';
import logo from '../../assets/logo.svg';
import yeahub from '../../assets/yeahub.svg';
import accodeon_alt from '../../assets/accordeon_alt.svg';
import hamburger_menu from '../../assets/hamburger_menu.svg';
import styles from './styles.module.css';
import Dropdown from '../Dropdown/Dropdown';
import Navigation from '../Navigation/Navigation';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <div className={styles.wrapper}>
          <div className={styles.left}>
            <Link className={styles.logo} to="/">
              <img src={logo} alt="logo_yeahub" />
              <img className={styles.yeahubLogo} src={yeahub} alt="logo_yeahub" />
            </Link>

            <div className={styles.desktopNav}>
              <Navigation />
            </div>

            <div className={styles.mobileNav}>
              <Dropdown position="left" title="Меню" img={accodeon_alt} transform={true}>
                <Navigation />
              </Dropdown>
            </div>
          </div>
          <div className={styles.right}>
            <div className={styles.desktopNav}>
              <div className={styles.loginWrapper}>
                <button className={styles.buttonLogin}>Вход</button>
                <button className={styles.buttonRegister}>Регистрация</button>
              </div>
            </div>

            <div className={styles.mobileNav}>
              <Dropdown img={hamburger_menu} transform={false} position="right">
                <div className={styles.loginWrapper}>
                  <button className={styles.buttonLogin}>Вход</button>
                  <button className={styles.buttonRegister}>Регистрация</button>
                </div>
              </Dropdown>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
