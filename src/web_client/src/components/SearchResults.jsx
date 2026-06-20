import React from 'react';
import './SearchResults.css';
import SearchResultItem from './SearchResultItem';

const SearchResults = ({ isOpen, isLoading, hasResults, results, searchQuery, onResultClick }) => {
    // Return nothing if the dropdown should be closed
    if (!isOpen) return null;

    return (
        <div className="search-results-dropdown">
            {isLoading ? (
                <div className="search-status">Loading...</div>
            ) : hasResults ? (
                <div className="search-results-list">
                    
                    {/* Render restaurants */}
                    {results.restaurants.map((restaurant) => (
                        <SearchResultItem 
                            key={`res-${restaurant.id}`}
                            title={restaurant.name}
                            imageUrl={restaurant.image}
                            icon="🏪"
                            onClick={() => onResultClick('restaurant', restaurant)}
                        />
                    ))}

                    {/* Render products */}
                    {results.products.map((product) => (
                        <SearchResultItem 
                            key={`prod-${product.id}`}
                            title={product.name}
                            imageUrl={product.image}
                            icon="🍽️"
                            onClick={() => onResultClick('product', product)}
                        />
                    ))}
                    
                </div>
            ) : searchQuery.trim() ? (
                <div className="search-status">No results found</div>
            ) : null}
        </div>
    );
};

export default SearchResults;