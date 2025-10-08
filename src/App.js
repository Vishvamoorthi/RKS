import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { jwtDecode } from 'jwt-decode';// Corrected default import

// Import Pages and Components with file extensions
import Home from './PAGES/Home/Home.jsx';
import AdminHome from './PAGES/Home/AdminHome.jsx'; // Assuming you have this component
import Login from './PAGES/Login/Login.jsx';
import Navbar from './COMPONENTS/Navbar/Nav.jsx';
import Footer from './COMPONENTS/Footer/Footer.jsx';

// Import Main CSS
import './App.css';

export const API_URL = 'http://localhost:5000/api';
// A component to protect routes that require authentication
const PrivateRoute = ({ user, role, children }) => {
  if (!user) {
    // If no user, show login
    return <Navigate to="/" />; 
  }
  if (user.role !== role) {
    // If wrong role, go to home
    return <Navigate to="/" />;
  }
  return children;
};

export default function App() {
  const [user, setUser] = useState(null);
  const [isLoginModalOpen, setLoginModalOpen] = useState(true);

  // Check for existing token on initial load
  useEffect(() => {
    const token = localStorage.getItem('token');
    if (token) {
      try {
        const decodedToken = jwtDecode(token); // Use correct function name
        // Optional: Check if token is expired
        if (decodedToken.exp * 1000 > Date.now()) {
          setUser({
            name: decodedToken.identity.name,
            role: decodedToken.identity.role,
          });
          setLoginModalOpen(false); // User is logged in, hide modal
        } else {
          // Token is expired
          localStorage.removeItem('token');
          setLoginModalOpen(true);
        }
      } catch (error) {
        console.error("Invalid token:", error);
        localStorage.removeItem('token');
        setLoginModalOpen(true);
      }
    } else {
      setLoginModalOpen(true); // No token, show login modal
    }
  }, []);

  const handleLoginSuccess = (token) => {
    localStorage.setItem('token', token);
    const decodedToken = jwtDecode(token); // Use correct function name
    setUser({
      name: decodedToken.identity.name,
      role: decodedToken.identity.role,
    });
    setLoginModalOpen(false); // Close modal on successful login
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setLoginModalOpen(true); // Show login modal on logout
  };

  return (
    <Router>
      {/* Apply blur effect when modal is open */}
      <div className={`app-container ${isLoginModalOpen ? 'blurred' : ''}`}>
        <Navbar user={user} onLogout={handleLogout} />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home user={user} />} />
            {/* Example of other routes you might have */}
            {/* <Route path="/about" element={<About />} /> */}
            
            <Route
              path="/admin"
              element={
                <PrivateRoute user={user} role="admin">
                  <AdminHome />
                </PrivateRoute>
              }
            />
          </Routes>
        </main>
              <Login
        isOpen={isLoginModalOpen}
        onLoginSuccess={handleLoginSuccess}
        onClose={() => setLoginModalOpen(false)} // Allow closing the modal
      />
        <Footer />
      </div>


    </Router>
  );
}

