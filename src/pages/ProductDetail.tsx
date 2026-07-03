import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Star, Minus, Plus, ChevronDown, ChevronUp, ThumbsUp, Send } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { 
    products, 
    selectedProductId, 
    setSelectedProductId, 
    addToCart, 
    setActivePage,
    productReviews,
    addReview
  } = useApp();

  const product = products.find(p => p.id === selectedProductId) || products[0];

  // Selected state
  const [selectedColor, setSelectedColor] = useState<string>(product.colors[0].name);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0]);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImageIdx, setActiveImageIdx] = useState<number>(0);

  // Accordion active state
  const [activeAccordion, setActiveAccordion] = useState<'detail' | 'size' | 'care' | null>('detail');

  // Review Form local state
  const [reviewName, setReviewName] = useState('');
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [showReviewForm, setShowReviewForm] = useState(false);

  // Sync selected color if product changes
  useEffect(() => {
    setSelectedColor(product.colors[0].name);
    setSelectedSize(product.sizes[0]);
    setQuantity(1);
    setActiveImageIdx(0);
  }, [selectedProductId, product]);

  const activeColorImages = product.images[selectedColor] || product.images[Object.keys(product.images)[0]];
  const activeMainImage = activeColorImages[activeImageIdx] || activeColorImages[0];

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedColor, selectedSize, quantity);
    setActivePage('checkout');
  };

  const toggleAccordion = (item: 'detail' | 'size' | 'care') => {
    setActiveAccordion(prev => prev === item ? null : item);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (reviewName && reviewComment) {
      addReview(product.id, {
        author: reviewName,
        rating: reviewRating,
        comment: reviewComment,
        avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=256&auto=format&fit=crop'
      });
      setReviewName('');
      setReviewComment('');
      setReviewRating(5);
      setShowReviewForm(false);
    }
  };

  // Filter out current product for recommendations
  const relatedProducts = products.filter(p => p.id !== product.id);

  const reviews = productReviews[product.id] || [];

  return (
    <div className="container">
      {/* Breadcrumbs */}
      <div className="breadcrumbs">
        <button onClick={() => setActivePage('home')}>Home</button>
        <span>&gt;</span>
        <button onClick={() => setActivePage('shop')}>Shop</button>
        <span>&gt;</span>
        <span style={{ color: 'var(--color-black)', fontWeight: 600 }}>{product.name}</span>
      </div>

      {/* Main product presentation layout */}
      <div className="product-detail-layout">
        {/* Left: Gallery Column */}
        <div className="gallery-container">
          <div className="gallery-thumbnails">
            {activeColorImages.map((img, idx) => (
              <img 
                key={idx}
                src={img} 
                alt={`${product.name} thumbnail ${idx}`}
                className={`gallery-thumb ${activeImageIdx === idx ? 'active' : ''}`}
                onClick={() => setActiveImageIdx(idx)}
              />
            ))}
          </div>
          
          <div className="gallery-main-view">
            <img 
              src={activeMainImage} 
              alt={`${product.name} - ${selectedColor}`} 
              className="gallery-main-img"
            />
            {product.originalPrice && (
              <span className="badge card-badge" style={{ top: '24px', left: '24px' }}>
                Featured Launch
              </span>
            )}
          </div>
        </div>

        {/* Right: Info and Checkout Column */}
        <div className="product-info-panel">
          <div className="product-title-row">
            <h1>{product.name}</h1>
            <div className="rating-summary">
              <div style={{ display: 'flex', color: '#ffb800' }}>
                {[...Array(5)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={14} 
                    fill={i < Math.floor(product.rating) ? 'currentColor' : 'none'} 
                    stroke="currentColor" 
                  />
                ))}
              </div>
              <span>{product.rating} (from {product.reviewsCount} reviews)</span>
            </div>
          </div>

          <div className="product-price-box">
            <span className="product-price">${product.price} USD</span>
            {product.originalPrice && (
              <span className="product-original-price">${product.originalPrice} USD</span>
            )}
          </div>

          <p className="product-description">{product.description}</p>

          {/* Color selectors */}
          <div>
            <div className="purchase-option-title">
              Select Color: <span>{selectedColor}</span>
            </div>
            <div className="color-swatch-list">
              {product.colors.map(color => (
                <button
                  key={color.name}
                  className={`color-swatch ${selectedColor === color.name ? 'active' : ''}`}
                  style={{ backgroundColor: color.hex, width: '32px', height: '32px' }}
                  onClick={() => {
                    setSelectedColor(color.name);
                    setActiveImageIdx(0); // Reset gallery to first image of new color
                  }}
                  title={color.name}
                />
              ))}
            </div>
          </div>

          {/* Size Selectors */}
          <div>
            <div className="purchase-option-title">
              Select Size: <span>{selectedSize}</span>
            </div>
            <div className="size-pill-list">
              {product.sizes.map(size => (
                <button
                  key={size}
                  className={`size-pill ${selectedSize === size ? 'active' : ''}`}
                  style={{ padding: '12px 24px', fontSize: '13px' }}
                  onClick={() => setSelectedSize(size)}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Qty & Purchase actions */}
          <div className="purchase-actions-grid">
            <div className="qty-selector">
              <button 
                className="qty-btn"
                onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
              >
                <Minus size={14} />
              </button>
              <span className="qty-val">{quantity}</span>
              <button 
                className="qty-btn"
                onClick={() => setQuantity(prev => prev + 1)}
              >
                <Plus size={14} />
              </button>
            </div>

            <button className="btn btn-primary add-to-cart-btn" onClick={handleAddToCart}>
              Add To Cart
            </button>
          </div>

          <button 
            className="btn btn-secondary" 
            style={{ width: '100%', textTransform: 'uppercase' }}
            onClick={handleBuyNow}
          >
            Buy It Now
          </button>

          {/* Expandable Accordions */}
          <div className="detail-accordion">
            <div className="accordion-item">
              <div className="accordion-header" onClick={() => toggleAccordion('detail')}>
                <span>Product Detail</span>
                {activeAccordion === 'detail' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
              {activeAccordion === 'detail' && (
                <div className="accordion-body">
                  <ul>
                    {product.details.map((detail, idx) => (
                      <li key={idx}>{detail}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="accordion-item">
              <div className="accordion-header" onClick={() => toggleAccordion('size')}>
                <span>Size & Fit Guide</span>
                {activeAccordion === 'size' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
              {activeAccordion === 'size' && (
                <div className="accordion-body">
                  <p style={{ marginBottom: '12px' }}>Standard relaxed boxy fit. Recommended to order your standard sizing.</p>
                  <table className="size-table">
                    <thead>
                      <tr>
                        <th>Size</th>
                        <th>Shoulder</th>
                        <th>Bust</th>
                        <th>Length</th>
                        <th>Sleeve</th>
                      </tr>
                    </thead>
                    <tbody>
                      {product.sizes.map((sz, idx) => {
                        const row = product.sizeFit[idx] || product.sizeFit[0];
                        return (
                          <tr key={sz}>
                            <td style={{ fontWeight: 700 }}>{sz}</td>
                            <td>{row.shoulder}</td>
                            <td>{row.bust}</td>
                            <td>{row.length}</td>
                            <td>{row.sleeve}</td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            <div className="accordion-item">
              <div className="accordion-header" onClick={() => toggleAccordion('care')}>
                <span>Materials & Care</span>
                {activeAccordion === 'care' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
              </div>
              {activeAccordion === 'care' && (
                <div className="accordion-body">
                  <p>{product.materials}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Ratings & Reviews block */}
      <section className="reviews-section">
        <div className="reviews-summary-row">
          <div>
            <h2 className="section-title" style={{ fontSize: '24px', marginBottom: '8px' }}>
              Rating & Reviews ({reviews.length})
            </h2>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <div style={{ display: 'flex', color: '#ffb800' }}>
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
                <Star size={16} fill="currentColor" />
              </div>
              <span style={{ fontWeight: 600 }}>{product.rating} Average Rating</span>
            </div>
          </div>

          <button 
            className="btn btn-secondary" 
            style={{ width: 'auto' }}
            onClick={() => setShowReviewForm(!showReviewForm)}
          >
            {showReviewForm ? 'Cancel Review' : 'Write A Review'}
          </button>
        </div>

        {/* Review Input form (interactive state) */}
        {showReviewForm && (
          <form 
            onSubmit={handleReviewSubmit}
            style={{ 
              backgroundColor: '#f7f6f2', 
              padding: '30px', 
              borderRadius: '12px', 
              marginBottom: '40px',
              border: '1px solid var(--color-border)' 
            }}
          >
            <h3 style={{ fontFamily: 'var(--font-serif)', fontSize: '16px', marginBottom: '20px', textTransform: 'uppercase' }}>
              Write your customer experience review
            </h3>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '20px', marginBottom: '20px' }}>
              <div className="form-group">
                <label>Your Name</label>
                <input 
                  type="text" 
                  className="form-input" 
                  value={reviewName}
                  onChange={(e) => setReviewName(e.target.value)}
                  placeholder="e.g. Jasim A."
                  required
                />
              </div>
              <div className="form-group">
                <label>Rating Score</label>
                <select 
                  className="form-input"
                  value={reviewRating}
                  onChange={(e) => setReviewRating(parseInt(e.target.value))}
                >
                  <option value="5">★★★★★ (5 Stars)</option>
                  <option value="4">★★★★☆ (4 Stars)</option>
                  <option value="3">★★★☆☆ (3 Stars)</option>
                  <option value="2">★★☆☆☆ (2 Stars)</option>
                  <option value="1">★☆☆☆☆ (1 Star)</option>
                </select>
              </div>
            </div>

            <div className="form-group" style={{ marginBottom: '20px' }}>
              <label>Review details</label>
              <textarea 
                className="form-input"
                style={{ minHeight: '100px', resize: 'vertical', fontFamily: 'inherit' }}
                value={reviewComment}
                onChange={(e) => setReviewComment(e.target.value)}
                placeholder="How was the heavyweight structure? Tell other clients..."
                required
              />
            </div>

            <button type="submit" className="btn btn-primary" style={{ width: 'auto' }}>
              Submit Review <Send size={12} style={{ marginLeft: '8px' }} />
            </button>
          </form>
        )}

        {/* Reviews Listing */}
        <div className="reviews-grid">
          {reviews.map(review => (
            <div key={review.id} className="review-card">
              <div className="review-header">
                <div className="reviewer-info">
                  {review.avatar ? (
                    <img src={review.avatar} alt={review.author} className="reviewer-avatar" />
                  ) : (
                    <div style={{ width: '40px', height: '40px', borderRadius: '50%', backgroundColor: 'var(--color-accent-light)', color: 'var(--color-accent-dark)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>
                      {review.author[0]}
                    </div>
                  )}
                  <div>
                    <h4 className="reviewer-name">{review.author}</h4>
                    <div style={{ display: 'flex', color: '#ffb800', marginTop: '2px' }}>
                      {[...Array(5)].map((_, i) => (
                        <Star 
                          key={i} 
                          size={10} 
                          fill={i < review.rating ? 'currentColor' : 'none'} 
                          stroke="currentColor" 
                        />
                      ))}
                    </div>
                  </div>
                </div>
                <span className="review-date">{review.date}</span>
              </div>
              
              <p className="review-comment">"{review.comment}"</p>
              
              <div className="review-footer">
                <span style={{ color: 'green', fontSize: '11px', fontWeight: 600 }}>✓ Verified Client Purchase</span>
                <button className="review-likes">
                  <ThumbsUp size={12} /> Useful ({review.likes})
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Related Products slider */}
      <section style={{ marginBottom: '80px', borderTop: '1px solid var(--color-border)', paddingTop: '60px' }}>
        <div className="section-header">
          <h2 className="section-title">Related Products</h2>
        </div>
        <div className="products-grid">
          {relatedProducts.map(p => (
            <div key={p.id} className="product-card" onClick={() => setSelectedProductId(p.id)} style={{ cursor: 'pointer' }}>
              <div className="card-image-wrapper">
                <img 
                  src={p.images[Object.keys(p.images)[0]][0]} 
                  alt={p.name} 
                  className="card-image"
                />
              </div>
              <div className="card-info">
                <h3 className="card-title">{p.name}</h3>
                <div className="card-price-row">
                  <span className="card-price">${p.price} USD</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetail;
