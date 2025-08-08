import React, { useState } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';   // ← new
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="header" id="header">
      <div className="logo">Logo</div>

      {/* hamburger / close icon */}
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen((prev) => !prev)}
        aria-label={menuOpen ? 'Close menu' : 'Open menu'}
      >
        {menuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
      </button>

      <nav className={`nav ${menuOpen ? 'open' : ''}`}>
        <ul className="nav-links">
          <li><a href="#">Home</a></li>
          <li><a href="#">Company Review</a></li>
          <li><a href="#">Salary</a></li>
        </ul>

        <div className="nav-buttons">
          <button className="sign-in">Sign In</button>
          <button className="post-job">Post a Job</button>
        </div>
      </nav>
    </header>
  );
}
