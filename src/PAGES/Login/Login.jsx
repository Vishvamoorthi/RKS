import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Login.css';
export const API_URL = 'http://127.0.0.1:5000';


export default function Login({ isOpen, onLoginSuccess }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '', role: 'user' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setError('');
  };

  const handleRoleChange = (e) => {
    setFormData(prev => ({ ...prev, role: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      // Choose endpoint based on role
      const endpoint = formData.role === 'admin' ? '/login/admin' : '/login/user';

      const response = await fetch(`${API_URL}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: formData.email,
          password: formData.password,
          ...(formData.role === 'admin' && { adminId: formData.email }) // for admin backend
        }),
      });

      const data = await response.json();

      if (response.ok) {
        // Save token and email in localStorage
        localStorage.setItem('token', data.token || data.access_token);
        localStorage.setItem('email', formData.email);

        onLoginSuccess(data.token || data.access_token);

        // Navigate to respective pages
        if (formData.role === 'admin') {
          navigate('/admin');
        } else {
          navigate('/');
        }
      } else {
        setError(data.msg || data.message || 'Login failed. Please check your credentials.');
      }
    } catch (err) {
      setError('Invalid email or password. Please sign up');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="login-modal-overlay">
      <div className="login-container">
        <div className="login-card">
          <div className="login-header">
            <h1 className="login-title">Welcome Back!</h1>
            <p className="login-subtitle">Please sign in to continue</p>
<div className="role-selector">
  <input
    type="radio"
    name="role"
    id="role-user"
    value="user"
    checked={formData.role === 'user'}
    onChange={handleRoleChange}
  />
  <label htmlFor="role-user">User</label>
  
  <input
    type="radio"
    name="role"
    id="role-admin"
    value="admin"
    checked={formData.role === 'admin'}
    onChange={handleRoleChange}
  />
  <label htmlFor="role-admin">Admin</label>
</div>                                                    
          </div>

          {error && (
            <div className="error-message">
              <span className="error-icon">⚠️</span>
              <p className="error-text">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label htmlFor="email" className="form-label">Email / Admin ID</label>
              <input
                type="text"
                id="email"
                name="email"
                className="form-input"
                placeholder="Enter your email or admin ID"
                value={formData.email}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
            </div>

            <div className="form-group">
              <label htmlFor="password" className="form-label">Password</label>
              <input
                type="password"
                id="password"
                name="password"
                className="form-input"
                placeholder="Enter your password"
                value={formData.password}
                onChange={handleInputChange}
                required
                disabled={loading}
              />
            </div>

            <button
              type="submit"
              className={`login-button ${loading ? 'login-button--loading' : ''}`}
              disabled={loading}
            >
              {loading ? 'Signing In...' : 'Sign In'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
