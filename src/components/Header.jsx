import React from "react";
import { NavLink } from "react-router-dom";

export default function Header() {
  return (
    <header className="header">
      <div className="header-inner">
        <NavLink to="/" className="brand">My React Blog</NavLink>
        <nav>
          <NavLink to="/" end className={({isActive}) => isActive ? "navlink active" : "navlink"}>
            Home
          </NavLink>
          <NavLink to="/create" className={({isActive}) => isActive ? "navlink active" : "navlink"}>
            Create Post
          </NavLink>
        </nav>
      </div>
    </header>
  );
}