import React, { useEffect, useRef, useState } from 'react';

import styles from './styles.module.css';

const Dropdown = ({ title, children, img, transform, position }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  return (
    <div className={styles.wrapper} ref={menuRef}>
      <div className={styles.dropdownCollapsed} onClick={() => setIsOpen(!isOpen)}>
        {title && <p>{title}</p>}
        <img
          className={transform && isOpen ? styles.iconOpen : ''}
          src={img}
          alt="dropdown button"
        />
      </div>
      {isOpen && <div className={`${styles.dropdown} ${styles[position]}`}>{children}</div>}
    </div>
  );
};

export default Dropdown;
