import React, { useState, useMemo } from "react";
import PostList from "../components/PostList";
import { usePosts } from "../context/PostContext";

export default function Home() {
  const { posts } = usePosts();
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return posts;
    return posts.filter(
      p =>
        p.title.toLowerCase().includes(q) ||
        p.author.toLowerCase().includes(q)
    );
  }, [posts, query]);

  return (
    <div className="page">
      <div className="page-header">
        <h1>Blog</h1>
        <div className="controls">
          <input
            placeholder="Search by title or author..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      <PostList posts={filtered} />
    </div>
  );
}