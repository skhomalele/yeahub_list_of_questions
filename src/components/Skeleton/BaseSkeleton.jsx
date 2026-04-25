import React from 'react';
import styles from './styles.module.css';

const BaseSkeleton = ({ borderRadius = '4px', ...props }) => {
  return <div className={styles.skeleton} style={{ borderRadius, ...props }}></div>;
};

export default BaseSkeleton;
