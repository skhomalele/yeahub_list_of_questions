import React from 'react';
import styles from './styles.module.css';

const FilterButton = ({ title }) => {
  return <button className={styles.filterButton}>{title}</button>;
};

export default FilterButton;
