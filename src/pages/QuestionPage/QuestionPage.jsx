import React from 'react';
import Header from '../../components/Header/Header';
import QuestionFilter from '../../components/QuestionFilter/QuestionFilter';
import QuestionList from '../../components/QuestionList/QuestionList';
import styles from './styles.module.css';
import Footer from '../../components/Footer/Footer';
import { useFetch } from '../../helpers/hooks/useFetch';
import { getQuestions, getSpecializations } from '../../api/apiQuestions';
import { useFilter } from '../../helpers/hooks/useFilter';
import { useDebounce } from '../../helpers/hooks/useDebounce';

const QuestionPage = () => {
  const { filters, changeFilters } = useFilter();
  const debounceTitleOrDescription = useDebounce(filters.titleOrDescription, 1500);
  const { data, isLoading } = useFetch(getQuestions, {
    ...filters,
    titleOrDescription: debounceTitleOrDescription,
  });
  const { data: specializations } = useFetch(getSpecializations);

  return (
    <>
      <div className={styles.headerWrapper}>
        <Header />
      </div>

      <div className={styles.container}>
        <div className={styles.questionWrapper}>
          <QuestionList
            questions={data?.data || []}
            isLoading={isLoading}
            filters={filters}
            changeFilters={changeFilters}
            questionsCount={data?.total || 0}
            specializations={specializations}
          />

          <div className={styles.desktopOnly}>
            <QuestionFilter
              filters={filters}
              changeFilters={changeFilters}
              specializations={specializations}
            />
          </div>
        </div>
      </div>
      <div className={styles.footerWrapper}>
        <Footer />
      </div>
    </>
  );
};

export default QuestionPage;
