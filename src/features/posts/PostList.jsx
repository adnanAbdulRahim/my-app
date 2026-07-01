import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { loadPosts, selectAllPosts, selectPostsError, selectPostsStatus, selectSubreddit, setSubreddit } from './postsSlice';
import { selectSearchTerm } from '../search/searchSlice';
import { PostCard } from './PostCard';
import { SearchBar } from '../search/SearchBar';

export function PostList() {
  const dispatch = useDispatch();
  const posts = useSelector(selectAllPosts);
  const status = useSelector(selectPostsStatus);
  const error = useSelector(selectPostsError);
  const subreddit = useSelector(selectSubreddit);
  const searchTerm = useSelector(selectSearchTerm);

  useEffect(() => {
    if (status === 'idle') {
      dispatch(loadPosts(subreddit));
    }
  }, [dispatch, status, subreddit]);

  const handleRefresh = () => {
    dispatch(loadPosts(searchTerm || subreddit));
  };

  const searchTarget = searchTerm || subreddit;
  const subtitle = searchTerm ? `Searching r/${searchTarget}` : `Showing r/${subreddit}`;

  return (
    <section className="post-list">
      <div className="post-list-header">
        <h2>Reddit Posts</h2>
        <p>{subtitle}</p>
      </div>

      <SearchBar />
      <div className="post-actions">
        <button type="button" onClick={handleRefresh}>
          Refresh
        </button>
        <button
          type="button"
          onClick={() => dispatch(setSubreddit('reactjs'))}
        >
          Reset
        </button>
      </div>

      {status === 'loading' && <p>Loading posts…</p>}
      {status === 'failed' && <p className="error">Error: {error}</p>}
      {status === 'succeeded' && posts.length === 0 && <p>No posts found.</p>}

      <div className="post-grid">
        {posts.map((post) => (
          <PostCard key={post.id} post={post} />
        ))}
      </div>
    </section>
  );
}
