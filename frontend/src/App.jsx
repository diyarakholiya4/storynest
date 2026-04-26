import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Login from './pages/Login';
import Signup from './pages/Signup';
import BookList from './pages/BookList';
import BookDetail from './pages/BookDetail';
import Dashboard from './pages/Dashboard';
import RecommendationQuiz from './pages/RecommendationQuiz';
import ProtectedRoute from './components/ProtectedRoute';
import { AuthProvider, AuthContext } from './context/AuthContext';
import './index.css';

const RootRoute = () => {
  const { user, loading } = useContext(AuthContext);
  if (loading) return <div className="home-container"><h2>Loading...</h2></div>;
  return user ? <Navigate to="/books" replace /> : <Navigate to="/login" replace />;
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="app-container">
          <Navbar />
          <main className="main-content">
            <Routes>
              <Route path="/" element={<RootRoute />} />
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              
              <Route element={<ProtectedRoute />}>
                <Route path="/books" element={<BookList />} />
                <Route path="/book/:id" element={<BookDetail />} />
                <Route path="/dashboard" element={<Dashboard />} />
                <Route path="/recommendations" element={<RecommendationQuiz />} />
              </Route>
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
