import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchComments } from '../../api/redditApi';

const initialState = {
  commentsByPost: {},
  status: 'idle',
  error: null,
};

export const loadComments = createAsyncThunk(
  'comments/loadComments',
  async (postId) => {
    const comments = await fetchComments(postId);
    return { postId, comments };
  }
);

const commentsSlice = createSlice({
  name: 'comments',
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(loadComments.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(loadComments.fulfilled, (state, action) => {
        const { postId, comments } = action.payload;
        state.status = 'succeeded';
        state.commentsByPost[postId] = comments;
      })
      .addCase(loadComments.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message;
      });
  },
});

export const selectCommentsForPost = (state, postId) =>
  state.comments.commentsByPost[postId] || [];
export const selectCommentsStatus = (state) => state.comments.status;
export const selectCommentsError = (state) => state.comments.error;

export default commentsSlice.reducer;
