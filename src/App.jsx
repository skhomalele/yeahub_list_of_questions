import Header from './components/Header/Header';
import QuestionFilter from './components/QuestionFilter/QuestionFilter';
import QuestionList from './components/QuestionList/QuestionList';

function App() {
  return (
    <>
      <Header />
      <div className="container">
        <main className="main">
          <QuestionList />
          <QuestionFilter />
        </main>
      </div>
    </>
  );
}

export default App;
