import React, { useRef } from 'react';
import './Categories.css';
import { getCategoryIcon } from '../utils/categoryIcons';

const Categories = ({ availableCategories, onSelectCategory }) => {
  const scrollRef = useRef(null);  
  
  const scroll = (direction) => {
    if (scrollRef.current) {
      const scrollAmount = 300;
      scrollRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  const handleWheel = (e) => {
    e.currentTarget.scrollLeft += e.deltaY;
  };
  
  return (
    <div className="categories-wrapper">
      {/* Navigation arrows */}
      <div className="categories-header">
        <div className="categories-navigation">
          <button className="nav-arrow" onClick={() => scroll('left')}>←</button>
          <button className="nav-arrow" onClick={() => scroll('right')}>→</button>
        </div>
      </div>

      {/* Categories scorllable view */}
      <div className="categories-scroll-container" ref={scrollRef} onWheel={handleWheel}>
      {availableCategories.map((categoryName) => (
        <div 
          key={categoryName} 
          className="category-item"
          onClick={() => onSelectCategory(categoryName)}
        >
          <div className="category-image-box">
            <img src={getCategoryIcon(categoryName)} alt={categoryName} />
          </div>
          <span className="category-title">{categoryName}</span>
        </div>
      ))}
      </div>
    </div>
  );
};

export default Categories;