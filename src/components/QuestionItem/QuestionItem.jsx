import styles from './styles.module.css';
import accordeon from '../../assets/accordeon.svg';
import { useEffect, useRef, useState } from 'react';

const QuestionItem = ({ title, rate, complexity, shortAnswer }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [height, setHeight] = useState(0);
  const contentRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setHeight(contentRef.current.scrollHeight);
    } else {
      setHeight(0);
    }
  }, [isOpen]);

  return (
    <article className={styles.card}>
      <div className={styles.accordeon} onClick={() => setIsOpen(!isOpen)}>
        <h3 className={styles.title}>{title}</h3>
        <img
          alt="arrow"
          src={accordeon}
          className={`${styles.accordeonIcon} ${isOpen ? styles.rotated : ''}`}></img>
      </div>

      <div
        ref={contentRef}
        className={styles.cardContent}
        style={{
          maxHeight: `${height}px`,
        }}>
        <div className={styles.meta}>
          <div className={styles.rate}>
            <p className={styles.stat}>Рейтинг:</p>
            <p className={styles.value}>{rate}</p>
          </div>
          <div className={styles.rate}>
            <p className={styles.stat}> Сложность:</p>
            <p className={styles.value}>{complexity}</p>
          </div>
        </div>
        <div className={styles.answer} dangerouslySetInnerHTML={{ __html: shortAnswer }} />
      </div>
    </article>
  );
};

export default QuestionItem;
