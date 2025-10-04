import Nav from "../../COMPONENTS/Navbar/Nav";
import Footer from "../../COMPONENTS/Footer/Footer";
import React,{ useState } from 'react';
import './Login.css';

    export default function Login() {
        
      const [activeTab, setActiveTab] = useState('user'); // 'user' or 'admin'
      const [userFormData, setUserFormData] = useState({
        email: '',
        password: '',
        rememberMe: false
      });
      let MainPage;
      const [adminFormData, setAdminFormData] = useState({
        adminId: '',
        password: '',
        secretKey: ''
      });
    
      const handleUserInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setUserFormData(prev => ({
          ...prev,
          [name]: type === 'checkbox' ? checked : value
        }));
      };
    
      const handleAdminInputChange = (e) => {
        const { name, value } = e.target;
        setAdminFormData(prev => ({
          ...prev,
          [name]: value
        }));
      };
    
      const handleUserSubmit = (e) => {
        e.preventDefault();
        console.log('User Login:', userFormData);
        // Add user login logic here
        alert('User login submitted!');
      };
    
      const handleAdminSubmit = (e) => {
        e.preventDefault();
        console.log('Admin Login:', adminFormData);
        // Add admin login logic here
        alert('Admin login submitted!');
      };
    
    return(
        <>
        <Nav/>
        <div className="login-container">
          <div className="login-card">
            {/* Header */}
            <div className="login-header">
              <h1 className="login-title">Welcome to SPONSOR</h1>
              <p className="login-subtitle">Please sign in to your account</p>
            </div>
    
            {/* Tab Switcher */}
            <div className="login-tabs">
              <button 
                className={`login-tab ${activeTab === 'user' ? 'login-tab--active' : ''}`}
                onClick={() => setActiveTab('user')}
              >
                <span className="tab-icon">👤</span>
                User Login
              </button>
              <button 
                className={`login-tab ${activeTab === 'admin' ? 'login-tab--active' : ''}`}
                onClick={() => setActiveTab('admin')}
              >
                <span className="tab-icon">🔒</span>
                Administrator
              </button>
            </div>
    
            {/* Forms Container */}
            <div className="login-forms">
              {/* User Login Form */}
              <div className={`login-form-container ${activeTab === 'user' ? 'login-form-container--active' : ''}`}>
                <form onSubmit={handleUserSubmit} className="login-form">
                  <div className="form-group">
                    <label htmlFor="user-email" className="form-label">Email Address</label>
                    <input
                      type="email"
                      id="user-email"
                      name="email"
                      className="form-input"
                      placeholder="Enter your email"
                      value={userFormData.email}
                      onChange={handleUserInputChange}
                      required
                    />
                    <span className="input-icon">📧</span>
                  </div>
    
                  <div className="form-group">
                    <label htmlFor="user-password" className="form-label">Password</label>
                    <input
                      type="password"
                      id="user-password"
                      name="password"
                      className="form-input"
                      placeholder="Enter your password"
                      value={userFormData.password}
                      onChange={handleUserInputChange}
                      required
                    />
                    <span className="input-icon">🔑</span>
                  </div>
    
                  <div className="form-group form-group--checkbox">
                    <label className="checkbox-label">
                      <input
                        type="checkbox"
                        name="rememberMe"
                        checked={userFormData.rememberMe}
                        onChange={handleUserInputChange}
                        className="checkbox-input"
                      />
                      <span className="checkbox-custom"></span>
                      Remember me
                    </label>
                    <a href="/forgot-password" className="forgot-link">Forgot Password?</a>
                  </div>
    
                  <button type="submit" value={MainPage} className="login-button login-button--user">
                    Sign In as User
                    <span className="button-icon">→</span>
                  </button>
    
                  <div className="form-footer">
                    <p>Don't have an account? <a href="/register" className="register-link">Sign up</a></p>
                  </div>
                </form>
              </div>
    
              {/* Admin Login Form */}
              <div className={`login-form-container ${activeTab === 'admin' ? 'login-form-container--active' : ''}`}>
                <form onSubmit={handleAdminSubmit} className="login-form">
                  <div className="admin-notice">
                    <span className="notice-icon">⚠️</span>
                    <p>Administrative access only. Unauthorized access is prohibited.</p>
                  </div>
    
                  <div className="form-group">
                    <label htmlFor="admin-id" className="form-label">Admin ID</label>
                    <input
                      type="text"
                      id="admin-id"
                      name="adminId"
                      className="form-input"
                      placeholder="Enter admin ID"
                      value={adminFormData.adminId}
                      onChange={handleAdminInputChange}
                      required
                    />
                    <span className="input-icon">👨‍💼</span>
                  </div>
    
                  <div className="form-group">
                    <label htmlFor="admin-password" className="form-label">Password</label>
                    <input
                      type="password"
                      id="admin-password"
                      name="password"
                      className="form-input"
                      placeholder="Enter admin password"
                      value={adminFormData.password}
                      onChange={handleAdminInputChange}
                      required
                    />
                    <span className="input-icon">🔐</span>
                  </div>
    
                  <div className="form-group">
                    <label htmlFor="admin-secret" className="form-label">Security Key</label>
                    <input
                      type="password"
                      id="admin-secret"
                      name="secretKey"
                      className="form-input"
                      placeholder="Enter security key"
                      value={adminFormData.secretKey}
                      onChange={handleAdminInputChange}
                      required
                    />
                    <span className="input-icon">🗝️</span>
                  </div>
    
                  <button type="submit" className="login-button login-button--admin">
                    Admin Access
                    <span className="button-icon">🚀</span>
                  </button>
    
                  <div className="form-footer">
                    <p className="admin-help">
                      Need help? Contact <a href="Vishula:admin@sponsor.com" className="admin-contact">System Administrator</a>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>

        <Footer/>
        </>
    );
}

    