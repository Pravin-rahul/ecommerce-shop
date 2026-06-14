import React from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => (
  <footer className="footer">
    <div className="container footer-inner">
      <div className="footer-brand">
        <div className="footer-logo">Shop<span>Zen</span></div>
        <p>Quality products, mindful shopping. Built with React for your interview prep 🚀</p>
      </div>
      <div className="footer-links">
        <h4>Quick Links</h4>
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/cart">Cart</Link>
      </div>
      <div className="footer-links">
        <h4>React Concepts Used</h4>
        <span>useState, useEffect</span>
        <span>useContext, useReducer</span>
        <span>React Router v6</span>
        <span>Custom Hooks</span>
      </div>
    </div>
    <div className="footer-bottom">
      <p>© 2024 ShopZen — Built for React Interview Practice</p>
    </div>
  </footer>
);

export default Footer;
