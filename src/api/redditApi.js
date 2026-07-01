const RSS_FEED_BASE_URL = 'https://api.rss2json.com/v1/api.json?rss_url=';

export function normalizePosts(items = [], subreddit = 'reactjs') {
  return (items || []).map((item, index) => ({
    id: item.guid || item.link || `${subreddit}-${index}`,
    title: item.title || 'Untitled post',
    author: item.author || 'unknown',
    subreddit_name_prefixed: `r/${subreddit}`,
    score: item.categories?.length || 0,
    url: item.link || '#',
    created: item.pubDate || null,
    thumbnail: item.thumbnail || null,
  }));
}

export async function fetchPosts(subreddit = 'reactjs') {
  const normalizedSubreddit = (subreddit || 'reactjs').trim();
  const response = await fetch(
    `${RSS_FEED_BASE_URL}https://www.reddit.com/r/${encodeURIComponent(normalizedSubreddit)}.rss`
  );

  if (!response.ok) {
    throw new Error('Unable to load Reddit posts.');
  }

  const json = await response.json();

  if (json.status !== 'ok') {
    throw new Error(json.message || 'Unable to load Reddit posts.');
  }

  return normalizePosts(json.items, normalizedSubreddit);
}

export async function fetchComments(postId) {
  return [];
}
