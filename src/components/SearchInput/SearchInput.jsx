import React from 'react';
import styles from './styles.module.css';
import searchIcon from '../../assets/search_icon.svg';

const SearchInput = ({ search, setSearch }) => {
  return (
    <div className={styles.searchWrapper}>
      <img src={searchIcon} alt="search_icon" className={styles.searchIcon} />
      <input
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className={styles.searchInput}
        type="text"
        placeholder="Введите запрос..."
      />
    </div>
  );
};

export default SearchInput;
