import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../components/Navbar";
import { ToastContainer } from "react-toastify";
import CreatePost from "../components/createpost";
import PostCard from "../components/postCard";
import SidebarLeft from "../components/SidebarLeft";
import SidebarRight from "../components/SidebarRight";

const Feed = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const token = localStorage.getItem("token");

  const fetchPosts = async () => {
    try {
      const res = await axios.get(
        "https://linkden-backend-l6gq.vercel.app/api/posts", // ✅ Updated backend URL
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setPosts(res.data.reverse());
    } catch (err) {
      console.error("Failed to fetch posts:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          background:
            "linear-gradient(135deg, #e9f2fb 0%, #f4f8fb 40%, #f8fafc 100%)",
        }}
      >
        <div className="container py-4">
          <div className="row g-4">
            <div className="col-lg-3 d-none d-lg-block">
              <div className="card border-0 shadow-sm rounded-3 sticky-top" style={{ top: "90px" }}>
                <SidebarLeft />
              </div>
            </div>

            <div className="col-lg-6 col-md-8 col-sm-12">
              <div className="card border-0 shadow-sm rounded-3 mb-4">
                <div className="card-body p-3">
                  <CreatePost fetchPosts={fetchPosts} />
                </div>
              </div>

              {loading ? (
                <div className="text-center mt-5">
                  <div
                    className="spinner-border text-primary"
                    style={{ width: "3rem", height: "3rem" }}
                    role="status"
                  ></div>
                  <p className="text-muted mt-2">Fetching latest posts...</p>
                </div>
              ) : posts.length === 0 ? (
                <div className="text-center text-muted mt-4">
                  <p>No posts yet — be the first to share something!</p>
                </div>
              ) : (
                posts.map((post) => (
                  <div key={post._id} className="card border-0 shadow-sm rounded-3 mb-4">
                    <div className="card-body">
                      <PostCard post={post} fetchPosts={fetchPosts} />
                    </div>
                  </div>
                ))
              )}
            </div>

            <div className="col-lg-3 d-none d-lg-block">
              <div className="card border-0 shadow-sm rounded-3 sticky-top" style={{ top: "90px" }}>
                <SidebarRight />
              </div>
            </div>
          </div>
        </div>
      </div>

      <ToastContainer position="top-right" autoClose={2000} />
    </>
  );
};

export default Feed;
