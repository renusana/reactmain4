// Blog Slice (Crud + redux)

import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchBlogs, createBlog } from "./blogService";

export const getBlogs = createAsyncThunk("blogs/get", fetchBlogs);
export const addBlog = createAsyncThunk("blogs/add", createBlog);

const blogSlice = createSlice({
    name: "blogs",
    initialState: { blogs: [], loading: false },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(getBlogs.pending, (state) => {
                state.loading = true;
            })
            .addCase(getBlogs.fulfilled, (state, action) => {
                state.blogs = action.payload;
                state.loading = false;
            })
            .addCase(addBlog.fulfilled, (state, action) => {
                state.blogs.unshift(action.payload);
            });
    },
});

// reducer
export default blogSlice.reducer;
