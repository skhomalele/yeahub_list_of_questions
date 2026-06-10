import React, { useState } from 'react';
import styles from './styles.module.css';
import FilterButton from '../FilterButton/FilterButton';

const FilterGroup = ({ title, group = [], onToggle, selectedValue, selectedValues = [] }) => {
  const [allContent, setAllContent] = useState(false);

  const visibleContent = allContent ? group : group.slice(0, 5);

  const getButtonState = (el) => {
    const activeValue = el.slug || el.id;
    const stringValue = String(activeValue);
    const isActive = stringValue === String(selectedValue) || selectedValues.includes(stringValue);

    return { activeValue, isActive };
  };

  return (
    <div className={styles.filter}>
      <p className={styles.title}>{title}</p>
      <div className={styles.category}>
        {visibleContent.length &&
          visibleContent.map((el) => {
            const { isActive, activeValue } = getButtonState(el);
            return (
              <FilterButton
                isActive={isActive}
                onClick={() => onToggle(activeValue)}
                key={el.id}
                title={el.title}
              />
            );
          })}
      </div>

      {group.length > 5 && (
        <button onClick={() => setAllContent(!allContent)} className={styles.toggleContent}>
          {!allContent ? 'Посмотреть все' : 'Скрыть'}
        </button>
      )}
    </div>
  );
};

export default FilterGroup;
