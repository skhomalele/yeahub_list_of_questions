import AnswerQuestion from '../AnswerQuestion/AnswerQuestion';
import QuestionHeader from '../QuestionHeader/QuestionHeader';
import QuestionNav from '../QuestionNav/QuestionNav';

const DetailedQuestion = ({ question, nextSlug, prevSlug, specializationSlug }) => {
  return (
    <>
      <QuestionHeader
        img={question?.img} // заглушка, получение картинки в данный момент недоступно
        title={question?.title}
        description={question?.description}
        question={question}
        specializationSlug={specializationSlug}
      />
      <QuestionNav
        nextSlug={nextSlug}
        prevSlug={prevSlug}
        specializationSlug={specializationSlug}
      />
      <AnswerQuestion answer={question?.shortAnswer} title="Краткий ответ" />
      <AnswerQuestion answer={question?.longAnswer} title="Развернутый ответ" />
    </>
  );
};

export default DetailedQuestion;
