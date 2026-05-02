import React, { useEffect, useRef } from 'react';
import './SearchBox.css';

const SearchBox = ({ isOpen, onClose }) => {
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
    document.body.classList.toggle('active', isOpen);
  }, [isOpen]);

  const handleKeyDown = (e) => {
    if (e.key === 'Escape') onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="search-container">
      <div className="search-box">
        <input
          ref={inputRef}
          type="search"
          placeholder="Type keywords here..."
          className="search-input"
          onKeyDown={handleKeyDown}
          aria-label="Search"
        />
        <button className="search-submit" aria-label="Submit search">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 512 512" fill="currentColor">
            <path d="M456.69 421.39L362.6 327.3a173.81 173.81 0 0034.84-104.58C397.44 126.38 319.06 48 222.72 48S48 126.38 48 222.72s78.38 174.72 174.72 174.72A173.81 173.81 0 00327.3 362.6l94.09 94.09a25 25 0 0035.3-35.3zM97.92 222.72a124.8 124.8 0 11124.8 124.8 124.95 124.95 0 01-124.8-124.8z" />
          </svg>
        </button>
      </div>
      <button
        className="search-close-btn"
        aria-label="Cancel search"
        onClick={onClose}
      >
        ✕
      </button>
    </div>
  );
};

export default SearchBox;
