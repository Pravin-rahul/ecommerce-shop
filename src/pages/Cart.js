import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './Cart.css';

const Cart = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems, clearCart } = useCart();

  if (cart.length === 0) {
    return (
      <div className="empty-cart container">
        <div className="empty-icon">🛒</div>
        <h2>Your cart is empty</h2>
        <p>Add some amazing products to get started!</p>
        <Link to="/shop" className="btn-shop">Continue Shopping</Link>
      </div>
    );
  }

  const shipping = totalPrice >= 999 ? 0 : 99;
  const tax = Math.round(totalPrice * 0.18);
  const grandTotal = totalPrice + shipping + tax;

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1>Shopping Cart <span>({totalItems} items)</span></h1>
          <button onClick={clearCart} className="clear-cart-btn">Clear All</button>
        </div>

        <div className="cart-layout">
          {/* Items */}
          <div className="cart-items">
            {cart.map(item => (
              <div key={item.id} className="cart-item">
                <Link to={`/product/${item.id}`}>
                  <img src={item.image} alt={item.name} />
                </Link>
                <div className="item-info">
                  <span className="item-cat">{item.category}</span>
                  <Link to={`/product/${item.id}`}><h3>{item.name}</h3></Link>
                  <p className="item-price">₹{item.price.toLocaleString()}</p>
                </div>
                <div className="item-controls">
                  <div className="qty-control">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>−</button>
                    <span>{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
                  </div>
                  <p className="item-total">₹{(item.price * item.quantity).toLocaleString()}</p>
                  <button className="remove-btn" onClick={() => removeFromCart(item.id)}>✕</button>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div className="order-summary">
            <h2>Order Summary</h2>
            <div className="summary-rows">
              <div><span>Subtotal</span><span>₹{totalPrice.toLocaleString()}</span></div>
              <div><span>Shipping</span><span>{shipping === 0 ? <span className="free">FREE</span> : `₹${shipping}`}</span></div>
              <div><span>Tax (18%)</span><span>₹{tax.toLocaleString()}</span></div>
              <div className="summary-total"><span>Total</span><span>₹{grandTotal.toLocaleString()}</span></div>
            </div>
            {shipping > 0 && (
              <p className="shipping-note">Add ₹{(999 - totalPrice).toLocaleString()} more for free shipping</p>
            )}
            <Link to="/checkout" className="btn-checkout">Proceed to Checkout →</Link>
            <Link to="/shop" className="btn-continue">← Continue Shopping</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
