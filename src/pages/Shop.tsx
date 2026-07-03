import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Star, Eye, X } from 'lucide-react';

const Shop: React.FC = () => {
  const { 
    products, 
    setActivePage, 
    setSelectedProductId,
    categoryFilter,
    setCategoryFilter,
    selectedColors,
    toggleColorFilter,
    selectedSizes,
    toggleSizeFilter,
    priceRange,
    setPriceRange,
    resetFilters
  } = useApp();

  const [sortOption, setSortOption] = useState<string>('popular');
  const [currentPage, setCurrentPage] = useState<number>(1);

  // Card image local tracking per product
  const [cardSelectedColors, setCardSelectedColors] = useState<{ [productId: string]: string }>({
    'kybr-tee-01': 'White',
    'kybr-hoodie-01': 'Black',
    'kybr-pant-01': 'Black'
  });

  const handleColorChange = (productId: string, colorName: string) => {
    setCardSelectedColors(prev => ({
      ...prev,
      [productId]: colorName
    }));
  };

  const handleProductClick = (productId: string) => {
    setSelectedProductId(productId);
    setActivePage('product');
  };

  // Filter items
  const filteredProducts = products.filter(product => {
    // 1. Category check
    if (categoryFilter !== 'All' && product.category !== categoryFilter) {
      return false;
    }

    // 2. Price range check
    if (product.price < priceRange[0] || product.price > priceRange[1]) {
      return false;
    }

    // 3. Color check (if any are selected, product must have at least one matching color)
    if (selectedColors.length > 0) {
      const hasColor = product.colors.some(c => selectedColors.includes(c.name));
      if (!hasColor) return false;
    }

    // 4. Size check
    if (selectedSizes.length > 0) {
      const hasSize = product.sizes.some(s => selectedSizes.includes(s));
      if (!hasSize) return false;
    }

    return true;
  });

  // Sort items
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortOption === 'price-low') return a.price - b.price;
    if (sortOption === 'price-high') return b.price - a.price;
    if (sortOption === 'rating') return b.rating - a.rating;
    return 0; // Default: popular
  });

  // Unique categories for counts
  const categoriesList = ['All', 'T-Shirts', 'Hoodies', 'Pants'];

  const getCategoryCount = (catName: string) => {
    if (catName === 'All') return products.length;
    return products.filter(p => p.category === catName).length;
  };

  return (
    <div className="container">
      {/* breadcrumbs */}
      <div className="breadcrumbs">
        <button onClick={() => setActivePage('home')}>Home</button>
        <span>&gt;</span>
        <span style={{ color: 'var(--color-black)', fontWeight: 600 }}>All Products</span>
      </div>

      {/* Promo banner */}
      <div className="shop-banner">
        <div className="shop-banner-info">
          <h1>20% Off Only Today <br />& Get Special Gift!</h1>
          <p>Treat yourself to premium heavy fabrics. Automatic discount at checkout.</p>
        </div>
        <div className="shop-banner-badge">
          LAUNCH20
        </div>
      </div>

      <div className="shop-layout">
        {/* Left column: Sidebar Filters */}
        <aside className="filters-sidebar">
          {/* Category Filter */}
          <div className="filter-group">
            <h3 className="filter-title">Category</h3>
            <ul className="filter-list">
              {categoriesList.map(cat => (
                <li key={cat}>
                  <label className="filter-checkbox-label">
                    <span style={{ display: 'flex', alignItems: 'center' }}>
                      <input 
                        type="radio" 
                        name="category"
                        checked={categoryFilter === cat}
                        onChange={() => setCategoryFilter(cat)}
                      />
                      {cat}
                    </span>
                    <span className="filter-checkbox-count">{getCategoryCount(cat)}</span>
                  </label>
                </li>
              ))}
            </ul>
          </div>

          {/* Price Range Filter */}
          <div className="filter-group">
            <h3 className="filter-title">Price Range</h3>
            <input 
              type="range" 
              min="0" 
              max="150" 
              value={priceRange[1]}
              onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
              className="range-slider"
            />
            <div className="price-range-inputs">
              <span className="price-input-box">${priceRange[0]}</span>
              <span>to</span>
              <span className="price-input-box">${priceRange[1]}</span>
            </div>
          </div>

          {/* Colors Filter */}
          <div className="filter-group">
            <h3 className="filter-title">Filter by Color</h3>
            <div className="color-swatch-list">
              {[
                { name: 'White', hex: '#FFFFFF' },
                { name: 'Black', hex: '#111111' },
                { name: 'Beige', hex: '#D7C3B3' },
                { name: 'Dark Green', hex: '#263F35' },
                { name: 'Sky Blue', hex: '#A4D5EF' }
              ].map(color => (
                <button
                  key={color.name}
                  className={`color-swatch ${selectedColors.includes(color.name) ? 'active' : ''}`}
                  style={{ backgroundColor: color.hex }}
                  onClick={() => toggleColorFilter(color.name)}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Sizes Filter */}
          <div className="filter-group">
            <h3 className="filter-title">Filter by Size</h3>
            <div className="size-pill-list">
              {['S', 'M', 'L'].map(size => (
                <button
                  key={size}
                  className={`size-pill ${selectedSizes.includes(size) ? 'active' : ''}`}
                  onClick={() => toggleSizeFilter(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Reset Filters button */}
          {(categoryFilter !== 'All' || selectedColors.length > 0 || selectedSizes.length > 0 || priceRange[1] < 150) && (
            <button className="btn btn-secondary" style={{ padding: '12px 20px', fontSize: '12px' }} onClick={resetFilters}>
              Clear All Filters
            </button>
          )}
        </aside>

        {/* Right column: Results & Grid */}
        <main>
          {/* Header toolbar */}
          <div className="shop-results-header">
            <div className="results-count">
              Showing {sortedProducts.length} results
            </div>
            
            <select 
              className="sort-select"
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
            >
              <option value="popular">Sort: Popularity</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Rating: Highest Reviews</option>
            </select>
          </div>

          {/* Active Tags */}
          {(selectedColors.length > 0 || selectedSizes.length > 0) && (
            <div className="active-filter-tags">
              {selectedColors.map(c => (
                <span key={c} className="filter-tag" onClick={() => toggleColorFilter(c)}>
                  Color: {c} <X size={10} />
                </span>
              ))}
              {selectedSizes.map(s => (
                <span key={s} className="filter-tag" onClick={() => toggleSizeFilter(s)}>
                  Size: {s} <X size={10} />
                </span>
              ))}
            </div>
          )}

          {/* Grid */}
          {sortedProducts.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--color-text-muted)' }}>
              <h3>No clothing matches your current filter settings.</h3>
              <p style={{ marginTop: '10px' }}>Try relaxing your price filters or checking other colors.</p>
            </div>
          ) : (
            <div className="products-grid" style={{ marginBottom: '40px' }}>
              {sortedProducts.map(product => {
                const activeColor = cardSelectedColors[product.id] || Object.keys(product.images)[0];
                const activeImage = product.images[activeColor]?.[0] || product.images[Object.keys(product.images)[0]][0];

                return (
                  <div key={product.id} className="product-card">
                    <div className="card-image-wrapper">
                      <img 
                        src={activeImage} 
                        alt={product.name} 
                        className="card-image"
                        onClick={() => handleProductClick(product.id)}
                        style={{ cursor: 'pointer' }}
                      />
                      {product.originalPrice && (
                        <span className="badge card-badge">Offer</span>
                      )}
                      <button 
                        className="quick-add-btn"
                        onClick={() => handleProductClick(product.id)}
                      >
                        <Eye size={12} style={{ marginRight: '6px', verticalAlign: 'middle' }} />
                        View Details
                      </button>
                    </div>
                    
                    <div className="card-info">
                      <h3 className="card-title" onClick={() => handleProductClick(product.id)} style={{ cursor: 'pointer' }}>
                        {product.name}
                      </h3>
                      
                      <div className="card-rating">
                        <Star size={12} className="star-filled" fill="currentColor" />
                        <span>{product.rating} ({product.reviewsCount})</span>
                      </div>

                      <div className="card-price-row">
                        <span className="card-price">${product.price} USD</span>
                        {product.originalPrice && (
                          <span className="card-price-old">${product.originalPrice} USD</span>
                        )}
                      </div>

                      <div className="card-colors">
                        {product.colors.map(color => (
                          <button
                            key={color.name}
                            className={`color-dot ${activeColor === color.name ? 'active' : ''}`}
                            style={{ backgroundColor: color.hex }}
                            onClick={() => handleColorChange(product.id, color.name)}
                            title={color.name}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {sortedProducts.length > 0 && (
            <div className="pagination">
              <button 
                className="pag-btn" 
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(1)}
              >
                &lt;
              </button>
              <button className="pag-btn active">1</button>
              <button className="pag-btn">2</button>
              <button className="pag-btn">3</button>
              <span style={{ margin: '0 8px', color: 'var(--color-text-muted)' }}>...</span>
              <button className="pag-btn">12</button>
              <button 
                className="pag-btn" 
                onClick={() => setCurrentPage(1)}
              >
                &gt;
              </button>
            </div>
          )}
        </main>
      </div>

      {/* Bottom Category Row */}
      <section style={{ marginBottom: '80px', borderTop: '1px solid var(--color-border)', paddingTop: '60px' }}>
        <div className="section-header">
          <h2 className="section-title">Other Category Options</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '30px' }}>
          <div style={{ display: 'flex', border: '1px solid var(--color-border)', borderRadius: '12px', overflow: 'hidden', height: '220px' }}>
            <div style={{ flex: 1, padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-accent-dark)', textTransform: 'uppercase', marginBottom: '8px' }}>Coming Soon</span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', textTransform: 'uppercase', marginBottom: '16px' }}>Women Wear</h3>
              <button className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '10px', width: 'auto' }}>Explore Options</button>
            </div>
            <img src="/assets/tee-white-1.jpg" alt="Woman Fashion" style={{ width: '40%', objectFit: 'cover' }} />
          </div>

          <div style={{ display: 'flex', border: '1px solid var(--color-border)', borderRadius: '12px', overflow: 'hidden', height: '220px' }}>
            <div style={{ flex: 1, padding: '30px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <span style={{ fontSize: '11px', fontWeight: 700, color: 'var(--color-accent-dark)', textTransform: 'uppercase', marginBottom: '8px' }}>Accessories</span>
              <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '20px', textTransform: 'uppercase', marginBottom: '16px' }}>Premium Footwear</h3>
              <button className="btn btn-secondary" style={{ padding: '8px 16px', fontSize: '10px', width: 'auto' }}>Explore Options</button>
            </div>
            <img src="/assets/tee-black-1.jpg" alt="Shoes Fashion" style={{ width: '40%', objectFit: 'cover' }} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Shop;
