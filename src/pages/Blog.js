import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const Blog = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const { data } = await axios.get(`http://localhost:8080/blog/${id}`);
        setBlog(data);
      } catch (error) {
        console.error("Failed to load blog:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <section className="mt-20 text-center">
        <p className="text-slate-600">Loading blog...</p>
      </section>
    );
  }

  if (!blog) {
    return (
      <section className="mt-20 text-center">
        <p className="text-red-500">Blog not found.</p>
      </section>
    );
  }

  return (
    <section className="mt-20">
      <p className="text-center p-4 font-semibold text-xl">Blog</p>
      <div className="relative w-full max-w-3xl mx-auto my-6 bg-white shadow-md border border-slate-200 rounded-lg overflow-hidden">
        {blog.url && (
          <img
            src={blog.url}
            alt="Blog Post"
            className="w-full h-64 object-contain"
          />
        )}
        <div className="p-6">
          <h1 className="text-slate-800 text-3xl font-bold mb-4">
            {blog.title}
          </h1>
          <p className="text-slate-600 leading-relaxed">{blog.description}</p>
          <p className="text-red-500 mt-2">
            Posted By:
            <span className="text-black"> {blog.postby}</span>
          </p>

          {/* Button Section */}
          <div className="mt-6 flex space-x-3">
            <button
              onClick={() => navigate("/")}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition"
            >
              Back to Home
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Blog;
