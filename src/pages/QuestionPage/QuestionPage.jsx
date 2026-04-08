import React from 'react';
import Header from '../../components/Header/Header';
import QuestionFilter from '../../components/QuestionFilter/QuestionFilter';
import QuestionList from '../../components/QuestionList/QuestionList';

const QuestionPage = () => {
  return (
    <>
      <Header />
      <QuestionList />
      <QuestionFilter />
    </>
  );
};

export default QuestionPage;
