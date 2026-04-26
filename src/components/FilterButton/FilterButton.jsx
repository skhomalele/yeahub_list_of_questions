import React from 'react';
import styles from './styles.module.css';

const FilterButton = ({ title, isActive, onClick }) => {
  return (
    <button onClick={onClick} className={`${styles.filterButton} ${isActive ? styles.active : ''}`}>
      {title}
    </button>
  );
};

export default FilterButton;
