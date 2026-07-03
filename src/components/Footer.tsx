import React, { useState } from 'react';
import { useApp } from '../context/AppContext';

const Footer: React.FC = () => {
  const { setActivePage } = useApp();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail('');
    }
  };

  return (
    <footer className="footer">
      <div className="container">
        {/* Top catalog call to action */}
        <div className="footer-catalog-banner">
          <h2>Explore Our Fashion Catalog</h2>
          <p>
            Browse through our fashion catalog to find a wide range of stylish clothing options, from classic looks to the latest trends, there's something for everyone.
          </p>
          <button className="btn btn-secondary" style={{ width: 'auto', color: 'var(--color-white)', borderColor: 'var(--color-white)' }} onClick={() => setActivePage('shop')}>
            See Our Instagram / Shop Feed
          </button>
        </div>

        {/* Dynamic footer columns */}
        <div className="footer-grid">
          <div className="footer-col">
            <h3 className="brand-font">KYBR.</h3>
            <p style={{ color: 'rgba(255,255,255,0.6)', fontSize: '13px', lineHeight: '1.7', marginTop: '16px' }}>
              Dubai-based premium clothing label providing heavyweight structure, refined lines, and timeless neutrals for modern wardrobes.
            </p>
            {subscribed ? (
              <p style={{ color: 'var(--color-accent)', fontSize: '13px', marginTop: '16px' }}>
                ✓ Thank you for subscribing!
              </p>
            ) : (
              <form className="newsletter-form" onSubmit={handleSubscribe}>
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="newsletter-input"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px', width: 'auto' }}>
                  Join
                </button>
              </form>
            )}
          </div>

          <div className="footer-col">
            <h3>General</h3>
            <ul>
              <li><button onClick={() => setActivePage('story')}>About Us</button></li>
              <li><button onClick={() => setActivePage('home')}>Blog</button></li>
              <li><button onClick={() => setActivePage('home')}>How it Works</button></li>
              <li><button onClick={() => setActivePage('home')}>Contact Us</button></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Products</h3>
            <ul>
              <li><button onClick={() => setActivePage('collections')}>All Collections</button></li>
              <li><button onClick={() => setActivePage('shop')}>T-Shirts</button></li>
              <li><button onClick={() => setActivePage('shop')}>Hoodies</button></li>
              <li><button onClick={() => setActivePage('shop')}>Pants</button></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Customer Service</h3>
            <ul>
              <li><button onClick={() => setActivePage('home')}>FAQ</button></li>
              <li><button onClick={() => setActivePage('home')}>Help & Support</button></li>
              <li><button onClick={() => setActivePage('home')}>Billing Policy</button></li>
              <li><button onClick={() => setActivePage('home')}>Privacy Policy</button></li>
            </ul>
          </div>

          <div className="footer-col">
            <h3>Social Media</h3>
            <ul>
              <li><a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a></li>
              <li><a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a></li>
              <li><a href="https://facebook.com" target="_blank" rel="noreferrer">Facebook</a></li>
              <li><a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a></li>
            </ul>
          </div>
        </div>

        {/* Footer bottom details */}
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} KYBR CLOTHING BRAND UAE. ALL RIGHTS RESERVED.</p>
          <div style={{ display: 'flex', gap: '20px' }}>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#shipping">Shipping Policy</a>
          </div>
        </div>
      </div>

      {/* Large watermark text matching mock */}
      <div className="footer-watermark">KYBR</div>
    </footer>
  );
};

export default Footer;
