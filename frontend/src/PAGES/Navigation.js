import React from 'react';
import { Link } from 'react-router-dom';
import '../css/Navigation.css'; // Import CSS from css folder

function Navigation() {
  return (
    <nav className="nav-bar">
      <div className="nav-logo">HealthCare Assist</div>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/signIn">Sign In</Link>
        <Link to="/signUp">Sign Up</Link>
        <Link to="/about">Diseases</Link>
      </div>
    </nav>
  );
}

export default Navigation;
