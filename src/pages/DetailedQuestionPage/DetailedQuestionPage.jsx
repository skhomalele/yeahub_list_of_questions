import styles from './styles.module.css';
import caret_left from '../../assets/caret_left.svg';
import { useFetch } from '../../helpers/hooks/useFetch';
import { getQuestion } from '../../api/apiQuestions';
import { useNavigate, useOutletContext, useParams } from 'react-router-dom';
import { useMemo } from 'react';
import DetailedQuestion from '../../components/DetailedQuestion/DetailedQuestion';
import QuestionMeta from '../../components/QuestionMeta/QuestionMeta';
import MentorCard from '../../components/MentorCard/MentorCard';
import BaseSkeleton from '../../components/Skeleton/BaseSkeleton';

const DetailedQuestionPage = () => {
  const navigate = useNavigate();
  const goBack = () => navigate(-1);
  const params = useParams();
  const { slug } = params;
  const { slugs, specializationSlug } = useOutletContext();

  const { data, isLoading } = useFetch(getQuestion, {
    slug,
  });

  const { nextSlug, prevSlug } = useMemo(() => {
    const slugsArray = slugs?.data?.map((el) => el.slug) || [];
    const currentIndex = slugsArray.indexOf(slug);

    return {
      nextSlug: slugsArray[currentIndex + 1] || null,
      prevSlug: slugsArray[currentIndex - 1] || null,
    };
  }, [slugs, slug]);

  return (
    <>
      <div className={styles.container}>
        <button className={styles.backButton} onClick={goBack}>
          <img src={caret_left} alt="caret_left" />
          Назад
        </button>

        <div className={styles.questionWrapper}>
          <div className={styles.list}>
            {isLoading ? (
              <>
                <BaseSkeleton width="100%" height={140} borderRadius="8px" />
                <BaseSkeleton width="100%" height={80} borderRadius="8px" />
                <BaseSkeleton width="100%" height={150} borderRadius="8px" />
                <BaseSkeleton width="100%" height={300} borderRadius="8px" />
              </>
            ) : (
              <DetailedQuestion
                question={data}
                nextSlug={nextSlug}
                prevSlug={prevSlug}
                specializationSlug={specializationSlug}
              />
            )}
          </div>
          <div className={styles.sidebar}>
            <div className={styles.desktopOnly}>
              <QuestionMeta
                isLoading={isLoading}
                rate={data?.rate}
                complexity={data?.complexity}
                skills={data?.questionSkills}
                specializationSlug={specializationSlug}
                keywords={data?.keywords}
              />
            </div>

            <MentorCard />
          </div>
        </div>
      </div>
    </>
  );
};

export default DetailedQuestionPage;
