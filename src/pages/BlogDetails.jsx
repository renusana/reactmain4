// blog details page

import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";

const BlogDetails = () => {
    const { id } = useParams();
    const blog = useSelector((state) =>
        state.blogs.blogs.find((b) => b.id === Number(id))
    );

    return blog ? (
        <div>
            <h1 style={{ color: "darkgreen" }}>Blog Details</h1>
            <h2 style={{ color: "lightcoral" }}>{blog.title}</h2>
            <p style={{ color: "lightcoral" }}>{blog.body}</p>
        </div>
    ) : (
        <p>Loading...</p>
    );
};

export default BlogDetails;
