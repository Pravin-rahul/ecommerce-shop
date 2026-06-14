import React from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Home.css';

const Home = () => {
  const featured = products.slice(0, 4);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <span className="hero-eyebrow">New Collection 2024</span>
            <h1>Shop Smarter,<br />Live <span>Better</span></h1>
            <p>Discover curated products across electronics, fashion, sports, and home — all at unbeatable prices.</p>
            <div className="hero-actions">
              <Link to="/shop" className="btn-primary">Explore Shop</Link>
              <Link to="/shop" className="btn-outline">View Deals</Link>
            </div>
            <div className="hero-stats">
              <div><strong>500+</strong><span>Products</span></div>
              <div><strong>4.8★</strong><span>Avg Rating</span></div>
              <div><strong>Free</strong><span>Shipping</span></div>
            </div>
          </div>
          <div className="hero-image">
            <img src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&h=600&fit=crop" alt="Shopping" />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="section categories-section">
        <div className="container">
          <h2 className="section-title">Shop by Category</h2>
          <div className="categories-grid">
            {[
              { name: 'Electronics', icon: '⚡', color: '#dbeafe', img: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=300&h=200&fit=crop' },
              { name: 'Fashion', icon: '👜', color: '#fce7f3', img: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=300&h=200&fit=crop' },
              { name: 'Sports', icon: '🏋️', color: '#d1fae5', img: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=300&h=200&fit=crop' },
              { name: 'Home', icon: '🏠', color: '#fef3c7', img: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=300&h=200&fit=crop' },
            ].map(cat => (
              <Link key={cat.name} to={`/shop?category=${cat.name}`} className="category-card">
                <img src={cat.img} alt={cat.name} />
                <div className="cat-label">
                  <span>{cat.icon}</span>
                  <strong>{cat.name}</strong>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="section">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">Featured Products</h2>
            <Link to="/shop" className="see-all">See All →</Link>
          </div>
          <div className="products-grid">
            {featured.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Banner */}
      <section className="promo-banner">
        <div className="container">
          <div className="banner-inner">
            <div>
              <h2>Free Shipping on Orders Over ₹999</h2>
              <p>Use code <strong>SHOPZEN</strong> at checkout for an extra 10% off</p>
            </div>
            <Link to="/shop" className="btn-primary">Shop Now</Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
