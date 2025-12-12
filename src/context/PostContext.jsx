import React, { createContext, useContext, useEffect, useState } from "react";

const PostContext = createContext();
export function usePosts() {
  return useContext(PostContext);
}

const STORAGE_KEY = "react_blog_posts_v1";

function safeReadStorage() {
  try {
    if (typeof window === "undefined") return [];
    if (!window.localStorage) return [];
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    
    console.warn("Could not read localStorage:", err?.message || err);
    return [];
  }
}

function safeWriteStorage(posts) {
  try {
    if (typeof window === "undefined") return;
    if (!window.localStorage) return;
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  } catch (err) {
    
    console.warn("Could not write to localStorage:", err?.message || err);
  }
}

export function PostsProvider({ children }) {
  
  const [posts, setPosts] = useState(() => safeReadStorage());

  useEffect(() => {
    safeWriteStorage(posts);
  }, [posts]);

  function addPost({ title, content, author }) {
    const newPost = {
      id: Date.now().toString(),
      title,
      content,
      author,
      createdAt: new Date().toISOString(),
    };
    setPosts(prev => [newPost, ...prev]);
    return newPost.id;
  }

  function updatePost(id, updates) {
    setPosts(prev => prev.map(p => (p.id === id ? { ...p, ...updates } : p)));
  }

  function deletePost(id) {
    setPosts(prev => prev.filter(p => p.id !== id));
  }

  const value = { posts, addPost, updatePost, deletePost };

  return <PostContext.Provider value={value}>{children}</PostContext.Provider>;
}