import styles from './styles.module.css';
import FilterGroup from '../FilterGroup/FilterGroup';
import SearchInput from '../SearchInput/SearchInput';
import { LEVEL, RATING, STATUS } from '../../constants/constants';
import { useFetch } from '../../helpers/hooks/useFetch';
import { getSkills } from '../../api/apiQuestions';
import FilterSkeleton from '../Skeleton/FilterSkeleton';

const QuestionFilter = ({ filters, changeFilters, specializations }) => {
  const currentSpecialization = specializations?.find(
    (el) => el.slug === filters.specializationSlug,
  );

  const specId = currentSpecialization?.id;

  const { data: skills, isLoading } = useFetch(getSkills, {
    specializations: specId ? [specId] : [],
  });

  const handleToggleString = (filterKey, value) => {
    const newValue = filters[filterKey] === value ? '' : value;

    if (filterKey === 'specializationSlug') {
      changeFilters({ specializationSlug: newValue, skills: [], page: 1, titleOrDescription: '' });
    } else {
      changeFilters(filterKey, newValue);
    }
  };

  const handleToggleArray = (filterKey, rawValue) => {
    const value = String(rawValue);
    const currentArray = filters[filterKey] || [];
    if (currentArray.includes(value)) {
      const newArr = currentArray.filter((el) => el !== value);
      changeFilters(filterKey, newArr);
    } else if (!currentArray.includes(value)) {
      changeFilters(filterKey, [...currentArray, value]);
    }
  };

  return (
    <aside className={styles.sidebar}>
      <SearchInput
        search={filters.titleOrDescription}
        setSearch={(value) => changeFilters('titleOrDescription', value)}
      />

      {isLoading ? (
        [...Array(3)].map((_, i) => <FilterSkeleton key={i} />)
      ) : (
        <>
          <FilterGroup
            title="Специализация"
            group={specializations ? specializations : []}
            selectedValue={filters.specializationSlug}
            onToggle={(val) => handleToggleString('specializationSlug', val)}
          />
          <FilterGroup
            title="Выберите навыки"
            group={skills ? skills : []}
            selectedValues={filters.skills}
            onToggle={(val) => handleToggleArray('skills', val)}
          />
          <FilterGroup
            title="Сложность"
            group={LEVEL}
            selectedValues={filters.complexity}
            onToggle={(val) => handleToggleArray('complexity', val)}
          />
          <FilterGroup
            title="Рейтинг вопросов"
            group={RATING}
            selectedValues={filters.rate}
            onToggle={(val) => handleToggleArray('rate', val)}
          />
          <FilterGroup title="Статус" group={STATUS} />
        </>
      )}
    </aside>
  );
};

export default QuestionFilter;
