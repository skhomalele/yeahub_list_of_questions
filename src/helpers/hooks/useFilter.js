import { useNavigate, useParams, useSearchParams } from 'react-router-dom';

const initialFilters = {
  page: 1,
  skills: [],
  complexity: [],
  rate: [],
  titleOrDescription: '',
  specializationSlug: 'react-frontend-developer', // по умолчанию выбран реакт
  skillFilterMode: 'ANY',
  // status: '', -- в паблик апи не используется
};

export const useFilter = () => {
  const { specializationSlug } = useParams();
  const navigate = useNavigate();

  const [searchParams, setSearchParams] = useSearchParams();

  const filters = {
    specializationSlug: specializationSlug || initialFilters.specializationSlug,
    page: Number(searchParams.get('page')) || initialFilters.page,
    titleOrDescription: searchParams.get('titleOrDescription') || initialFilters.titleOrDescription,
    skillFilterMode: searchParams.get('skillFilterMode') || initialFilters.skillFilterMode,

    skills: searchParams.get('skills')
      ? searchParams.get('skills').split(',')
      : initialFilters.skills,
    complexity: searchParams.get('complexity')
      ? searchParams.get('complexity').split(',')
      : initialFilters.complexity,
    rate: searchParams.get('rate') ? searchParams.get('rate').split(',') : initialFilters.rate,
  };

  const changeFilters = (objOrKey, value) => {
    const newParams = new URLSearchParams(searchParams);
    let newSpecializationSlug = null;

    const updateParam = (key, val) => {
      if (key === 'specializationSlug') {
        newSpecializationSlug = val;
        return;
      }

      if (!val || (Array.isArray(val) && val.length === 0)) {
        newParams.delete(key);
      } else if (Array.isArray(val)) {
        newParams.set(key, val.join(','));
      } else {
        newParams.set(key, String(val));
      }
    };

    if (typeof objOrKey === 'object') {
      Object.entries(objOrKey).forEach(([key, val]) => updateParam(key, val));
    } else {
      updateParam(objOrKey, value);
    }

    if (newSpecializationSlug) {
      navigate(`/questions/${newSpecializationSlug}`);
    } else {
      setSearchParams(newParams);
    }
  };

  return { filters, changeFilters };
};
