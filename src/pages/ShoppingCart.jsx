import React from 'react';
import { Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { removeFromCart, increaseQuantity, decreaseQuantity } from '../store/cartSlice';
import './ShoppingCart.css';

const ShoppingCart = () => {
  const dispatch = useDispatch();
  const { items, totalItems, totalPrice } = useSelector((state) => state.cart);

  const handleRemoveItem = (plantId) => {
    dispatch(removeFromCart(plantId));
  };

  const handleIncreaseQuantity = (plantId) => {
    dispatch(increaseQuantity(plantId));
  };

  const handleDecreaseQuantity = (plantId) => {
    dispatch(decreaseQuantity(plantId));
  };

  const handleCheckout = () => {
    alert('Coming Soon! Checkout functionality will be available soon.');
  };

  if (items.length === 0) {
    return (
      <div className="shopping-cart">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart-icon"><i className="fas fa-shopping-cart"></i></div>
            <h2>Your cart is empty</h2>
            <p>Looks like you haven't added any plants to your cart yet.</p>
            <Link to="/products" className="continue-shopping-btn">
              Start Shopping
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="shopping-cart">
      <div className="container">
        <h1 className="page-title">Shopping Cart</h1>
        
        <div className="cart-summary">
          <div className="summary-item">
            <span className="summary-label">Total Items:</span>
            <span className="summary-value">{totalItems}</span>
          </div>
          <div className="summary-item total-cost">
            <span className="summary-label">Total Cost:</span>
            <span className="summary-value">R{totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <div className="cart-items">
          {items.map((item) => (
            <div key={item.plant.id} className="cart-item">
              <div className="item-image">
                <img src={item.plant.image} alt={item.plant.name} />
              </div>
              
              <div className="item-details">
                <h3 className="item-name">{item.plant.name}</h3>
                <p className="item-category">{item.plant.category}</p>
                <p className="item-unit-price">Unit Price: R{item.plant.price.toFixed(2)}</p>
              </div>
              
              <div className="item-quantity">
                              <button
                className="quantity-btn decrease"
                onClick={() => handleDecreaseQuantity(item.plant.id)}
                disabled={item.quantity <= 1}
              >
                <i className="fas fa-minus"></i>
              </button>
              <span className="quantity">{item.quantity}</span>
              <button
                className="quantity-btn increase"
                onClick={() => handleIncreaseQuantity(item.plant.id)}
              >
                <i className="fas fa-plus"></i>
              </button>
              </div>
              
              <div className="item-total">
                <span className="total-price">
                  R{(item.plant.price * item.quantity).toFixed(2)}
                </span>
              </div>
              
              <button
                className="remove-btn"
                onClick={() => handleRemoveItem(item.plant.id)}
                title="Remove from cart"
              >
                <i className="fas fa-trash"></i>
              </button>
            </div>
          ))}
        </div>

        <div className="cart-actions">
          <Link to="/products" className="continue-shopping-btn">
            Continue Shopping
          </Link>
          <button className="checkout-btn" onClick={handleCheckout}>
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default ShoppingCart;
