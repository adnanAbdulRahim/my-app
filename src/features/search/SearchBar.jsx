import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setSearchTerm, selectSearchTerm } from './searchSlice';
import { loadPosts } from '../posts/postsSlice';

export function SearchBar() {
  const dispatch = useDispatch();
  const searchTerm = useSelector(selectSearchTerm);

  const handleChange = (event) => {
    dispatch(setSearchTerm(event.target.value));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    dispatch(loadPosts(searchTerm || 'reactjs'));
  };

  return (
    <form className="search-bar" onSubmit={handleSubmit}>
      <input
        type="text"
        value={searchTerm}
        onChange={handleChange}
        placeholder="Search subreddit (e.g. reactjs)"
      />
      <button type="submit">Search</button>
    </form>
  );
}
