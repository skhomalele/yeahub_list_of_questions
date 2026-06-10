import { Link } from 'react-router-dom';
import styles from './styles.module.css';
import alt_arrow_left from '../../assets/alt_arrow_left.svg';
import alt_arrow_right from '../../assets/alt_arrow_right.svg';

const QuestionNav = ({ nextSlug, prevSlug, specializationSlug }) => {
  return (
    <div className={styles.questionNav}>
      {prevSlug ? (
        <div className={styles.button}>
          <Link className={styles.link} to={`/questions/${specializationSlug}/${prevSlug}`}>
            <img src={alt_arrow_left} alt="alt_arrow_left" />
            Предыдущий
          </Link>
        </div>
      ) : (
        <button className={styles.button} disabled>
          <img src={alt_arrow_left} alt="alt_arrow_left" />
          Предыдущий
        </button>
      )}
      {nextSlug ? (
        <div className={styles.button}>
          <Link className={styles.link} to={`/questions/${specializationSlug}/${nextSlug}`}>
            Следующий
            <img src={alt_arrow_right} alt="alt_arrow_right" />{' '}
          </Link>
        </div>
      ) : (
        <button className={styles.button} disabled>
          Следующий
        </button>
      )}
    </div>
  );
};

export default QuestionNav;
