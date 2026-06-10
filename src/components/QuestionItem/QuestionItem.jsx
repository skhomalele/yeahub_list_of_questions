import styles from './styles.module.css';
import accordeon from '../../assets/accordeon.svg';
import arrow_right from '../../assets/arrow_right.svg';
import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import AnswerQuestion from '../AnswerQuestion/AnswerQuestion';

const QuestionItem = ({ title, rate, complexity, slug, shortAnswer }) => {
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
        {/* див с метой по хорошему должен быть в отдельном компоненте */}
        <AnswerQuestion answer={shortAnswer} withCard={false} />
        <div className={styles.button}>
          <Link className={styles.link} to={`${slug}`}>
            Подробнее
            <img src={arrow_right} alt="arrow_right" />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default QuestionItem;
