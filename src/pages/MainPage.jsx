import React from 'react';
import { PostList } from '../features/posts/PostList';
import { Comments } from '../features/comments/Comments';

export function MainPage() {
  return (
    <main className="main-page">
      <div className="main-page-content">
        <header className="main-page-header">
          <h1>MyReddit</h1>
          <p>Browse Reddit posts and start building your feed.</p>
        </header>

        <PostList />
      </div>

      <aside className="main-page-sidebar">
        <Comments />
      </aside>
    </main>
  );
}
