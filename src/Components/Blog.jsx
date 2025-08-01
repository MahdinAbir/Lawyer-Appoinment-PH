import React, { useEffect, useState } from "react";
import Loader from "./Loader";


const Blog = () => {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openId, setOpenId] = useState(null); // to control open/close

  useEffect(() => {
    fetch("../blog.JSON")
      .then((res) => res.json())
      .then((data) => {
        setBlogs(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching blogs:", err);
        setLoading(false);
      });
  }, []);

  const toggleAccordion = (id) => {
    setOpenId(prevId => (prevId === id ? null : id));
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className="bg-[#FFE8CD] min-h-screen px-4 py-10 text-[#2f2f2f]">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-extrabold text-center mb-6">📘 React Blog</h1>
        <p className="text-center text-lg text-gray-700 mb-8">
          Expand each section to read detailed answers to common React questions.
        </p>

        <div className="space-y-4">
          {blogs.map((blog) => (
            <div
              key={blog.id}
              className="border border-gray-300 rounded-xl bg-gray-100 shadow-md"
            >
              <button
                onClick={() => toggleAccordion(blog.id)}
                className="w-full text-left px-6 py-4 font-semibold text-lg flex justify-between items-center hover:bg-gray-100 transition"
              >
                {blog.title}
                <span className="text-xl">
                  {openId === blog.id ? "−" : "+"}
                </span>
              </button>

              {openId === blog.id && (
                <div className="px-6 pb-5 text-gray-800 text-sm md:text-base whitespace-pre-line border-t border-gray-200">
                  {blog.content}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Blog;
