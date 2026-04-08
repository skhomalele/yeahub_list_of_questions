import { useEffect, useState } from 'react';
import styles from './styles.module.css';
import { getSkills, getSpecializations } from '../../api/apiQuestions';
import FilterGroup from '../FilterGroup/FilterGroup';
import SearchInput from '../SearchInput/SearchInput';
import { LEVEL, RATING, STATUS } from '../../constants/constants';

const QuestionFilter = () => {
  const [skills, setSkills] = useState([]);
  const [specializations, setSpecializations] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState('');

  useEffect(() => {
    const fetchSkills = async () => {
      setIsLoading(true);
      const response = await getSkills();
      setSkills(response);
      setIsLoading(false);
    };
    fetchSkills();
  }, []);

  useEffect(() => {
    const fetchSpecializations = async () => {
      setIsLoading(true);
      const response = await getSpecializations();
      setSpecializations(response);
      setIsLoading(false);
    };
    fetchSpecializations();
  }, []);

  console.log(search);
  return (
    <aside className={styles.sidebar}>
      <SearchInput search={search} setSearch={setSearch} />

      <FilterGroup title="Специализация" group={specializations} />
      <FilterGroup title="Выберите навыки" group={skills} />
      <FilterGroup title="Сложность" group={LEVEL} />
      <FilterGroup title="Рейтинг вопросов" group={RATING} />
      <FilterGroup title="Статус" group={STATUS} />
    </aside>
  );
};

export default QuestionFilter;
