import React from 'react';
import { useApp } from '../context/AppContext';
import { ArrowRight } from 'lucide-react';

const Collections: React.FC = () => {
  const { 
    setActivePage, 
    setCategoryFilter, 
    toggleColorFilter, 
    resetFilters
  } = useApp();

  const handleSelectCollection = (type: 'core' | 'sand' | 'tees') => {
    resetFilters(); // Reset filters first

    if (type === 'core') {
      // Show all products in the launch collection
      setCategoryFilter('All');
    } else if (type === 'sand') {
      // Filter by Sand Beige / Beige color
      // Since resetFilters clears the selected colors, we just toggle 'Beige' on
      toggleColorFilter('Beige');
    } else if (type === 'tees') {
      // Filter by T-Shirts category
      setCategoryFilter('T-Shirts');
    }
    setActivePage('shop');
  };

  return (
    <div className="collections-page">
      {/* 1. Collections Hero Header */}
      <section className="collections-hero">
        <span className="collections-tag">KYBR CAPSULES</span>
        <h1 className="collections-title">The Seasonal Collections</h1>
        <p className="collections-lead">
          Carefully configured fabrics, custom silhouettes, and regional tones. Each capsule represents a design study in structured luxury.
        </p>
      </section>

      <div className="container">
        {/* 2. Collections Catalog List */}
        <section className="collections-list-section">
          {/* Card 1: Core Launch */}
          <div className="collection-card-row">
            <div className="collection-card-img-box">
              <img 
                src="/assets/brand-hero.jpg" 
                alt="KYBR Core Launch Collection" 
                className="collection-card-img"
              />
              <span className="collection-number">01</span>
            </div>
            <div className="collection-card-info-box">
              <span className="collection-status">Available Now</span>
              <h2>CORE LAUNCH CAPSULE</h2>
              <p className="collection-desc">
                The foundation of our architectural street silhouette. Featuring the ultimate heavy-weight 280 GSM Tee, 450 GSM French Terry Hoodie, and 400 GSM sweatpants. Cut in a boxy fit and washed for an organic soft-hand feel.
              </p>
              <div className="collection-meta">
                <div>
                  <h4>GSM Weight Range</h4>
                  <p>280 - 450 GSM</p>
                </div>
                <div>
                  <h4>Materials</h4>
                  <p>100% Premium Cotton</p>
                </div>
                <div>
                  <h4>Silhouettes</h4>
                  <p>Boxy & Relaxed</p>
                </div>
              </div>
              <button 
                className="btn btn-primary"
                style={{ width: 'auto', display: 'inline-flex', alignItems: 'center' }}
                onClick={() => handleSelectCollection('core')}
              >
                Shop Core Launch <ArrowRight size={16} style={{ marginLeft: '8px' }} />
              </button>
            </div>
          </div>

          {/* Card 2: Desert Sand */}
          <div className="collection-card-row reverse">
            <div className="collection-card-img-box">
              <img 
                src="/assets/brand-lookbook.jpg" 
                alt="KYBR Desert Sand Edition" 
                className="collection-card-img"
              />
              <span className="collection-number">02</span>
            </div>
            <div className="collection-card-info-box">
              <span className="collection-status">Regional Drop</span>
              <h2>DESERT SAND EDITION</h2>
              <p className="collection-desc">
                Inspired by the shifting sands and warm sunset tones of the UAE. This collection highlights our signature beige, sand, and earth hued heavyweight garments designed to mix and match seamlessly.
              </p>
              <div className="collection-meta">
                <div>
                  <h4>Colorways</h4>
                  <p>Desert Beige / Sand</p>
                </div>
                <div>
                  <h4>Weave</h4>
                  <p>Heavy Loopback Terry</p>
                </div>
                <div>
                  <h4>Origin</h4>
                  <p>Designed in Dubai</p>
                </div>
              </div>
              <button 
                className="btn btn-primary"
                style={{ width: 'auto', display: 'inline-flex', alignItems: 'center' }}
                onClick={() => handleSelectCollection('sand')}
              >
                Explore Earth Tones <ArrowRight size={16} style={{ marginLeft: '8px' }} />
              </button>
            </div>
          </div>

          {/* Card 3: Heavy Tee Blocks */}
          <div className="collection-card-row">
            <div className="collection-card-img-box">
              <img 
                src="/assets/tee-white-1.jpg" 
                alt="KYBR Heavy Tee Blocks" 
                className="collection-card-img"
              />
              <span className="collection-number">03</span>
            </div>
            <div className="collection-card-info-box">
              <span className="collection-status">Signature Focus</span>
              <h2>HEAVY TEE BLOCKS</h2>
              <p className="collection-desc">
                A study of the perfect t-shirt. Double-stitched ribbed mock collars, a perfect boxy hang, and premium heavyweight fabric that feels structural and stays durable wash after wash. Available in five clean colorways.
              </p>
              <div className="collection-meta">
                <div>
                  <h4>Thickness</h4>
                  <p>280 GSM Solid Cotton</p>
                </div>
                <div>
                  <h4>Collar Details</h4>
                  <p>1.25" Thick Ribbed Mock</p>
                </div>
                <div>
                  <h4>Colorways</h4>
                  <p>5 Solid Neutrals</p>
                </div>
              </div>
              <button 
                className="btn btn-primary"
                style={{ width: 'auto', display: 'inline-flex', alignItems: 'center' }}
                onClick={() => handleSelectCollection('tees')}
              >
                Browse Heavy Tees <ArrowRight size={16} style={{ marginLeft: '8px' }} />
              </button>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Collections;
