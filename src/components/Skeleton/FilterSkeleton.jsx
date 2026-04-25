import React from 'react';
import BaseSkeleton from './BaseSkeleton';
import styles from './styles.module.css';

const FilterSkeleton = () => {
  return (
    <>
      <BaseSkeleton width={106} height={17} />
      <div className={styles.row}>
        <BaseSkeleton width={170} height={40} />
        <BaseSkeleton width={120} height={40} />
        <BaseSkeleton width={130} height={40} />
      </div>
      <BaseSkeleton width={100} height={17} />
    </>
  );
};

export default FilterSkeleton;
