import styles from './styles.module.css';
import default_question from '../../assets/default_question.png';
import QuestionMetaMobile from '../QuestionMetaMobile/QuestionMetaMobile';

const QuestionHeader = ({ title, description, img, specializationSlug, question }) => {
  return (
    <div className={styles.questionHeader}>
      <div className={styles.imgWrapper}>
        <img
          className={styles.img}
          src={img ? img : default_question}
          alt="question image"
          onError={(e) => {
            e.target.src = default_question;
          }}
        />
      </div>
      <div className={styles.content}>
        <div className={styles.titleWrapper}>
          <h1 className={styles.title}>{title}</h1>
          <div className={styles.mobileOnly}>
            <QuestionMetaMobile
              rate={question?.rate}
              complexity={question?.complexity}
              skills={question?.questionSkills}
              keywords={question?.keywords}
              specializationSlug={specializationSlug}
            />
          </div>
        </div>
        <p className={styles.description}>{description}</p>
      </div>
    </div>
  );
};

export default QuestionHeader;
