import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

const Home = () => {
  const [blogs, setBlogs] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8080/blogs")
      .then((res) => {
        setBlogs(res.data);
      })
      .catch((err) => {
        console.error("Error fetching blogs:", err);
        setError(
          "Backend server is not running. Please start the backend server."
        );
      });
  }, []);

  return (
    <section className="mt-16">
      {error ? (
        <div className="text-red-800 text-xl text-center">{error}</div>
      ) : blogs.length === 0 ? (
        <div className="text-center text-xl">No blogs available.</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
          {blogs.map((blog) => (
            <div
              className="bg-white rounded-lg shadow-md p-6 flex flex-col"
              key={blog.pid}
            >
              <img
                src={blog.url}
                alt={blog.title}
                className="w-full h-48 object-contain rounded-md"
              />
              <h3 className="text-xl font-semibold mt-4 flex-1">{blog.title}</h3>

              {/* Button */}
              <Link
                to={`/blog/${blog.pid}`}
                className="mt-4 block text-center w-full py-2 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition"
              >
                View Blog
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Home;
