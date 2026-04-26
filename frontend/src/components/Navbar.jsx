import React, { useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <Link to="/">📚 Storynest</Link>
      </div>
      <ul className="nav-links">
        {user ? (
          <>
            <li><Link to="/books">Explore Books</Link></li>
            <li><Link to="/recommendations">Find My Book ✨</Link></li>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><button className="btn-secondary" onClick={handleLogout} style={{ padding: '0.5rem 1rem' }}>Logout</button></li>
          </>
        ) : (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/signup">Sign Up</Link></li>
          </>
        )}
      </ul>
    </nav>
  );
};

export default Navbar;
