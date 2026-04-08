import React, { useEffect, useState } from 'react';
import { getQuestions } from '../../api/apiQuestions';
import QuestionItem from '../QuestionItem/QuestionItem';
import styles from './styles.module.css';

const QuestionList = () => {
  const [questions, setQuestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const fetchQuestions = async () => {
      setIsLoading(true);
      const response = await getQuestions();
      setQuestions(response);
      setIsLoading(false);
    };
    fetchQuestions();
  }, []);

  return (
    <div className={styles.questionList}>
      <section>
        <div>
          <h1 className={styles.questionList__title}>Вопросы React, JavaScript</h1>
        </div>
        <div className={styles.questionList__wrapper}>
          {!isLoading &&
            questions.map((el) => (
              <QuestionItem
                key={el.id}
                title={el.title}
                rate={el.rate}
                complexity={el.complexity}
                shortAnswer={el.shortAnswer}
              />
            ))}
        </div>
      </section>
    </div>
  );
};

export default QuestionList;
