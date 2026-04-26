import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/books');
        setBooks(res.data);
        setLoading(false);
      } catch (err) {
        console.error("Error fetching books:", err);
        setLoading(false);
      }
    };
    fetchBooks();
  }, []);

  if (loading) return <div className="books-container"><h2>Loading...</h2></div>;

  return (
    <div className="books-container">
      <h2>Explore Books</h2>
      <div className="book-grid">
        {books.map((book) => (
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
    </div>
  );
};

export default BookList;
