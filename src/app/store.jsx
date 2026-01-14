// Redux Store pass the reducer blog Slice

import { configureStore } from "@reduxjs/toolkit";
import blogReducer from "../features/blogs/blogSlice";

export const store = configureStore({
    reducer: {
        blogs: blogReducer,
    },
});
