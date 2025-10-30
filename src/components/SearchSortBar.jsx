import React from 'react'

export default function SearchSortBar({ searchValue, onSearchChange, sortValue, onSortChange }) {
  return (
    <div id="searchContainer">
      <input
        id="titleSearch"
        type="text"
        placeholder="Search by title..."
        value={searchValue}
        onChange={(e) => onSearchChange(e.target.value)}
      />
      <select
        id="sortSelect"
        value={sortValue}
        onChange={(e) => onSortChange(e.target.value)}
      >
        <option value="noVal">No Sort</option>
        <option value="ratingDesc">Rating ↓</option>
        <option value="ratingAsc">Rating ↑</option>
        <option value="releaseDesc">Release Date ↓</option>
        <option value="releaseAsc">Release Date ↑</option>
      </select>
    </div>
  )
}
