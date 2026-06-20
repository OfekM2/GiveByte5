import React from 'react';
import './SearchResultItem.css';

const SearchResultItem = ({ title, imageUrl, icon, onClick }) => {
    return (
        <div className="search-result-item" onClick={onClick}>
            {/* show image or icon if there is no image available */}
            {imageUrl ? (
                <img src={imageUrl} alt={title} className="search-item-image" />
            ) : (
                <span className="search-item-icon">{icon}</span>
            )}
            
            <div className="search-item-info">
                <span className="search-item-title">{title}</span>
            </div>
        </div>
    );
};

export default SearchResultItem;