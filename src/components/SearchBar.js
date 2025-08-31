// src/components/SearchBar.js
import React from 'react';
import { Search } from 'lucide-react';

const SearchBar = ({ city, setCity, onSearch, loading }) => {
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      onSearch();
    }
  };

  return (
    <div className="searchbar-container">
      <div className="searchbar-wrapper">
        <input
          type="text"
          placeholder="Search for a city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          onKeyPress={handleKeyPress}
          className="searchbar-input"
        />
        <button
          onClick={() => onSearch()}
          disabled={loading}
          className="searchbar-button"
        >
          <Search className="searchbar-icon" />
        </button>
      </div>
    </div>
  );
};

export default SearchBar;