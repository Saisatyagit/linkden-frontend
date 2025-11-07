import React, { useState } from "react";
import axios from "axios";
import moment from "moment";
import { toast } from "react-toastify";
import { FaHeart, FaRegHeart, FaTrash, FaEdit } from "react-icons/fa";

const PostCard = ({ post, fetchPosts }) => {
  const user = JSON.parse(localStorage.getItem("user"));
  const token = localStorage.getItem("token");

  const [editing, setEditing] = useState(false);
  const [newText, setNewText] = useState(post.text);
  const [comment, setComment] = useState("");

  const handleLike = async () => {
    try {
      await axios.post(
        `https://linkden-backend-l6gq.vercel.app/api/posts/${post._id}/like`,
        {},
        { headers: { Authorization: `Bearer ${token}` } }
      );
      fetchPosts();
    } catch {
      toast.error("Error liking post");
    }
  };

  const handleComment = async (e) => {
    e.preventDefault();
    if (!comment.trim()) return;
    try {
      await axios.post(
        `https://linkden-backend-l6gq.vercel.app/api/posts/${post._id}/comment`,
        { text: comment },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setComment("");
      fetchPosts();
    } catch {
      toast.error("Comment failed");
    }
  };

  const handleDelete = async () => {
    try {
      await axios.delete(
        `https://linkden-backend-l6gq.vercel.app/api/posts/${post._id}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Post deleted");
      fetchPosts();
    } catch {
      toast.error("Delete failed");
    }
  };

  const handleEdit = async () => {
    try {
      await axios.put(
        `https://linkden-backend-l6gq.vercel.app/api/posts/${post._id}`,
        { text: newText },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      toast.success("Post updated");
      setEditing(false);
      fetchPosts();
    } catch {
      toast.error("Update failed");
    }
  };

  const getMediaUrl = (path) => {
    if (!path) return null;
    const filename = path.split(/[/\\]/).pop();
    return `https://linkden-backend-l6gq.vercel.app/uploads/${filename}`;
  };

  return (
    <div className="card shadow-sm border-0 p-3 mb-3 rounded-3">
      <div className="d-flex align-items-center mb-2">
        <img
          src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
          alt="avatar"
          className="rounded-circle me-2"
          style={{ width: "40px", height: "40px" }}
        />
        <div>
          <h6 className="fw-bold mb-0">{post.user?.name}</h6>
          <p className="text-muted small mb-0">
            {moment(post.createdAt).fromNow()}
          </p>
        </div>
      </div>

      {editing ? (
        <>
          <textarea
            className="form-control mb-2"
            value={newText}
            onChange={(e) => setNewText(e.target.value)}
          />
          <button className="btn btn-success btn-sm me-2" onClick={handleEdit}>
            Save
          </button>
          <button
            className="btn btn-secondary btn-sm"
            onClick={() => setEditing(false)}
          >
            Cancel
          </button>
        </>
      ) : (
        <p className="mt-2">{post.text}</p>
      )}

      {post.image && (
        <img
          src={getMediaUrl(post.image)}
          alt="Post"
          className="img-fluid rounded mb-2"
          style={{ width: "100%", maxHeight: "500px", objectFit: "contain" }}
        />
      )}

      {post.video && (
        <video
          src={getMediaUrl(post.video)}
          controls
          className="img-fluid rounded mb-2"
          style={{ width: "100%", maxHeight: "500px", objectFit: "contain" }}
        />
      )}

      <div className="d-flex justify-content-between align-items-center mt-2">
        <div>
          <button
            className="btn btn-outline-danger btn-sm me-2"
            onClick={handleLike}
          >
            {post.likes?.includes(user?._id) ? <FaHeart /> : <FaRegHeart />}{" "}
            {post.likes?.length || 0} Likes
          </button>
        </div>

        {user?._id === post.user?._id && (
          <div>
            <button
              className="btn btn-outline-secondary btn-sm me-2"
              onClick={() => setEditing(true)}
            >
              <FaEdit /> Edit
            </button>
            <button
              className="btn btn-outline-danger btn-sm"
              onClick={handleDelete}
            >
              <FaTrash /> Delete
            </button>
          </div>
        )}
      </div>

      <div className="mt-3">
        {post.comments?.map((c) => (
          <div key={c._id} className="border rounded p-2 mb-2 bg-light">
            <strong>{c.user?.name}: </strong> {c.text}
          </div>
        ))}

        <form onSubmit={handleComment} className="d-flex mt-2">
          <input
            type="text"
            className="form-control me-2"
            placeholder="Add a comment..."
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
          <button className="btn btn-primary btn-sm">Post</button>
        </form>
      </div>
    </div>
  );
};

export default PostCard;
