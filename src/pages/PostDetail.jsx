import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { usePosts } from "../context/PostContext";

export default function PostDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { posts, deletePost, updatePost } = usePosts();
  const post = posts.find(p => p.id === id);

  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(post?.title || "");
  const [editAuthor, setEditAuthor] = useState(post?.author || "");
  const [editContent, setEditContent] = useState(post?.content || "");

  if (!post) {
    return (
      <div className="page">
        <h2>Post not found</h2>
        <button onClick={() => navigate("/")}>Back to home</button>
      </div>
    );
  }

  function handleDelete() {
    if (confirm("Delete this post?")) {
      deletePost(id);
      navigate("/");
    }
  }

  function handleSave(e) {
    e.preventDefault();
    if (!editTitle || !editAuthor || !editContent) {
      alert("All fields required.");
      return;
    }
    updatePost(id, {
      title: editTitle,
      author: editAuthor,
      content: editContent,
    });
    setIsEditing(false);
  }

  return (
    <div className="page">
      {!isEditing ? (
        <>
          <h2>{post.title}</h2>
          <div className="meta">by {post.author} • {new Date(post.createdAt).toLocaleString()}</div>
          <div className="post-content card">
            <p style={{ whiteSpace: "pre-wrap" }}>{post.content}</p>
          </div>

          <div className="actions">
            <button className="btn" onClick={() => setIsEditing(true)}>Edit</button>
            <button className="btn danger" onClick={handleDelete}>Delete</button>
            <button className="btn" onClick={() => navigate("/")}>Back</button>
          </div>
        </>
      ) : (
        <form className="form card" onSubmit={handleSave}>
          <label>
            Title
            <input value={editTitle} onChange={e => setEditTitle(e.target.value)} />
          </label>
          <label>
            Author
            <input value={editAuthor} onChange={e => setEditAuthor(e.target.value)} />
          </label>
          <label>
            Content
            <textarea rows="8" value={editContent} onChange={e => setEditContent(e.target.value)} />
          </label>
          <div className="form-actions">
            <button className="btn primary" type="submit">Save</button>
            <button className="btn" type="button" onClick={() => setIsEditing(false)}>Cancel</button>
          </div>
        </form>
      )}
    </div>
  );
}