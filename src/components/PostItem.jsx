import React from "react";
import { Link } from "react-router-dom";

export default function PostItem({ post }) {
  const snippet = post.content.length > 100 ? post.content.slice(0, 100) + "..." : post.content;

  return (
    <article className="post-item card">
      <div className="post-main">
        <h3 className="post-title"><Link to={`/post/${post.id}`}>{post.title}</Link></h3>
        <div className="post-meta">by {post.author}</div>
        <p className="post-snippet">{snippet}</p>
      </div>
      <div className="post-actions">
        <Link className="btn small" to={`/post/${post.id}`}>Read</Link>
      </div>
    </article>
  );
}