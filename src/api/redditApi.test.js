import { fetchPosts } from './redditApi';

describe('redditApi', () => {
  it('normalizes feed items into posts', async () => {
    global.fetch = jest.fn().mockResolvedValue({
      ok: true,
      json: async () => ({
        status: 'ok',
        items: [
          {
            title: 'Hello Reddit',
            author: 'tester',
            link: 'https://example.com/post',
            pubDate: '2024-01-01T00:00:00Z',
            categories: ['news'],
          },
        ],
      }),
    });

    const posts = await fetchPosts('reactjs');

    expect(posts).toHaveLength(1);
    expect(posts[0]).toMatchObject({
      title: 'Hello Reddit',
      author: 'tester',
      subreddit_name_prefixed: 'r/reactjs',
      url: 'https://example.com/post',
    });
  });
});
