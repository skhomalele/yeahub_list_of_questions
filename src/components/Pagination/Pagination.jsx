import React from 'react';
import styles from './styles.module.css';
import arrow_btn_left from '../../assets/arrow_btn_left.svg';
import arrow_btn_right from '../../assets/arrow_btn_right.svg';

const Pagination = ({
  totalPages,
  handleNextPage,
  handlePreviusPage,
  handlePageClick,
  currentPage,
}) => {
  const arrayListCalc = () => {
    const allPages = Array.from({ length: totalPages }, (_, index) => index + 1);
    let arrayList;
    if (currentPage < 6) {
      arrayList = [...allPages].slice(0, 6);
    }
    if (currentPage >= 6) {
      arrayList = [...allPages].slice(currentPage - 4, currentPage - 4 + 6);
    }

    return arrayList;
  };

  return (
    <div className={styles.pagination}>
      <button className={styles.pageArrow} disabled={currentPage <= 1} onClick={handlePreviusPage}>
        <img className={styles.arrowImg} src={arrow_btn_left} alt="button left" />
      </button>

      <div className={styles.list}>
        {currentPage >= 6 && (
          <>
            <button
              onClick={() => handlePageClick(1)}
              className={styles.pageNumber + ' ' + (1 === currentPage && styles.active)}
              disabled={currentPage === totalPages}>
              {1}
            </button>
            <p className={styles.ellipsis}>...</p>
          </>
        )}
        {arrayListCalc().map((pageNumber) => {
          return (
            <button
              onClick={() => handlePageClick(pageNumber)}
              key={pageNumber}
              className={styles.pageNumber + ' ' + (pageNumber === currentPage && styles.active)}
              disabled={currentPage === pageNumber}>
              {pageNumber}
            </button>
          );
        })}
        {currentPage <= totalPages - 3 && (
          <>
            <p className={styles.ellipsis}>...</p>
            <button
              onClick={() => handlePageClick(totalPages)}
              className={styles.pageNumber + ' ' + (totalPages === currentPage && styles.active)}
              disabled={currentPage === totalPages}>
              {totalPages}
            </button>
          </>
        )}
      </div>
      <button
        className={styles.pageArrow}
        disabled={currentPage >= totalPages}
        onClick={handleNextPage}>
        <img className={styles.arrowImg} src={arrow_btn_right} alt="button right" />
      </button>
    </div>
  );
};

export default Pagination;
