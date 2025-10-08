import Footer from "../../COMPONENTS/Footer/Footer";  
import Nav from "../../COMPONENTS/Navbar/Nav";
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import "./Home.css";
import { API_URL } from '../../App';

export default function Home() {
  const navigate = useNavigate();
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [user, setUser] = useState(null);

  // Check authentication on component mount
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('user');
    
    if (!token || !userData) {
      navigate('/login');
      return;
    }

    try {
      const parsedUser = JSON.parse(userData);
      setUser(parsedUser);
      
      // Verify token is still valid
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

  const products = [
    { id: 1, name: 'Fresh Milk', category: 'Dairy', price: 65, image: '🥛', rating: 4.5, stock: 50 },
    { id: 2, name: 'Farm Eggs (12)', category: 'Dairy', price: 85, image: '🥚', rating: 4.8, stock: 40 },
    { id: 3, name: 'Greek Yogurt', category: 'Dairy', price: 75, image: '🥛', rating: 4.5, stock: 35 },
    { id: 4, name: 'Cheddar Cheese', category: 'Dairy', price: 180, image: '🧀', rating: 4.7, stock: 25 },
    { id: 5, name: 'Butter 500g', category: 'Dairy', price: 120, image: '🧈', rating: 4.6, stock: 30 },
    { id: 6, name: 'Paneer', category: 'Dairy', price: 95, image: '🧀', rating: 4.4, stock: 28 },
    { id: 7, name: 'Whole Wheat Bread', category: 'Bakery', price: 45, image: '🍞', rating: 4.2, stock: 30 },
    { id: 8, name: 'Croissants (6)', category: 'Bakery', price: 120, image: '🥐', rating: 4.6, stock: 20 },
    { id: 9, name: 'Bagels (6)', category: 'Bakery', price: 80, image: '🥯', rating: 4.3, stock: 25 },
    { id: 10, name: 'Dinner Rolls', category: 'Bakery', price: 55, image: '🥖', rating: 4.4, stock: 22 },
    { id: 11, name: 'Basmati Rice 5kg', category: 'Grains', price: 450, image: '🌾', rating: 4.6, stock: 25 },
    { id: 12, name: 'Pasta 500g', category: 'Grains', price: 55, image: '🍝', rating: 4.3, stock: 40 },
    { id: 13, name: 'Oats 1kg', category: 'Grains', price: 180, image: '🥣', rating: 4.7, stock: 35 },
    { id: 14, name: 'Quinoa 500g', category: 'Grains', price: 240, image: '🌾', rating: 4.5, stock: 18 },
    { id: 15, name: 'Wheat Flour 5kg', category: 'Grains', price: 220, image: '🌾', rating: 4.4, stock: 30 },
    { id: 16, name: 'Fresh Tomatoes', category: 'Vegetables', price: 40, image: '🍅', rating: 4.3, stock: 60 },
    { id: 17, name: 'Potatoes 2kg', category: 'Vegetables', price: 60, image: '🥔', rating: 4.2, stock: 55 },
    { id: 18, name: 'Carrots 1kg', category: 'Vegetables', price: 45, image: '🥕', rating: 4.5, stock: 45 },
    { id: 19, name: 'Broccoli', category: 'Vegetables', price: 80, image: '🥦', rating: 4.6, stock: 30 },
    { id: 20, name: 'Bell Peppers', category: 'Vegetables', price: 70, image: '🫑', rating: 4.4, stock: 35 },
    { id: 21, name: 'Spinach Bundle', category: 'Vegetables', price: 35, image: '🥬', rating: 4.3, stock: 40 },
    { id: 22, name: 'Onions 2kg', category: 'Vegetables', price: 55, image: '🧅', rating: 4.2, stock: 50 },
    { id: 23, name: 'Bananas (6pcs)', category: 'Fruits', price: 50, image: '🍌', rating: 4.4, stock: 45 },
    { id: 24, name: 'Fresh Apples', category: 'Fruits', price: 120, image: '🍎', rating: 4.6, stock: 50 },
    { id: 25, name: 'Oranges (6)', category: 'Fruits', price: 85, image: '🍊', rating: 4.5, stock: 40 },
    { id: 26, name: 'Strawberries', category: 'Fruits', price: 150, image: '🍓', rating: 4.7, stock: 25 },
    { id: 27, name: 'Watermelon', category: 'Fruits', price: 60, image: '🍉', rating: 4.3, stock: 20 },
    { id: 28, name: 'Grapes 500g', category: 'Fruits', price: 95, image: '🍇', rating: 4.6, stock: 30 },
    { id: 29, name: 'Mangoes (4)', category: 'Fruits', price: 180, image: '🥭', rating: 4.8, stock: 22 },
    { id: 30, name: 'Orange Juice 1L', category: 'Beverages', price: 95, image: '🍊', rating: 4.5, stock: 30 },
    { id: 31, name: 'Coffee Beans', category: 'Beverages', price: 320, image: '☕', rating: 4.8, stock: 20 },
    { id: 32, name: 'Green Tea', category: 'Beverages', price: 180, image: '🍵', rating: 4.6, stock: 25 },
    { id: 33, name: 'Soft Drinks (6)', category: 'Beverages', price: 180, image: '🥤', rating: 4.2, stock: 40 },
    { id: 34, name: 'Energy Drink', category: 'Beverages', price: 80, image: '🥤', rating: 4.1, stock: 35 },
    { id: 35, name: 'Chicken Breast', category: 'Meat', price: 280, image: '🍗', rating: 4.4, stock: 15 },
    { id: 36, name: 'Fresh Fish', category: 'Meat', price: 350, image: '🐟', rating: 4.5, stock: 12 },
    { id: 37, name: 'Mutton 1kg', category: 'Meat', price: 650, image: '🥩', rating: 4.6, stock: 10 },
    { id: 38, name: 'Prawns 500g', category: 'Meat', price: 420, image: '🦐', rating: 4.7, stock: 15 },
    { id: 39, name: 'Olive Oil 1L', category: 'Oils', price: 380, image: '🫒', rating: 4.7, stock: 20 },
    { id: 40, name: 'Sunflower Oil 1L', category: 'Oils', price: 180, image: '🌻', rating: 4.4, stock: 30 },
    { id: 41, name: 'Coconut Oil 500ml', category: 'Oils', price: 220, image: '🥥', rating: 4.6, stock: 25 },
    { id: 42, name: 'Honey 500g', category: 'Pantry', price: 285, image: '🍯', rating: 4.9, stock: 18 },
    { id: 43, name: 'Peanut Butter', category: 'Pantry', price: 195, image: '🥜', rating: 4.5, stock: 22 },
    { id: 44, name: 'Jam Mixed Berry', category: 'Pantry', price: 120, image: '🍓', rating: 4.4, stock: 25 },
    { id: 45, name: 'Chocolate Spread', category: 'Pantry', price: 160, image: '🍫', rating: 4.6, stock: 28 },
  ];

  const categoryConfig = [
    { id: 'All', icon: '🏪', label: 'All Products' },
    { id: 'Dairy', icon: '🥛', label: 'Dairy Products' },
    { id: 'Bakery', icon: '🥖', label: 'Bakery' },
    { id: 'Grains', icon: '🌾', label: 'Grains & Cereals' },
    { id: 'Vegetables', icon: '🥕', label: 'Vegetables' },
    { id: 'Fruits', icon: '🍎', label: 'Fruits' },
    { id: 'Beverages', icon: '☕', label: 'Beverages' },
    { id: 'Meat', icon: '🍖', label: 'Meat & Seafood' },
    { id: 'Oils', icon: '🫒', label: 'Oils & Condiments' },
    { id: 'Pantry', icon: '🍯', label: 'Pantry Items' },
  ];

  const filteredProducts = selectedCategory === 'All'
    ? products
    : products.filter(p => p.category === selectedCategory);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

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
        {/* Sidebar */}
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
                alt="User Avatar"
                className="sidebar__avatar-img"
              />
              <div className="sidebar__status-indicator"></div>
            </div>
            {!isCollapsed && (
              <div className="sidebar__user-info">
                <h4 className="sidebar__user-name">{user.name}</h4>
                <p className="sidebar__user-role">{user.role === 'admin' ? 'Administrator' : 'Customer'}</p>
              </div>
            )}
          </div>

          <nav className="sidebar__nav">
            <div className="sidebar__section">
              {!isCollapsed && <h5 className="sidebar__section-title">Categories</h5>}
              <ul className="sidebar__menu">
                {categoryConfig.map(category => (
                  <li key={category.id} className="sidebar__menu-item">
                    <button
                      className={`sidebar__menu-link ${
                        selectedCategory === category.id ? 'sidebar__menu-link--active' : ''
                      }`}
                      onClick={() => setSelectedCategory(category.id)}
                      data-tooltip={category.label}
                    >
                      <span className="sidebar__menu-icon">{category.icon}</span>
                      {!isCollapsed && <span className="sidebar__menu-text">{category.label}</span>}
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

        {/* Products Section */}
        <main className="products-container">
          <div className="products-header">
            <div className="cart-summary">
              <span className="cart-icon">🛍️</span>
              <span className="cart-count">{cart.length}</span>
            </div>
          </div>

          {/* Products Grid */}
          <div className="products-grid">
            {filteredProducts.map(product => (
              <div key={product.id} className="product-card">
                <div className="product-badge">
                  {product.stock < 20 ? '🔥 Limited' : '✨ Fresh'}
                </div>
                <div className="product-image">{product.image}</div>
                <div className="product-info">
                  <h3 className="product-name">{product.name}</h3>
                  <div className="product-category">{product.category}</div>
                  <div className="product-rating">
                    {'⭐'.repeat(Math.floor(product.rating))}
                    <span className="rating-value">{product.rating}</span>
                  </div>
                  <div className="product-footer">
                    <div className="product-price">
                      <span className="currency">₹</span>
                      <span className="price">{product.price}</span>
                    </div>
                    <button
                      className="add-to-cart-btn"
                      onClick={() => addToCart(product)}
                    >
                      Add to Cart
                    </button>
                  </div>
                  <div className="product-stock">{product.stock} items available</div>
                </div>
              </div>
            ))}
          </div>

          {/* Cart Notification */}
          {cart.length > 0 && (
            <div className="cart-notification">
              {cart.length} item(s) in cart
            </div>
          )}
        </main>
      </div>
      <Footer />
    </>
  );
}