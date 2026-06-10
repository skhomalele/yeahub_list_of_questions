import QuestionItem from '../QuestionItem/QuestionItem';
import styles from './styles.module.css';
import QuestionFilterMobile from '../QuestionFilterMobile/QuestionFilterMobile';
import Pagination from '../Pagination/Pagination';
import BaseSkeleton from '../Skeleton/BaseSkeleton';

const QuestionList = ({
  questions,
  isLoading,
  filters,
  changeFilters,
  questionsCount,
  specializations,
}) => {
  const totalPages = Math.ceil(questionsCount / 10);
  const handleNextPage = () => changeFilters({ page: filters.page + 1 });
  const handlePreviusPage = () => changeFilters({ page: filters.page - 1 });
  const handlePageClick = (value) => changeFilters({ page: value });

  const currentSpec = specializations?.find((el) => el.slug === filters.specializationSlug);

  const pageTitle = currentSpec ? `Вопросы ${currentSpec.title}` : '';

  return (
    <section className={styles.wrapper}>
      <div className={styles.titleWrapper}>
        <h1 className={styles.title}>{pageTitle}</h1>
        <div className={styles.mobileOnly}>
          <QuestionFilterMobile
            filters={filters}
            changeFilters={changeFilters}
            specializations={specializations}
          />
        </div>
      </div>
      <div className={styles.list}>
        {isLoading ? (
          [...Array(10)].map((_, i) => <BaseSkeleton key={i} width={'100%'} height={40} />)
        ) : questions.length > 0 ? (
          questions.map((el) => (
            <QuestionItem
              key={el.id}
              title={el.title}
              rate={el.rate}
              complexity={el.complexity}
              shortAnswer={el.shortAnswer}
              slug={el.slug}
            />
          ))
        ) : (
          <h2>Ничего не найдено</h2>
        )}
      </div>
      {isLoading ? (
        <BaseSkeleton width={300} height={30} alignSelf={'center'} />
      ) : totalPages > 0 ? (
        <Pagination
          totalPages={totalPages}
          currentPage={filters.page}
          handleNextPage={handleNextPage}
          handlePreviusPage={handlePreviusPage}
          handlePageClick={handlePageClick}
        />
      ) : null}
    </section>
  );
};

export default QuestionList;
