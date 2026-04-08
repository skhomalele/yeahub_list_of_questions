import React, { useEffect, useState } from 'react';
import styles from './styles.module.css';
import FilterButton from '../FilterButton/FilterButton';

const FilterGroup = ({ title, group }) => {
  const [allContent, setAllContent] = useState(false);
  const [content, setContent] = useState([...group.slice(0, 5)]);

  useEffect(() => {
    if (allContent) {
      setContent([...group]);
    } else {
      setContent([...group.slice(0, 5)]);
    }
  }, [group, allContent]);

  const showAll = () => {
    setAllContent((prev) => {
      if (prev) {
        setContent([...group.slice(0, 5)]);
      } else {
        setContent([...group]);
      }
      return !prev;
    });
  };

  return (
    <div className={styles.filterGroup}>
      <p className={styles.FilterGroup__title}>{title}</p>
      <div className={styles.filterGroup__category}>
        {content.length ? (
          content.map((el) => <FilterButton key={el.id} title={el.title} />)
        ) : (
          <p>wait</p>
        )}
      </div>

      {group.length > 5 && (
        <button onClick={showAll} className={styles.filterGroup__btntoggleContent}>
          {!allContent ? 'Посмотреть все' : 'Скрыть'}
        </button>
      )}
    </div>
  );
};

export default FilterGroup;
