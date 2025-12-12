import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { usePosts } from "../context/PostContext";

export default function CreatePost() {
  const { addPost } = usePosts();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!title.trim() || !content.trim() || !author.trim()) {
      alert("Please fill out all fields.");
      return;
    }
    const id = addPost({ title, content, author });
    // clear
    setTitle("");
    setAuthor("");
    setContent("");
    // go to detail or home
    navigate(`/post/${id}`);
  }

  return (
    <div className="page">
      <h2>Create New Post</h2>
      <form className="form card" onSubmit={handleSubmit}>
        <label>
          Title
          <input value={title} onChange={e => setTitle(e.target.value)} />
        </label>
        <label>
          Author
          <input value={author} onChange={e => setAuthor(e.target.value)} />
        </label>
        <label>
          Content
          <textarea
            rows="8"
            value={content}
            onChange={e => setContent(e.target.value)}
          />
        </label>
        <div className="form-actions">
          <button type="submit" className="btn primary">Create Post</button>
        </div>
      </form>
    </div>
  );
}