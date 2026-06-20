import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchResults from './SearchResults';
import { fetchSearchResults } from '../utils/searchUtils';
import './SearchBar.css';

const SearchBar = () => {
    const [searchQuery, setSearchQuery] = useState("");
    const [results, setResults] = useState({ restaurants: [], products: [] });
    const [isLoading, setIsLoading] = useState(false);
    const [isOpen, setIsOpen] = useState(false);
    
    const debounceTimerRef = useRef(null);
    const searchContainerRef = useRef(null);
    const navigate = useNavigate();

    // Handle clicking outside of the search component to close the dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (searchContainerRef.current && !searchContainerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Executes the imported fetch function and updates state
    const executeSearch = async (query) => {
        if (!query.trim()) return;
        
        setIsLoading(true);
        const data = await fetchSearchResults(query);
        setResults(data);
        setIsLoading(false);
    };

    useEffect(() => {
        if (!searchQuery.trim()) {
            setResults({ restaurants: [], products: [] });
            setIsLoading(false);
            return;
        }

        setIsLoading(true);

        debounceTimerRef.current = setTimeout(() => {
            executeSearch(searchQuery);
        }, 500);

        return () => clearTimeout(debounceTimerRef.current);
    }, [searchQuery]);

    // Handles input changes and opens the dropdown
    const handleInputChange = (e) => {
        setSearchQuery(e.target.value);
        setIsOpen(true);
    };

    // Handles the Enter key press to execute search immediately
    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            clearTimeout(debounceTimerRef.current);
            executeSearch(searchQuery);
        }
    };

    // Handles the click event on a search result
    const handleResultClick = (type, item) => {
        setIsOpen(false);
        setSearchQuery("");
        
        if (type === 'restaurant') {
            navigate(`/restaurant/${item.id}`);
        } else if (type === 'product') {
            navigate(`/restaurant/${item.restaurantId}`);
        }
    };

    const hasResults = results.restaurants.length > 0 || results.products.length > 0;

    return (
        <div className="navbar-search" ref={searchContainerRef}>
            <svg className="search-icon" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8"></circle>
                <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
            
            <input 
                type="text" 
                placeholder="Search for restaurants or products..." 
                className="search-input"
                value={searchQuery}
                onChange={handleInputChange}
                onKeyDown={handleKeyDown} 
            />
            
            <SearchResults 
                isOpen={isOpen}
                isLoading={isLoading}
                hasResults={hasResults}
                results={results}
                searchQuery={searchQuery}
                onResultClick={handleResultClick}
            />
        </div>
    );
};

export default SearchBar;