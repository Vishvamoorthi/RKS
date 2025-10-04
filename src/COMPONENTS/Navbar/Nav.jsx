import "./Nav.css";
import React, { useState } from "react";
import { Link } from 'react-router-dom';

export default function Nav() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    // Add your search logic here
  };

  return (
    <nav className="navbar">
      {/* Left: Gradient Title */}
      <div className="gradient-title">SPONSER</div>

      {/* Center: Search Box */}
      <div className="navbar-search">
        <input
          type="text"
          className="search-input"
          placeholder="Search..."
          value={searchQuery}
          onChange={handleSearch}
        />
      </div>

      {/* Mobile Menu Toggle */}
      <div className="menu-toggle" onClick={toggleMenu}>
        <span></span>
        <span></span>
        <span></span>
      </div>

      {/* Right: Navigation Links */}
      <ul className={`navbar-links ${isMenuOpen ? 'active' : ''}`}>
        <li><Link to="/">HOME</Link></li>
        <Link to="About"><li>ABOUT</li></Link>
          <Link to="Blogs"><li>BLOG</li></Link>
          <Link to= "Login"> <button>LOG IN</button>
        </Link>

      </ul>
    </nav>
  );
}