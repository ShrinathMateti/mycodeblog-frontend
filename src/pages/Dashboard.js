import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast } from "react-toastify";
import { auth } from "../firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [blogs, setBlogs] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:8080/blogs`)
      .then((res) => setBlogs(res.data))
      .catch((err) => console.error(err));
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this blog?")) {
      axios
        .delete(`http://localhost:8080/blog/${id}/`)
        .then(() => {
          setBlogs((prev) => prev.filter((blog) => blog.pid !== id));
          toast.success("Blog deleted successfully!");
        })
        .catch((err) => console.error("Failed to delete blog", err));
    }
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  const handleLogout = async (e) => {
    e.preventDefault();
    await signOut(auth);
    toast.success("Logged Out");
    setTimeout(() => {
      navigate("/login");
    }, 1000);
  };

  return (
    <div className="flex min-h-screen bg-gray-100 ">
      <aside className="w-1/4 bg-white shadow-md p-6 flex flex-col items-center">
        <img
          src="https://icons.veryicon.com/png/o/miscellaneous/user-avatar/user-avatar-male-5.png"
          alt="User"
          className="w-28 h-28 rounded-full mb-4"
        />
        <h2 className="text-xl font-semibold text-gray-800">
          Hello, {user?.displayName || user?.email || "Guest"}
        </h2>

        <div className="mt-6 space-y-3 w-full">
          <button className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Profile
          </button>
          <button
            onClick={handleLogout}
            className="w-full py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </aside>

      <main className="flex-1 p-8">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-2xl font-bold text-gray-800">My Blogs</h1>
          <Link
            to="/add"
            className="bg-blue-500 hover:bg-blue-600 cursor-pointer text-white px-4 py-2 rounded-md"
          >
            Add Blog
          </Link>
        </div>

        {blogs.length === 0 ? (
          <p className="text-gray-600">No blogs available</p>
        ) : (
          blogs.map((blog) => (
            <div
              key={blog.pid}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col sm:flex-row sm:items-center justify-between mb-4"
            >
              <div className="sm:w-3/4">
                <h2 className="text-lg font-semibold text-gray-800">
                  {blog.title}
                </h2>
                <p className="text-gray-600 text-sm mt-2">{blog.description}</p>
              </div>

              {/* Action buttons */}
              <div className="flex space-x-3 mt-4 sm:mt-0 sm:w-auto">
                <button
                  onClick={() => navigate(`/view/${blog.pid}`)}
                  className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 cursor-pointer"
                >
                  View
                </button>
                <button
                  onClick={() => navigate(`/edit/${blog.pid}`)}
                  className="px-4 py-2 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 cursor-pointer"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(blog.pid)}
                  className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 cursor-pointer"
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </main>
    </div>
  );
};

export default Dashboard;
