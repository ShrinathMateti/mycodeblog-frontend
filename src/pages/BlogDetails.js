import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const BlogDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);

  useEffect(() => {
    axios
      .get(`http://localhost:8080/blog/${id}`)
      .then((res) => setBlog(res.data))
      .catch((err) => console.error(err));
  }, [id]);

  if (!blog) return <p className="p-8 text-gray-500">Loading blog...</p>;

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-md p-6">
        
        {blog.url && (
          <img
            src={blog.url}
            alt={blog.title}
            className="w-full h-64 object-cover rounded-lg mb-6"
          />
        )}

        
        <h1 className="text-2xl font-bold text-gray-800 mb-4">{blog.title}</h1>

        
        <p className="text-gray-700 whitespace-pre-line">{blog.description}</p>

        
        <button
          onClick={() => navigate(-1)}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer"
        >
          Back
        </button>
      </div>
    </div>
  );
};

export default BlogDetails;
