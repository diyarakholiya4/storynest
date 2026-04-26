import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Link, Navigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, loading } = useContext(AuthContext);

  if (loading) return <div className="home-container"><h2>Loading...</h2></div>;
  
  if (!user) {
    return <Navigate to="/login" />;
  }

  return (
    <div className="books-container">
      <div style={{ marginBottom: '2rem', paddingBottom: '1rem', borderBottom: '1px solid #e2e8f0' }}>
        <h2>Welcome, {user.email}!</h2>
        <p style={{ opacity: 0.8, marginTop: '0.5rem' }}>Here is your personal reading dashboard.</p>
      </div>

      <h3>Your Favorites ({user.favorites?.length || 0})</h3>
      
      {user.favorites && user.favorites.length > 0 ? (
        <div className="book-grid">
          {user.favorites.map((book) => (
            <Link to={`/book/${book._id}`} key={book._id} className="book-card-link" style={{ textDecoration: 'none', color: 'inherit' }}>
              <div className="book-card">
                <div className="book-cover-placeholder" style={{ backgroundImage: `url(${book.coverImage})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                <h3>{book.title}</h3>
                <p>{book.author}</p>
                <span className="book-category">{book.category}</span>
              </div>
            </Link>
          ))}
        </div>
      ) : (
        <div style={{ marginTop: '2rem', padding: '2rem', background: 'var(--card-bg)', borderRadius: '12px', textAlign: 'center' }}>
          <p style={{ marginBottom: '1rem' }}>You haven't added any books to your favorites yet.</p>
          <Link to="/books" className="btn-primary" style={{ display: 'inline-block', textDecoration: 'none' }}>
            Explore Books
          </Link>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
