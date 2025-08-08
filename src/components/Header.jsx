import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import './Header.css';

const Header = () => {
  const location = useLocation();
  const totalItems = useSelector((state) => state.cart.totalItems);

  // Don't show header on landing page
  if (location.pathname === '/') {
    return null;
  }

  return (
    <header className="header">
      <div className="header-container">
        <Link to="/" className="logo">
          <h2><i className="fas fa-leaf"></i> Paradise Nursery</h2>
        </Link>
        
        <nav className="nav">
          <Link 
            to="/products" 
            className={`nav-link ${location.pathname === '/products' ? 'active' : ''}`}
          >
            Products
          </Link>
          
          <Link 
            to="/cart" 
            className={`nav-link cart-link ${location.pathname === '/cart' ? 'active' : ''}`}
          >
            <div className="cart-icon">
              <i className="fas fa-shopping-cart"></i>
              {totalItems > 0 && (
                <span className="cart-count">{totalItems}</span>
              )}
            </div>
            Cart
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
