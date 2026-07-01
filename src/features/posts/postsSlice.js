import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchPosts } from '../../api/redditApi';

const initialState = {
  posts: [],
  status: 'idle',
  error: null,
  subreddit: 'reactjs',
};

export const loadPosts = createAsyncThunk(
  'posts/loadPosts',
  async (subreddit = 'reactjs') => {
    return await fetchPosts(subreddit || 'reactjs');
  }
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setSubreddit(state, action) {
      state.subreddit = action.payload;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(loadPosts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadPosts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.posts = action.payload;
      })
      .addCase(loadPosts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const { setSubreddit } = postsSlice.actions;
export const selectAllPosts = (state) => state.posts.posts;
export const selectPostsStatus = (state) => state.posts.status;
export const selectPostsError = (state) => state.posts.error;
export const selectSubreddit = (state) => state.posts.subreddit;

export default postsSlice.reducer;
