import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo">
          User Management
        </Link>
        <ul className="navbar-menu">
          <li className="navbar-item">
            <Link 
              to="/" 
              className={location.pathname === '/' ? 'navbar-link active' : 'navbar-link'}
            >
              Users
            </Link>
          </li>
          <li className="navbar-item">
            <Link 
              to="/add" 
              className={location.pathname === '/add' ? 'navbar-link active' : 'navbar-link'}
            >
              Add User
            </Link>
          </li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
