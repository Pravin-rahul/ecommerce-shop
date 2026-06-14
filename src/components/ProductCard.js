import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import './ProductCard.css';

const StarRating = ({ rating }) => {
  return (
    <div className="stars">
      {[1, 2, 3, 4, 5].map(star => (
        <span key={star} className={star <= Math.round(rating) ? 'star filled' : 'star'}>★</span>
      ))}
    </div>
  );
};

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  const handleAddToCart = (e) => {
    e.preventDefault();
    if (product.inStock) addToCart(product);
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleWishlist(product);
  };

  return (
    <Link to={`/product/${product.id}`} className="product-card">
      <div className="card-image-wrap">
        <img src={product.image} alt={product.name} loading="lazy" />
        {product.badge && <span className="badge">{product.badge}</span>}
        <button
          className={`wishlist-btn ${isWishlisted(product.id) ? 'wishlisted' : ''}`}
          onClick={handleWishlist}
          aria-label="Toggle wishlist"
        >
          ♥
        </button>
        {!product.inStock && <div className="out-of-stock-overlay">Out of Stock</div>}
      </div>
      <div className="card-body">
        <p className="card-category">{product.category}</p>
        <h3 className="card-name">{product.name}</h3>
        <div className="card-rating">
          <StarRating rating={product.rating} />
          <span className="review-count">({product.reviews})</span>
        </div>
        <div className="card-footer">
          <div className="price-group">
            <span className="price">₹{product.price.toLocaleString()}</span>
            <span className="original-price">₹{product.originalPrice.toLocaleString()}</span>
            <span className="discount">-{discount}%</span>
          </div>
          <button
            className={`add-btn ${!product.inStock ? 'disabled' : ''}`}
            onClick={handleAddToCart}
            disabled={!product.inStock}
          >
            {product.inStock ? '+ Add' : 'N/A'}
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
