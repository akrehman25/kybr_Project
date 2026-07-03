import React, { useState, useEffect, useRef } from 'react';
import { useApp } from '../context/AppContext';
import { Star, ArrowRight, Play, Eye, ShieldCheck } from 'lucide-react';

const Home: React.FC = () => {
  const { products, setActivePage, setSelectedProductId, addToCart } = useApp();
  const [activeTab, setActiveTab] = useState<'all' | 'new' | 'bestseller'>('all');

  // Hero Section interactive states
  const [heroColor, setHeroColor] = useState<string>('Beige');
  const [heroSize, setHeroSize] = useState<string>('M');

  // Track selected colors for individual cards dynamically on the home page
  const [cardSelectedColors, setCardSelectedColors] = useState<{ [productId: string]: string }>({
    'kybr-tee-01': 'White',
    'kybr-hoodie-01': 'Black',
    'kybr-pant-01': 'Black'
  });

  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax scroll tracking
  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        heroRef.current.style.setProperty('--scroll-y', `${window.scrollY}px`);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse move parallax and 3D rotation tracking
  const handleHeroMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const container = heroRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Normalize to -1 to 1 range
    const normX = x / (rect.width / 2);
    const normY = y / (rect.height / 2);
    
    container.style.setProperty('--mouse-x', normX.toString());
    container.style.setProperty('--mouse-y', normY.toString());
  };

  const handleHeroMouseLeave = () => {
    const container = heroRef.current;
    if (!container) return;
    container.style.setProperty('--mouse-x', '0');
    container.style.setProperty('--mouse-y', '0');
  };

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

  const teeProduct = products.find(p => p.id === 'kybr-tee-01');

  const handleHeroAddToCart = () => {
    if (teeProduct) {
      addToCart(teeProduct, heroColor, heroSize, 1);
    }
  };

  const filteredProducts = products.filter(p => {
    if (activeTab === 'new') return p.id === 'kybr-tee-01';
    if (activeTab === 'bestseller') return p.id === 'kybr-tee-01' || p.id === 'kybr-hoodie-01';
    return true; // 'all'
  });

  const tshirtImages: { [color: string]: string } = {
    'White': '/assets/tee-white-2.jpg',
    'Black': '/assets/tee-black-trans.png',
    'Beige': '/assets/tee-beige-trans.png',
    'Dark Green': '/assets/tee-olive-trans.png',
    'Sky Blue': '/assets/tee-navy-trans.png'
  };


  const colorList = teeProduct ? teeProduct.colors : [
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Black', hex: '#111111' },
    { name: 'Beige', hex: '#D7C3B3' },
    { name: 'Dark Green', hex: '#263F35' },
    { name: 'Sky Blue', hex: '#A4D5EF' }
  ];

  return (
    <div className="container">
      {/* 1. Immersive 3D Hero Section */}
      <section 
        className="hero-3d-section" 
        ref={heroRef}
        onMouseMove={handleHeroMouseMove}
        onMouseLeave={handleHeroMouseLeave}
      >
        <div className="hero-3d-bg-overlay"></div>
        <div className="hero-3d-watermark">KYBR</div>
        
        <div className="hero-3d-grid">
          {/* Left Column: Product Branding & Variant Purchase Options */}
          <div className="hero-3d-info">
            <div className="hero-3d-text-group">
              <span className="hero-3d-tag">DUBAI LAUNCH EDITION</span>
              <h1 className="hero-3d-title">
                THE SIGNATURE<br />
                HEAVYWEIGHT TEE<span>.</span>
              </h1>
              <p className="hero-3d-desc">
                The flagship item of KYBR. Conceived, refined, and woven in Dubai. 280 GSM premium custom-weave cotton providing an architectural, structured drape that handles the climate with absolute breathability.
              </p>
            </div>

            <div className="hero-3d-specs">
              <span className="spec-item"><ShieldCheck size={14} /> 280 GSM Heavy Weave</span>
              <span className="spec-item"><ShieldCheck size={14} /> 1.25" Ribbed Mock Collar</span>
              <span className="spec-item"><ShieldCheck size={14} /> 100% Organic Cotton</span>
            </div>

            {/* Interactive Color Selection */}
            <div className="hero-3d-variants">
              <div className="variant-label">Expression: <span>{heroColor}</span></div>
              <div className="color-swatches">
                {colorList.map(color => (
                  <button
                    key={color.name}
                    className={`color-swatch-btn ${heroColor === color.name ? 'active' : ''}`}
                    style={{ backgroundColor: color.hex }}
                    onClick={() => setHeroColor(color.name)}
                    title={color.name}
                  />
                ))}
              </div>

              {/* Size Selectors */}
              <div className="variant-label" style={{ marginTop: '20px' }}>Size:</div>
              <div className="size-swatches">
                {['S', 'M', 'L'].map(size => (
                  <button
                    key={size}
                    className={`size-swatch-btn ${heroSize === size ? 'active' : ''}`}
                    onClick={() => setHeroSize(size)}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Purchase CTA Actions */}
            <div className="hero-3d-actions">
              <button className="btn btn-primary btn-hero-purchase" onClick={handleHeroAddToCart}>
                Pre-order Now — $85 USD
              </button>
              <button 
                className="btn btn-secondary btn-hero-details" 
                onClick={() => handleProductClick('kybr-tee-01')}
              >
                Craftsmanship Details <ArrowRight size={14} style={{ marginLeft: '8px' }} />
              </button>
            </div>
          </div>

          {/* Right Column: Floating 3D T-shirt Visual Viewport */}
          <div className="hero-3d-visual">
            <div className="hero-3d-canvas-bg"></div>
            <div className="hero-3d-float-wrapper">
              <div className="hero-3d-shadow"></div>
              <div className="hero-3d-tshirt-container">
                {Object.entries(tshirtImages).map(([colorName, imgPath]) => (
                  <img 
                    key={colorName}
                    src={imgPath} 
                    alt={`KYBR Premium Heavyweight T-Shirt in ${colorName}`}
                    className={`hero-3d-tshirt-img ${heroColor === colorName ? 'active' : ''}`}
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: '100%',
                      objectFit: 'contain',
                      transition: 'opacity 0.6s cubic-bezier(0.25, 1, 0.5, 1)',
                      opacity: heroColor === colorName ? 1 : 0,
                      pointerEvents: 'none'
                    }}
                  />
                ))}
                <div className="hero-3d-lighting-overlay"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Intro Text Section */}
      <section className="intro-text-section">
        <h2 className="intro-title">
          Timeless Essentials, Elevated Structure.
        </h2>
        <p className="intro-desc">
          KYBR is built on the philosophy of minimalist luxury. We focus on premium, heavy fabrics (280–450 GSM), boxy silhouettes, and warm sand-inspired colorways that are clean, durable, and highly breathable.
        </p>
      </section>

      {/* 3. Featured Products Grid */}
      <section style={{ marginBottom: '80px' }}>
        <div className="section-header">
          <h2 className="section-title">Featured Products</h2>
          <div className="tabs">
            <button 
              className={`tab ${activeTab === 'all' ? 'active' : ''}`}
              onClick={() => setActiveTab('all')}
            >
              All Products
            </button>
            <button 
              className={`tab ${activeTab === 'new' ? 'active' : ''}`}
              onClick={() => setActiveTab('new')}
            >
              New Arrivals
            </button>
            <button 
              className={`tab ${activeTab === 'bestseller' ? 'active' : ''}`}
              onClick={() => setActiveTab('bestseller')}
            >
              Bestsellers
            </button>
          </div>
        </div>

        <div className="products-grid">
          {filteredProducts.map(product => {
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
                    <span className="badge card-badge">Signature</span>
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
                    <span>{product.rating} ({product.reviewsCount} reviews)</span>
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
      </section>

      {/* 4. Campaign Editorial Section */}
      <section className="campaign-banner">
        <div className="campaign-content">
          <span className="campaign-subtitle">Dubai Edition Lookbook</span>
          <h2 className="campaign-title">Elevate Your Style With Our New Collection</h2>
          <p className="campaign-desc">
            Experience garments designed with premium weights, double-lined collars, and soft-washed organic cotton. A collection made for warm climates and refined nights.
          </p>
          <button 
            className="btn btn-secondary"
            style={{ width: 'auto' }}
            onClick={() => setActivePage('shop')}
          >
            See Our Collection
          </button>
        </div>
        <div className="campaign-image-box">
          <img 
            src="/assets/brand-hero.jpg" 
            alt="KYBR Lookbook Collage" 
            className="campaign-img"
          />
          <div className="play-badge" onClick={() => setActivePage('shop')} title="Watch Campaign Video">
            <Play size={24} fill="currentColor" style={{ marginLeft: '4px' }} />
          </div>
        </div>
      </section>

      {/* 5. Top Categories */}
      <section style={{ marginBottom: '80px' }}>
        <div className="section-header">
          <h2 className="section-title">Top Categories</h2>
        </div>
        <div className="categories-slider">
          <div className="category-card" onClick={() => setActivePage('shop')} style={{ cursor: 'pointer' }}>
            <img src="/assets/tee-white-1.jpg" alt="T-Shirts" className="category-card-img" />
            <div className="category-card-overlay">
              <h4>T-Shirts</h4>
              <div className="category-card-arrow"><ArrowRight size={14} /></div>
            </div>
          </div>
          <div className="category-card" onClick={() => setActivePage('shop')} style={{ cursor: 'pointer' }}>
            <img src="/assets/hoodie-black-1.jpg" alt="Hoodies" className="category-card-img" />
            <div className="category-card-overlay">
              <h4>Hoodies</h4>
              <div className="category-card-arrow"><ArrowRight size={14} /></div>
            </div>
          </div>
          <div className="category-card" onClick={() => setActivePage('shop')} style={{ cursor: 'pointer' }}>
            <img src="/assets/pants-beige-1.jpg" alt="Pants" className="category-card-img" />
            <div className="category-card-overlay">
              <h4>Pants</h4>
              <div className="category-card-arrow"><ArrowRight size={14} /></div>
            </div>
          </div>
          <div className="category-card" onClick={() => setActivePage('shop')} style={{ cursor: 'pointer' }}>
            <img src="/assets/tee-olive-1.jpg" alt="Activewear" className="category-card-img" />
            <div className="category-card-overlay">
              <h4>Accessories</h4>
              <div className="category-card-arrow"><ArrowRight size={14} /></div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Lookbook Hotspot Section */}
      <section className="lookbook-section">
        <div className="section-header">
          <h2 className="section-title">Item In This Look</h2>
        </div>
        <div className="lookbook-container">
          {/* Left: Model visual with pulse hotspot markers */}
          <div className="lookbook-display">
            <img 
              src="/assets/brand-lookbook.jpg" 
              alt="KYBR Lookbook Street Model" 
              className="lookbook-img"
            />
            {/* Hotspot 1: Heavyweight Tee */}
            <div 
              className="hotspot" 
              style={{ top: '48%', left: '46%' }}
              onClick={() => handleProductClick('kybr-tee-01')}
            >
              <div className="hotspot-ring"></div>
              <div className="hotspot-card">
                <img src="/assets/tee-beige-1.jpg" alt="Beige Tee" className="hotspot-card-img" />
                <h5>KYBR Heavy Tee (Beige)</h5>
                <span>$85.00 USD</span>
              </div>
            </div>

            {/* Hotspot 2: Hoodie */}
            <div 
              className="hotspot" 
              style={{ top: '28%', left: '55%' }}
              onClick={() => handleProductClick('kybr-hoodie-01')}
            >
              <div className="hotspot-ring"></div>
              <div className="hotspot-card">
                <img src="/assets/hoodie-black-1.jpg" alt="Black Hoodie" className="hotspot-card-img" />
                <h5>Essential Hoodie</h5>
                <span>$135.00 USD</span>
              </div>
            </div>

            {/* Hotspot 3: Sweatpants */}
            <div 
              className="hotspot" 
              style={{ top: '75%', left: '50%' }}
              onClick={() => handleProductClick('kybr-pant-01')}
            >
              <div className="hotspot-ring"></div>
              <div className="hotspot-card">
                <img src="/assets/pants-black-1.jpg" alt="Black Sweatpants" className="hotspot-card-img" />
                <h5>Relaxed Sweatpants</h5>
                <span>$110.00 USD</span>
              </div>
            </div>
          </div>

          {/* Right: Lookbook Items listing with instant add to cart */}
          <div className="lookbook-item-list">
            <div className="lookbook-item-row">
              <img src="/assets/tee-beige-1.jpg" alt="KYBR Tee Beige" className="lookbook-item-thumb" />
              <div className="lookbook-item-details">
                <h4>KYBR Signature Heavyweight Tee</h4>
                <p>Color: Sand Beige / Premium Heavy-weave Cotton</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                  <span style={{ fontWeight: 700, fontSize: '14px' }}>$85 USD</span>
                  <button 
                    className="btn btn-primary" 
                    style={{ padding: '8px 16px', fontSize: '10px', width: 'auto' }}
                    onClick={() => {
                      const p = products.find(p => p.id === 'kybr-tee-01');
                      if (p) addToCart(p, 'Beige', 'M', 1);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="lookbook-item-row">
              <img src="/assets/hoodie-black-1.jpg" alt="KYBR Hoodie" className="lookbook-item-thumb" />
              <div className="lookbook-item-details">
                <h4>KYBR Essential Cropped Hoodie</h4>
                <p>Color: Black / Heavy French Terry Cotton</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                  <span style={{ fontWeight: 700, fontSize: '14px' }}>$135 USD</span>
                  <button 
                    className="btn btn-primary" 
                    style={{ padding: '8px 16px', fontSize: '10px', width: 'auto' }}
                    onClick={() => {
                      const p = products.find(p => p.id === 'kybr-hoodie-01');
                      if (p) addToCart(p, 'Black', 'M', 1);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>

            <div className="lookbook-item-row">
              <img src="/assets/pants-black-1.jpg" alt="KYBR Pants" className="lookbook-item-thumb" />
              <div className="lookbook-item-details">
                <h4>KYBR Relaxed Sweatpants</h4>
                <p>Color: Black / Soft French Terry Cotton</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '12px' }}>
                  <span style={{ fontWeight: 700, fontSize: '14px' }}>$110 USD</span>
                  <button 
                    className="btn btn-primary" 
                    style={{ padding: '8px 16px', fontSize: '10px', width: 'auto' }}
                    onClick={() => {
                      const p = products.find(p => p.id === 'kybr-pant-01');
                      if (p) addToCart(p, 'Black', 'M', 1);
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
