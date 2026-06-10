import { Link, useNavigate } from 'react-router-dom';
import FilterButton from '../FilterButton/FilterButton';
import FilterSkeleton from '../Skeleton/FilterSkeleton';
import styles from './styles.module.css';

const QuestionMeta = ({ rate, complexity, skills, specializationSlug, keywords, isLoading }) => {
  const navigate = useNavigate();
  const handleClick = (id) => {
    navigate(`/questions/${specializationSlug}?skills=${id}`);
  };
  return (
    <aside className={styles.sidebar}>
      {isLoading ? (
        [...Array(1)].map((_, i) => <FilterSkeleton key={i} />)
      ) : (
        <>
          <div className={styles.group}>
            <p className={styles.title}>Уровень:</p>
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
          </div>
          <div className={styles.group}>
            <p className={styles.title}>Навыки:</p>
            <div className={styles.category}>
              {skills &&
                skills.map((el) => (
                  <FilterButton
                    onClick={() => handleClick(el.id)}
                    isActive={true}
                    key={el.id}
                    title={el.title}
                  />
                ))}
            </div>
          </div>
          <div className={styles.group}>
            <p className={styles.title}>Ключевые слова:</p>
            <div className={styles.keywords}>
              {keywords &&
                keywords.map((el) => (
                  <Link
                    className={styles.link}
                    to={`/questions/${specializationSlug}?titleOrDescription=${el}`}
                    key={el}>
                    #{el}
                  </Link>
                ))}
            </div>
          </div>
        </>
      )}
    </aside>
  );
};

export default QuestionMeta;
