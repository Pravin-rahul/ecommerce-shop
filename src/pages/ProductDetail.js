import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import ProductCard from '../components/ProductCard';
import './ProductDetail.css';

const ProductDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const product = products.find(p => p.id === Number(id));
  const { addToCart } = useCart();
  const { toggleWishlist, isWishlisted } = useWishlist();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="not-found container">
        <h2>Product not found</h2>
        <Link to="/shop" className="btn-back">← Back to Shop</Link>
      </div>
    );
  }

  const related = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 4);
  const discount = Math.round((1 - product.price / product.originalPrice) * 100);

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="product-detail-page">
      <div className="container">
        {/* Breadcrumb */}
        <nav className="breadcrumb">
          <Link to="/">Home</Link>
          <span>›</span>
          <Link to="/shop">Shop</Link>
          <span>›</span>
          <span>{product.name}</span>
        </nav>

        <div className="detail-grid">
          {/* Image */}
          <div className="detail-image-wrap">
            <img src={product.image} alt={product.name} />
            {product.badge && <span className="detail-badge">{product.badge}</span>}
          </div>

          {/* Info */}
          <div className="detail-info">
            <span className="detail-category">{product.category}</span>
            <h1>{product.name}</h1>

            <div className="detail-rating">
              <div className="stars">
                {[1,2,3,4,5].map(s => (
                  <span key={s} className={s <= Math.round(product.rating) ? 'star filled' : 'star'}>★</span>
                ))}
              </div>
              <span>{product.rating} ({product.reviews} reviews)</span>
            </div>

            <div className="detail-price">
              <span className="big-price">₹{product.price.toLocaleString()}</span>
              <span className="orig-price">₹{product.originalPrice.toLocaleString()}</span>
              <span className="save-badge">Save {discount}%</span>
            </div>

            <p className="detail-description">{product.description}</p>

            <div className={`stock-status ${product.inStock ? 'in-stock' : 'out-of-stock'}`}>
              {product.inStock ? '✓ In Stock' : '✗ Out of Stock'}
            </div>

            {product.inStock && (
              <div className="quantity-row">
                <label>Quantity:</label>
                <div className="qty-control">
                  <button onClick={() => setQuantity(q => Math.max(1, q - 1))}>−</button>
                  <span>{quantity}</span>
                  <button onClick={() => setQuantity(q => q + 1)}>+</button>
                </div>
              </div>
            )}

            <div className="detail-actions">
              <button
                className={`btn-add-cart ${added ? 'added' : ''}`}
                onClick={handleAddToCart}
                disabled={!product.inStock}
              >
                {added ? '✓ Added to Cart!' : 'Add to Cart'}
              </button>
              <button
                className={`btn-wishlist ${isWishlisted(product.id) ? 'active' : ''}`}
                onClick={() => toggleWishlist(product)}
              >
                {isWishlisted(product.id) ? '♥' : '♡'}
              </button>
            </div>

            <Link to="/cart" className="btn-buy-now">Buy Now</Link>

            <div className="detail-features">
              <div><span>🚚</span><p>Free delivery over ₹999</p></div>
              <div><span>↩️</span><p>Easy 30-day returns</p></div>
              <div><span>🔒</span><p>Secure payment</p></div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="related-section">
            <h2>Related Products</h2>
            <div className="related-grid">
              {related.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
