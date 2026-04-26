import React, { useEffect, useState } from 'react';
import QuestionFilter from '../../components/QuestionFilter/QuestionFilter';
import open_filter_button from '../../assets/open_filter_button.svg';
import close_filter_button from '../../assets/close_filter_button.svg';
import styles from './styles.module.css';

const QuestionFilterMobile = ({ filters, changeFilters, specializations }) => {
  const [isOpen, setIsOpen] = useState(false);
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  return (
    <div className={styles.mobileWrapper}>
      <div className={styles.burgerButton} onClick={() => setIsOpen(true)}>
        <img src={open_filter_button} alt="open button" />
      </div>
      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayActive : ''}`}
        onClick={() => setIsOpen(false)}></div>

      <div className={`${styles.panel} ${isOpen ? styles.panelActive : ''}`}>
        <div className={styles.closeButton}>
          <img onClick={() => setIsOpen(false)} src={close_filter_button} alt="close button" />
        </div>
        <div className={styles.content}>
          <QuestionFilter
            filters={filters}
            changeFilters={changeFilters}
            specializations={specializations}
          />
        </div>
      </div>
    </div>
  );
};

export default QuestionFilterMobile;
