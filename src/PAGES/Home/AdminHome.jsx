import Footer from "../../COMPONENTS/Footer/Footer";  
import Nav from "../../COMPONENTS/Navbar/Nav";
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Home.css";

export default function AdminHome() {
  const navigate = useNavigate();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [user, setUser] = useState(null);
  const [stats, setStats] = useState({
    totalProducts: 45,
    totalOrders: 128,
    totalRevenue: 45680,
    activeUsers: 342
  });

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      
      // Check if user is admin
      if (parsedUser.role !== 'admin') {
        navigate('/');
        return;
      }
      
      setUser(parsedUser);
      verifyToken(token);
    } catch (error) {
      console.error('Error parsing user data:', error);
      navigate('/login');
    }
  }, [navigate]);

  const verifyToken = async (token) => {
    try {
      const response = await fetch('http://localhost:5000/api/verify-token', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ token })
      });

      if (!response.ok) {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
        navigate('/login');
      }
    } catch (error) {
      console.error('Token verification failed:', error);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const adminMenuItems = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'products', icon: '📦', label: 'Manage Products' },
    { id: 'orders', icon: '🛒', label: 'Orders' },
    { id: 'users', icon: '👥', label: 'Users' },
    { id: 'analytics', icon: '📈', label: 'Analytics' },
    { id: 'reports', icon: '📄', label: 'Reports' },
  ];

  const settingsItems = [
    { id: 'settings', icon: '⚙️', label: 'Settings', action: () => console.log('Settings') },
    { id: 'help', icon: '❓', label: 'Help & Support', action: () => console.log('Help') },
    { id: 'logout', icon: '🚪', label: 'Logout', action: handleLogout },
  ];

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <>
      <Nav />
      <div className="layout">
        {/* Admin Sidebar */}
        <aside className={`sidebar ${isCollapsed ? 'sidebar--collapsed' : ''}`}>
          <div className="sidebar__header">
            <button
              className="sidebar__toggle"
              onClick={() => setIsCollapsed(!isCollapsed)}
              aria-label="Toggle sidebar"
            >
              {isCollapsed ? '→' : '←'}
            </button>
          </div>

          <div className="sidebar__profile">
            <div className="sidebar__avatar">
              <img 
                src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAALoAAACUCAMAAAATdsOFAAAAZlBMVEX///8AAAD39/fv7+/CwsL09PTf39/7+/vq6urV1dWsrKwVFRWPj48xMTFHR0dra2vJycmZmZlRUVG3t7csLCyfn58eHh5wcHClpaUmJiaFhYV3d3dWVlZMTEw4ODhmZmYNDQ1AQEBjGQmZAAAFDElEQVR4nO2b2YKqMAyGD1tZFRAREBF4/5c8KglWR6FqC7nodznD6D81ze6/fxqNRqPRaDQajUaj0Wg0mguuaTqOabpr6/gQy7eDqGhPp7aIAtu31tYjipmkxcbg2Bdp4qytSoSyfdAN6k/l2rpmyfq/ugf6bG1tk/ind8Kv7Py19b3FLA9Tyg2jK4mavHecFn7l6K2t8hVezGusjpnPLvjZcc//vCWo3ePMvIoeBHpRxRk8Oe3WXXlTms+/dcvdXTu1AFWP0iL26vdeND5Q08oNStS1eeu9szFS5Usqm8M/g6p+wnX7Pf57yXLK5nAKtOOXxoIwvA8xHXPP8DhnwuX44QTL6Jpn9C723JM2OiEqx46C6vlHMeBSScWaQc5ZINh4YDK9elUisE8MGK/F5H1ejFTEuyDoZSLVqoRoPhID/+hWrSYxrCG3qmbdy4A9JJIVhSzMDj/KqszBYkIKPgYsoBB9vqZj7CAlFX0+Fw4Cyik+jO3Zh5+SQgrBJABJIAVTqUmQoSTthBsVfnf7g5ZAwQHVtHAOTkj6lwZDyNaFe4oBHemQxx5Fn4/oOMcAbFf0+Xa41hQKJX9oNPaCaSzb3h4/UCitzSGfCgWPMRv+0z2JxmkLxi7m7eBqnBSLEgNKUzETSKD9SCFxvFiMIX7sLvbvSNjLaAOdwLEnIR3XeMWHkxQo86EYNKiMZkzsrsyGJXyw/tPGXgsfm7gz9QZUGcaeyqFfLh8UecahnLiq7jglE66oFsDDocVhQlWOY5mGQjdgBG+q0b3Nw+MOn6FjLjewIXc5+OyFeDe7T8JoRCOOcjxU42Q/WYRn34dkHSVDH3BzblS9y20G8dJhds7NJcOUQGH3jMud+8Vsmrg+RtGxjht++t79HUySIDFmoZClv8TZTQsnM4d5xvLzOel5QlG8FdTVtPArhyIgFY+uBLtwXviVbkdrlSrZiuke6IXbTcph7ZO2cNOcrr4xTa/e8dRsnj+RlkYu4DytTZ3jKEg8zn2bXhJE8fnhoUNJ4L6ympfUFcHrhUzLD4qHs69XHz8mPa8nZRPlssNy/tnzyuGJF7MRcB0lv7655l6Mk9519KlQf8LJOWcUrdbSsLjtwKOw6TL+r1a6rM5dQ/+qvHiHa9/vx3Gdc78r/3R50bsHAuG2vExG5d/UPWm3ovYA37v6qskfjDuni6c0CYbQ99uB02QYXsOFMxqGmXn1dX1v47lvF42rDkb/ww+dCRs/uGJJFzkuk/40zBp7Nwuau4eJ1I+bITgnCJczGdxUj38MKONWqvDk8lewaXH+uWAY13wX8jIueJdOQvMwA9PbLdNZCnAeJKMFB65qmeG1BZZeSblbrPouDfoK2LCTtXcGXqZbwNrHaCTJOl14uVp9+ssg55NWnWF4U+/b4Z0O0mzTA2tXPzIATxxJ6/Dj+G8j6wXf4cmPITh8V20xuXxfht+AU20xjYK3AYtR/E0C57ONbzFwL1xt2g52KXfe7A0fpeJKD01d7qvGUuPz9JtIvlFg7Eo3lN1WWrrLYy+w5gsbGLILMgbfmVCZPcJ+ZSjZFziD9K3KMU1yVhOz4WVVDgvswa1L/1IRLMuqXDeBUnIn+3WH1Q2lVR5sTUvfaoWmtVLphlLpKrtgyUZN2Bti0l7lNXVv84C9dP9r3RIwtYubXtRsawWH49fbJlLcz3DZ1FT3exzGCC6FaTQajUaj0Wg0Go1Go9FoLvwHba00T+jNFcEAAAAASUVORK5CYII='
                alt="Admin Avatar"
                className="sidebar__avatar-img"
              />
              <div className="sidebar__status-indicator"></div>
            </div>
            {!isCollapsed && (
              <div className="sidebar__user-info">
                <h4 className="sidebar__user-name">{user.name}</h4>
                <p className="sidebar__user-role">Administrator</p>
              </div>
            )}
          </div>

          <nav className="sidebar__nav">
            <div className="sidebar__section">
              {!isCollapsed && <h5 className="sidebar__section-title">Admin Menu</h5>}
              <ul className="sidebar__menu">
                {adminMenuItems.map(item => (
                  <li key={item.id} className="sidebar__menu-item">
                    <button
                      className="sidebar__menu-link"
                      data-tooltip={item.label}
                    >
                      <span className="sidebar__menu-icon">{item.icon}</span>
                      {!isCollapsed && <span className="sidebar__menu-text">{item.label}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="sidebar__section sidebar__section--bottom">
              {!isCollapsed && <h5 className="sidebar__section-title">Account</h5>}
              <ul className="sidebar__menu">
                {settingsItems.map((item) => (
                  <li key={item.id} className="sidebar__menu-item">
                    <button 
                      className="sidebar__menu-link" 
                      data-tooltip={item.label}
                      onClick={item.action}
                    >
                      <span className="sidebar__menu-icon">{item.icon}</span>
                      {!isCollapsed && <span className="sidebar__menu-text">{item.label}</span>}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </aside>

        {/* Admin Dashboard */}
        <main className="products-container">
          <div className="products-header">
            <h1 className="products-title">
              <span className="products-icon">👨‍💼</span>
              Admin Dashboard
            </h1>
          </div>

          {/* Stats Grid */}
          <div className="products-grid" style={{marginBottom: '30px'}}>
            <div className="product-card" style={{background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', color: 'white'}}>
              <div className="product-info">
                <div className="product-image" style={{fontSize: '3rem'}}>📦</div>
                <h3 className="product-name" style={{color: 'white'}}>Total Products</h3>
                <div style={{fontSize: '2rem', fontWeight: 'bold', marginTop: '10px'}}>{stats.totalProducts}</div>
              </div>
            </div>

            <div className="product-card" style={{background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', color: 'white'}}>
              <div className="product-info">
                <div className="product-image" style={{fontSize: '3rem'}}>🛒</div>
                <h3 className="product-name" style={{color: 'white'}}>Total Orders</h3>
                <div style={{fontSize: '2rem', fontWeight: 'bold', marginTop: '10px'}}>{stats.totalOrders}</div>
              </div>
            </div>

            <div className="product-card" style={{background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', color: 'white'}}>
              <div className="product-info">
                <div className="product-image" style={{fontSize: '3rem'}}>💰</div>
                <h3 className="product-name" style={{color: 'white'}}>Total Revenue</h3>
                <div style={{fontSize: '2rem', fontWeight: 'bold', marginTop: '10px'}}>₹{stats.totalRevenue}</div>
              </div>
            </div>

            <div className="product-card" style={{background: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)', color: 'white'}}>
              <div className="product-info">
                <div className="product-image" style={{fontSize: '3rem'}}>👥</div>
                <h3 className="product-name" style={{color: 'white'}}>Active Users</h3>
                <div style={{fontSize: '2rem', fontWeight: 'bold', marginTop: '10px'}}>{stats.activeUsers}</div>
              </div>
            </div>
          </div>

          <div style={{
            background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            borderRadius: '20px',
            padding: '40px',
            textAlign: 'center',
            color: 'white',
            marginTop: '30px'
          }}>
            <h2 style={{margin: '0 0 15px 0', fontSize: '2rem'}}>Welcome, {user.name}!</h2>
            <p style={{fontSize: '1.1rem', opacity: '0.9'}}>
              You have full administrative access to the system. Use the sidebar menu to navigate through different sections.
            </p>
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}