import React, { useEffect, useState } from 'react';
import meta_button from '../../assets/meta_button.svg';
import close_filter_button from '../../assets/close_filter_button.svg';
import styles from './styles.module.css';
import QuestionMeta from '../QuestionMeta/QuestionMeta';

const QuestionMetaMobile = ({ rate, complexity, skills, specializationSlug, keywords }) => {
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
        <img src={meta_button} alt="meta button" />
      </div>
      <div
        className={`${styles.overlay} ${isOpen ? styles.overlayActive : ''}`}
        onClick={() => setIsOpen(false)}></div>

      <div className={`${styles.panel} ${isOpen ? styles.panelActive : ''}`}>
        <div className={styles.closeButton}>
          <img onClick={() => setIsOpen(false)} src={close_filter_button} alt="close button" />
        </div>
        <div className={styles.content}>
          <QuestionMeta
            rate={rate}
            complexity={complexity}
            skills={skills}
            specializationSlug={specializationSlug}
            keywords={keywords}
          />
        </div>
      </div>
    </div>
  );
};

export default QuestionMetaMobile;
