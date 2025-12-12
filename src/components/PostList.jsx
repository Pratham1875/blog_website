import React from "react";
import PostItem from "./PostItem";

export default function PostList({ posts }) {
  if (!posts || posts.length === 0) {
    return <div className="empty">No posts yet. Create the first post!</div>;
  }

  return (
    <div className="post-list">
      {posts.map(post => (
        <PostItem key={post.id} post={post} />
      ))}
    </div>
  );
}