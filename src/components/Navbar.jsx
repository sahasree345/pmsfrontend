import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/Navbar.css';

const Navbar = ({ isLoggedIn, onSignOut }) => {
  const handleSignOut = () => {
    onSignOut();
  };

  return (
    <nav className="navbar">
      <div className="navbar-logo">
        <NavLink to="/">PropManager</NavLink>
      </div>
      {isLoggedIn ? (
        <ul className="navbar-links">
          <li><NavLink to="/" activeclassname="active">Home</NavLink></li>
          <li><NavLink to="/properties" activeclassname="active">Properties</NavLink></li>
          <li><NavLink to="/tenants" activeclassname="active">Tenants</NavLink></li>
          <li><NavLink to="/payments" activeclassname="active">Payments</NavLink></li>
          <li><NavLink to="/contact" activeclassname="active">Contact</NavLink></li>
          <li><button onClick={handleSignOut} className="signout-btn">Sign Out</button></li>
        </ul>
      ) : (
        <ul className="auth-links">
          <li><NavLink to="/signin" activeclassname="active">Sign In</NavLink></li>
          <li><NavLink to="/signup" activeclassname="active">Sign Up</NavLink></li>
        </ul>
      )}
    </nav>
  );
};

export default Navbar;