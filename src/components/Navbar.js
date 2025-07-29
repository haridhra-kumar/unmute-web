import React, { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
// import logo from '../logo.svg';
import './Navbar.css';

const Navbar = () => {
  const [aboutOpen, setAboutOpen] = useState(false);
  const dropdownRef = useRef(null);
  const { user, logout } = useAuth();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const userDropdownRef = useRef(null);
  const navigate = useNavigate();

  // Close about dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setAboutOpen(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setUserDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Keep dropdown open on click, close only when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setAboutOpen(false);
      }
    };
    if (aboutOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    } else {
      document.removeEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [aboutOpen]);

  return (
    <nav className="navbar custom-navbar">
      <div className="navbar-logo">
        <NavLink to="/">
          <img src="/iconname.png" alt="Unmute Logo" />
        </NavLink>
      </div>
      <ul className="navbar-links">
        {user && (
          <li>
            <NavLink to={user.role === 'admin' ? '/admin-dashboard' : '/user-dashboard'}>Dashboard</NavLink>
          </li>
        )}
        <li><NavLink to="/">Home</NavLink></li>
        <li
          className="dropdown"
          ref={dropdownRef}
        >
          <button
            type="button"
            className="dropdown-btn"
            aria-haspopup="true"
            aria-expanded={aboutOpen}
            onClick={() => setAboutOpen((open) => !open)}
          >
            About Us
          </button>
          <ul
            className="dropdown-content"
            style={{ display: aboutOpen ? 'block' : 'none' }}
            tabIndex={-1}
          >
            <li><NavLink to="/about/why-unmute" onClick={() => setAboutOpen(false)}>Why Unmute</NavLink></li>
            <li><NavLink to="/about/our-story" onClick={() => setAboutOpen(false)}>Our Story</NavLink></li>
            <li><NavLink to="/about/mission-vision" onClick={() => setAboutOpen(false)}>Mission/Vision</NavLink></li>
            <li><NavLink to="/about/meet-the-team" onClick={() => setAboutOpen(false)}>Meet the Team</NavLink></li>
          </ul>
        </li>
        <li><NavLink to="/services">Our Services</NavLink></li>
        <li><NavLink to="/faqs">FAQs</NavLink></li>
        <li><NavLink to="/your-tools">Your Tools</NavLink></li>
        <li>
          <NavLink to="/register" className="book-btn">Book a Consultation Now</NavLink>
        </li>
        {!user ? (
          <li className="login-btn"><NavLink to="/login" className="cta-btn">Log In</NavLink></li>
        ) : (
          <li className="user-dropdown" ref={userDropdownRef}>
            <button
              className="user-btn"
              onClick={() => setUserDropdownOpen((open) => !open)}
              aria-haspopup="true"
              aria-expanded={userDropdownOpen}
            >
              <span className="profile-icon">{user.name ? user.name.charAt(0).toUpperCase() : '?'}</span>
              {user.name}
              <span className={`chevron-icon${userDropdownOpen ? ' open' : ''}`}>
                <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 8L10 12L14 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </span>
            </button>
            {userDropdownOpen && (
              <div className="user-dropdown-content-box">
                <div className="dropdown-arrow" />
                <ul className="user-dropdown-content">
                  <li className="dropdown-divider" />
                  <li>
                    <button
                      className="logout-btn redesigned"
                      onClick={() => {
                        setUserDropdownOpen(false);
                        logout();
                      }}
                    >
                      <span className="logout-icon" aria-hidden="true">
                        <svg width="18" height="18" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M7 10H15M15 10L12 7M15 10L12 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                          <path d="M10 4V6C10 7.10457 9.10457 8 8 8H5C3.89543 8 3 8.89543 3 10V14C3 15.1046 3.89543 16 5 16H8C9.10457 16 10 15.1046 10 14V12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </span>
                      Log out
                    </button>
                  </li>
                </ul>
              </div>
            )}
          </li>
        )}
      </ul>
    </nav>
  );
};

export default Navbar; 