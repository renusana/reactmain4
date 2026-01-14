// blog list page usedispatch, useSelector

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getBlogs } from "../features/blogs/blogSlice";
import { Link } from "react-router-dom";

const BlogList = () => {
    const dispatch = useDispatch();
    const { blogs } = useSelector((state) => state.blogs);

    useEffect(() => {
        dispatch(getBlogs());
    }, [dispatch]);

    return (
        <div>
            <h1 style={{ color: "purple" }}>Blogs</h1>
            {blogs.slice(0, 10).map((blog) => (
                <div key={blog.id}>
                    <Link to={`/blog/${blog.id}`}>{blog.title}</Link>
                </div>
            ))}
        </div>
    );
};

export default BlogList;
