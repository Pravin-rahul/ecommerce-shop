import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import './Shop.css';

const Shop = () => {
  const [searchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';

  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [sortBy, setSortBy] = useState('default');
  const [priceRange, setPriceRange] = useState(10000);

  const filtered = useMemo(() => {
    let result = [...products];

    if (search) {
      result = result.filter(p =>
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase())
      );
    }
    if (selectedCategory !== 'All') {
      result = result.filter(p => p.category === selectedCategory);
    }
    result = result.filter(p => p.price <= priceRange);

    switch (sortBy) {
      case 'price-asc': result.sort((a, b) => a.price - b.price); break;
      case 'price-desc': result.sort((a, b) => b.price - a.price); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      default: break;
    }

    return result;
  }, [search, selectedCategory, sortBy, priceRange]);

  return (
    <div className="shop-page">
      <div className="shop-hero">
        <div className="container">
          <h1>All Products</h1>
          <p>Discover {products.length} handpicked items</p>
        </div>
      </div>

      <div className="container shop-layout">
        {/* Sidebar */}
        <aside className="shop-sidebar">
          <div className="filter-block">
            <h3>Categories</h3>
            <div className="cat-list">
              {categories.map(cat => (
                <button
                  key={cat}
                  className={`cat-filter-btn ${selectedCategory === cat ? 'active' : ''}`}
                  onClick={() => setSelectedCategory(cat)}
                >
                  {cat}
                  <span className="cat-count">
                    {cat === 'All' ? products.length : products.filter(p => p.category === cat).length}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <div className="filter-block">
            <h3>Max Price: ₹{priceRange.toLocaleString()}</h3>
            <input
              type="range"
              min="500" max="10000" step="100"
              value={priceRange}
              onChange={e => setPriceRange(Number(e.target.value))}
              className="price-slider"
            />
            <div className="range-labels"><span>₹500</span><span>₹10,000</span></div>
          </div>
        </aside>

        {/* Main */}
        <div className="shop-main">
          <div className="shop-toolbar">
            <div className="search-wrap">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>
              <input
                type="text"
                placeholder="Search products..."
                value={search}
                onChange={e => setSearch(e.target.value)}
              />
            </div>
            <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="sort-select">
              <option value="default">Sort: Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>

          <p className="result-count">{filtered.length} product{filtered.length !== 1 ? 's' : ''} found</p>

          {filtered.length > 0 ? (
            <div className="shop-grid">
              {filtered.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="no-results">
              <span>😕</span>
              <h3>No products found</h3>
              <p>Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Shop;
