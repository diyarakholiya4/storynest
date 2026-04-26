import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';

const BookDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user, toggleFavorite } = useContext(AuthContext);
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBook = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/api/books/${id}`);
        setBook(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching book details:", err);
        setLoading(false);
      }
    };
    fetchBook();
  }, [id]);

  if (loading) return <div className="books-container"><h2>Loading...</h2></div>;
  if (!book) return <div className="books-container"><h2>Book not found</h2></div>;

  // Check if book is in user's favorites
  const isFavorite = user?.favorites?.some(fav => 
    typeof fav === 'object' ? fav._id === book._id : fav === book._id
  );

  return (
    <div className="book-detail-container">
      <button className="btn-secondary" onClick={() => navigate('/books')} style={{ marginBottom: '2rem' }}>
        &larr; Back to Books
      </button>
      <div className="book-detail-grid">
        <div className="book-detail-image" style={{ backgroundImage: `url(${book.coverImage})` }}></div>
        <div className="book-detail-info">
          <h1>{book.title}</h1>
          <h3 className="author">by {book.author}</h3>
          <span className="book-category">{book.category}</span>
          
          <div className="description">
            <h4>Description</h4>
            <p>{book.description}</p>
          </div>

          {book.tableOfContents && book.tableOfContents.length > 0 && (
            <div className="book-index" style={{ marginBottom: '2rem' }}>
              <h4>Table of Contents</h4>
              <ul style={{ listStyleType: 'none', padding: 0, marginTop: '0.5rem' }}>
                {book.tableOfContents.map((chapter, i) => (
                  <li key={i} style={{ padding: '0.5rem 0', borderBottom: '1px solid #e2e8f0', opacity: 0.8 }}>
                    {chapter}
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <a 
              href={book.purchaseLink} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="btn-primary read-now-btn" 
              style={{ textDecoration: 'none', display: 'inline-block' }}
            >
              Buy on Amazon 🛒
            </a>
            
            {user && (
              <button 
                className="btn-secondary" 
                onClick={() => toggleFavorite(book._id)}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  gap: '0.5rem',
                  backgroundColor: isFavorite ? 'var(--secondary-color)' : 'transparent',
                  color: isFavorite ? 'white' : 'var(--text-color)',
                  borderColor: isFavorite ? 'var(--secondary-color)' : 'var(--primary-color)'
                }}
              >
                {isFavorite ? '❤️ Favorited' : '🤍 Add to Favorites'}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetail;
