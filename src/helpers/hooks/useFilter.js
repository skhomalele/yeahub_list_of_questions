import { useState } from 'react';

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
  const [filters, setFilters] = useState(initialFilters);

  const changeFilters = (objOrKey, value) => {
    if (typeof objOrKey === 'object') {
      setFilters((prev) => {
        return { ...prev, ...objOrKey };
      });
    } else {
      setFilters((prev) => {
        return { ...prev, [objOrKey]: value };
      });
    }
  };

  return { filters, changeFilters };
};
