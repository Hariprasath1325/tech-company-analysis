import React from 'react';
import { Link } from 'react-router-dom';
import { FaUserShield, FaHome } from 'react-icons/fa';

const Navbar = ({ isAdmin, adminInfo, onLogout }) => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-brand">
          🚀 Tech Insights
        </Link>
        <div className="navbar-links">
          <Link to="/">
            <FaHome /> Home
          </Link>
          {isAdmin ? (
            <div className="navbar-admin-info">
              <span className="navbar-admin-name">
                <FaUserShield /> {adminInfo?.fullName}
              </span>
              <Link to="/admin/dashboard" className="btn btn-primary" style={{padding: '0.5rem 1.5rem', fontSize: '0.9rem'}}>
                Dashboard
              </Link>
              <button onClick={onLogout} className="btn-logout">
                Logout
              </button>
            </div>
          ) : (
            <Link to="/admin/login" className="btn btn-primary" style={{padding: '0.5rem 1.5rem', fontSize: '0.9rem'}}>
              Admin Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;