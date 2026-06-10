import { Outlet } from 'react-router-dom';
import Header from '../Header/Header';
import Footer from '../Footer/Footer';
import styles from './styles.module.css';

const Layout = () => {
  return (
    <>
      <div className={styles.headerWrapper}>
        <Header />
      </div>
      <Outlet />
      <div className={styles.footerWrapper}>
        <Footer />
      </div>
    </>
  );
};

export default Layout;
