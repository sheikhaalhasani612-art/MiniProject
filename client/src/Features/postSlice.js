import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchPosts = createAsyncThunk("posts/fetch", async () => {
  const res = await axios.get("/api/posts");
  return res.data;
});

export const createPost = createAsyncThunk("posts/create", async (postData, { rejectWithValue }) => {
  try {
    const res = await axios.post("/api/posts", postData);
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { error: err.message });
  }
});

export const likePost = createAsyncThunk("posts/like", async (postId, { rejectWithValue }) => {
  console.log("Liking post:", postId);
  try {
    const token = localStorage.getItem("token");
    const res = await axios.put(`/api/posts/${postId}/like`, {}, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return { postId, likes: res.data.likes };
  } catch (err) {
    return rejectWithValue(err.response?.data || { error: err.message });
  }
});

export const deletePost = createAsyncThunk("posts/delete", async (postId, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    await axios.delete(`/api/posts/${postId}`, { headers: { Authorization: `Bearer ${token}` } });
    return postId;
  } catch (err) {
    return rejectWithValue(err.response?.data);
  }
});

export const updatePost = createAsyncThunk("posts/update", async ({ id, postData }, { rejectWithValue }) => {
  try {
    const token = localStorage.getItem("token");
    const res = await axios.put(`/api/posts/${id}`, postData, {
      headers: { Authorization: `Bearer ${token}` }
    });
    return res.data;
  } catch (err) {
    return rejectWithValue(err.response?.data || { error: err.message });
  }
});

const initialState = { items: [], loading: false };
const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => { state.loading = true; })
      .addCase(fetchPosts.fulfilled, (state, action) => { state.loading = false; state.items = action.payload; })
      .addCase(createPost.fulfilled, (state, action) => { state.items.unshift(action.payload); })
      .addCase(likePost.fulfilled, (state, action) => {
        const { postId, likes } = action.payload;
        const post = state.items.find(p => p._id === postId);
        if (post) post.likes = likes;
      })
      .addCase(updatePost.fulfilled, (state, action) => {
      const index = state.items.findIndex(p => p._id === action.payload._id);
      if (index !== -1) state.items[index] = action.payload;
    })
      .addCase(deletePost.fulfilled, (state, action) => { state.items = state.items.filter(p => p._id !== action.payload); });
      },
});
export default postSlice.reducer;