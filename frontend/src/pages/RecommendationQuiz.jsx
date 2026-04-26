import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

const RecommendationQuiz = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [books, setBooks] = useState([]);
  const [recommendations, setRecommendations] = useState([]);
  const navigate = useNavigate();

  const questions = [
    {
      id: 'vibe',
      question: 'What kind of vibe are you looking for right now?',
      options: [
        { label: 'I want to learn something and improve myself 📈', value: ['Self Help', 'Finance', 'Psychology', 'Philosophy'] },
        { label: 'I want to escape into another world 🌌', value: ['Science Fiction', 'Fantasy', 'Dystopian'] },
        { label: 'Give me drama, love, and emotions ❤️', value: ['Romance', 'Poetry', 'Fiction'] },
        { label: 'I want to know about real people and the past 🕰️', value: ['History', 'Biography', 'Classic'] }
      ]
    },
    {
      id: 'length',
      question: 'How much time do you have?',
      options: [
        { label: 'Just a quick, easy read 📖', value: 'short' },
        { label: 'I want a deep, long journey 📚', value: 'long' },
        { label: 'Doesn\'t matter, just give me a good book 🤷', value: 'any' }
      ]
    }
  ];

  useEffect(() => {
    // Fetch all books to filter later
    const fetchBooks = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/books');
        setBooks(res.data);
      } catch (err) {
        console.error("Error fetching books:", err);
      }
    };
    fetchBooks();
  }, []);

  const handleAnswer = (questionId, value) => {
    setAnswers({ ...answers, [questionId]: value });
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      generateRecommendations({ ...answers, [questionId]: value });
    }
  };

  const generateRecommendations = (finalAnswers) => {
    // Filter books based on selected categories
    const preferredCategories = finalAnswers.vibe;
    let filtered = books.filter(book => preferredCategories.includes(book.category));
    
    // If not enough matches, just show some highly rated ones (or random)
    if (filtered.length === 0) {
      filtered = books.slice(0, 3);
    }
    
    // Shuffle and pick top 3
    filtered = filtered.sort(() => 0.5 - Math.random()).slice(0, 3);
    setRecommendations(filtered);
    setStep(step + 1); // Move to results step
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers({});
    setRecommendations([]);
  };

  return (
    <div className="books-container" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', padding: '4rem 2rem' }}>
      {step < questions.length ? (
        <div className="quiz-card" style={{ background: 'var(--card-bg)', padding: '3rem', borderRadius: '12px', boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}>
          <h2 style={{ fontSize: '2rem', marginBottom: '2rem', color: 'var(--primary-color)' }}>
            {questions[step].question}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {questions[step].options.map((option, idx) => (
              <button 
                key={idx} 
                className="btn-secondary" 
                onClick={() => handleAnswer(questions[step].id, option.value)}
                style={{ padding: '1rem', fontSize: '1.1rem', textAlign: 'left', border: '2px solid var(--primary-color)', background: 'transparent' }}
              >
                {option.label}
              </button>
            ))}
          </div>
          <div style={{ marginTop: '2rem', opacity: 0.6 }}>
            Question {step + 1} of {questions.length}
          </div>
        </div>
      ) : (
        <div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Your Perfect Matches! ✨</h2>
          <p style={{ opacity: 0.8, marginBottom: '3rem' }}>Based on your reading taste, we highly recommend these books:</p>
          
          <div className="book-grid">
            {recommendations.map((book) => (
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
          
          <button className="btn-secondary" onClick={resetQuiz} style={{ marginTop: '3rem' }}>
            🔄 Retake Quiz
          </button>
        </div>
      )}
    </div>
  );
};

export default RecommendationQuiz;
