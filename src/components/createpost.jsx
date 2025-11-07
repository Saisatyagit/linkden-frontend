import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";

const CreatePost = ({ fetchPosts }) => {
  const [text, setText] = useState("");
  const [file, setFile] = useState(null);
  const token = localStorage.getItem("token");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!text && !file) {
      toast.error("Please enter text or select a file!");
      return;
    }

    const formData = new FormData();
    formData.append("text", text);
    if (file) formData.append("media", file);

    try {
      await axios.post(
        "https://linkden-backend-l6gq.vercel.app/api/posts",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      toast.success("Post created successfully!");
      setText("");
      setFile(null);
      fetchPosts();
    } catch (err) {
      toast.error(err.response?.data?.message || "Post creation failed");
    }
  };

  return (
    <div className="card shadow-sm p-3 mb-4">
      <form onSubmit={handleSubmit}>
        <textarea
          className="form-control mb-2"
          rows="3"
          placeholder="Start a post..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="file"
          className="form-control mb-2"
          accept="image/*,video/*"
          onChange={(e) => setFile(e.target.files[0])}
        />
        <button type="submit" className="btn btn-primary w-100 rounded-pill">
          Post
        </button>
      </form>
    </div>
  );
};

export default CreatePost;
