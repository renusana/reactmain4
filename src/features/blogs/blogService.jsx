// blog Service API Calls

import api from "../../api/axiosConfig";

export const fetchBlogs = async () => {
    const res = await api.get("/posts");
    return res.data;
};

export const createBlog = async (blog) => {
    const res = await api.post("/posts", blog);
    return res.data;
};
