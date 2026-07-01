import React from 'react';

export function PostCard({ post }) {
  const { title, author, subreddit_name_prefixed, score, url } = post;

  return (
    <article className="post-card">
      <header>
        <a href={url} target="_blank" rel="noreferrer">
          {title}
        </a>
      </header>
      <div className="post-meta">
        <span>{subreddit_name_prefixed}</span>
        <span>by {author}</span>
        <span>{score} points</span>
      </div>
    </article>
  );
}
