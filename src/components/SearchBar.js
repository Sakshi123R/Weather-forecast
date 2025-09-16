

import React from "react";

function SearchBar({ query, setQuery, onSubmit, placeholder = "Search..." }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onSubmit(trimmed);
  };

  return (
    <form className="search-form" onSubmit={handleSubmit}>
      <input
        aria-label="city-search"
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder={placeholder}
        className="search-input"
      />
      <button type="submit" className="btn">Search</button>
    </form>
  );
}

export default React.memo(SearchBar);
