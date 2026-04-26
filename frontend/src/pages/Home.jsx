import React from 'react';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();
  return (
    <div className="home-container">
      <header className="hero">
        <h1>Welcome to Storynest</h1>
        <p>Your digital sanctuary for reading and discovering stories.</p>
        <button className="btn-primary" onClick={() => navigate('/books')}>Explore Books</button>
      </header>
    </div>
  );
};

export default Home;
