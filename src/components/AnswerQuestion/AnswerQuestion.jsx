import styles from './styles.module.css';

const AnswerQuestion = ({ answer, title, withCard = true }) => {
  return (
    <div className={withCard ? styles.card : ''}>
      {title ? <h1 className={styles.title}>{title}</h1> : ''}
      <div className={styles.answer} dangerouslySetInnerHTML={{ __html: answer }} />
    </div>
  );
};

export default AnswerQuestion;
