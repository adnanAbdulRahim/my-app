import React from 'react';
import { useSelector } from 'react-redux';
import { selectCommentsStatus, selectCommentsError } from './commentsSlice';

export function Comments() {
  const status = useSelector(selectCommentsStatus);
  const error = useSelector(selectCommentsError);

  return (
    <section className="comments-panel">
      <h2>Comments</h2>
      {status === 'loading' && <p>Loading comments…</p>}
      {status === 'failed' && <p className="error">Error: {error}</p>}
      <p>Select a post to load comments in the future.</p>
    </section>
  );
}
