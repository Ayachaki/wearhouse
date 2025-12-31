import React, { useContext, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import AuthContext from '../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  // Get user initials for avatar
  const getUserInitials = () => {
    if (!user || !user.username) return 'U';
    return user.username.charAt(0).toUpperCase();
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <button className="navbar-mobile-toggle" onClick={toggleMobileMenu}>
          ☰
        </button>
        <Link to="/" className="navbar-logo" onClick={() => setMobileMenuOpen(false)}>
          <h1>WEARHOUSE</h1>
        </Link>
        <div className={`navbar-menu ${mobileMenuOpen ? 'active' : ''}`}>
          <Link to="/" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>Home</Link>
          <Link to="/men" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>Men</Link>
          <Link to="/women" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>Women</Link>
          {user ? (
            <>
              {user.role === 'ADMIN' && (
                <Link to="/admin" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>Admin</Link>
              )}
              <div className="navbar-user-section">
                <span className="navbar-user-avatar">{getUserInitials()}</span>
                <span className="navbar-user">{user.username}</span>
              </div>
              <button onClick={handleLogout} className="navbar-button">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/signin" className="navbar-link" onClick={() => setMobileMenuOpen(false)}>Sign In</Link>
              <Link to="/signup" className="navbar-button" onClick={() => setMobileMenuOpen(false)}>Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
