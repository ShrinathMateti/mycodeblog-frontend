import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { onAuthStateChanged } from "firebase/auth";
import { FaMicroblog } from "react-icons/fa";

const Navbar = () => {
  const [user, setUser] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  return (
    <nav className="text-black shadow-md">
      <div className="container mx-auto flex items-center justify-between px-4 py-3">
        <Link
          to="/"
          className="flex items-center gap-2 text-xl font-bold"
        >
          <FaMicroblog className="text-2xl" />
          <span>MyCodeBlog</span>
        </Link>

        <button
          className="lg:hidden p-2 rounded-md  focus:outline-none"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {isOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        {/* Links */}
        <div
          className={`${
            isOpen ? "block" : "hidden"
          } lg:flex lg:items-center w-full lg:w-auto`}
        >
          <ul className="flex flex-col lg:flex-row lg:space-x-6 text-center mt-4 lg:mt-0">
            <li>
              <Link
                to="/"
                className="block py-2 px-3 hover:bg-blue-500  rounded-md"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="block py-2 px-3 hover:bg-blue-500  rounded-md"
              >
                About
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="block py-2 px-3 hover:bg-blue-500 rounded-md"
              >
                Contact
              </Link>
            </li>
          </ul>

          <div className="flex items-center justify-center mt-4 lg:mt-0 lg:ml-6">
            {!user ? (
              <>
                <Link
                  to="/login"
                  className="px-4 py-2 border border-white rounded-md hover:bg-blue-500 transition"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="ml-2 px-4 py-2 border border-white rounded-md hover:bg-blue-500 transition"
                >
                  SignUp
                </Link>
              </>
            ) : (
              <></>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
