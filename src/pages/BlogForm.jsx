// blog form page

import { useState } from "react";
import { useDispatch } from "react-redux";
import { addBlog } from "../features/blogs/blogSlice";

const BlogForm = () => {
    const [title, setTitle] = useState("");
    const dispatch = useDispatch();

    const submitHandler = (e) => {
        e.preventDefault();
        dispatch(addBlog({ title, body: "Sample content" }));
        setTitle("");
    };

    return (
        <form onSubmit={submitHandler}>
            <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Blog Title"
                style={{ marginTop: "15px", backgroundColor: "lightcyan" }}
            />{" "}
            <button style={{ backgroundColor: "orange", color: "white" }}>Add Blog</button>
        </form>
    );
};

export default BlogForm;
