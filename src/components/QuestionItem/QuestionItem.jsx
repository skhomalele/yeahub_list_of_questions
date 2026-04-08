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
    <article className={styles.questionCard}>
      <div className={styles.questionCard__accordeon} onClick={() => setIsOpen(!isOpen)}>
        <h3 className={styles.questionCard__title}>{title}</h3>
        <img
          alt="arrow"
          src={accordeon}
          className={`${styles.accordeonIcon} ${isOpen ? styles.rotated : ''}`}></img>
      </div>

      <div
        ref={contentRef}
        className={styles.questionCard__content}
        style={{
          maxHeight: `${height}px`,
        }}>
        <div className={styles.questionCard__meta}>
          <p className={styles.questionCard__stat}>
            Рейтинг: <span className={styles.questionCard__value}>{rate}</span>
          </p>
          <p className={styles.questionCard__stat}>
            Сложность: <span className={styles.questionCard__value}>{complexity}</span>
          </p>
        </div>
        <div
          className={styles.questionCard__answer}
          dangerouslySetInnerHTML={{ __html: shortAnswer }}
        />
      </div>
    </article>
  );
};

export default QuestionItem;
