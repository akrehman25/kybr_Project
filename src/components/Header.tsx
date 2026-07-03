import React, { useState, useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { ShoppingBag, Search, User, Heart } from 'lucide-react';

const Header: React.FC = () => {
  const { setActivePage, activePage, cart, setIsCartOpen } = useApp();

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const [lastScrollY, setLastScrollY] = useState(0);
  const [headerClass, setHeaderClass] = useState('header-visible');

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      if (currentScrollY <= 50) {
        setHeaderClass('header-visible');
      } else if (currentScrollY > lastScrollY) {
        setHeaderClass('header-hidden');
      } else {
        setHeaderClass('header-visible header-scrolled');
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  return (
    <div className={`header-wrapper ${headerClass}`}>
      <div className="announcement-bar">
        Free express delivery across the GCC for orders above $150 USD
      </div>
      <header className="container header">
        {/* Navigation links */}
        <nav>
          <ul className="nav-links">
            <li>
              <button 
                onClick={() => setActivePage('home')} 
                className={`nav-item ${activePage === 'home' ? 'active' : ''}`}
              >
                Home
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActivePage('shop')} 
                className={`nav-item ${activePage === 'shop' ? 'active' : ''}`}
              >
                Shop
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActivePage('collections')} 
                className={`nav-item ${activePage === 'collections' ? 'active' : ''}`}
              >
                Collections
              </button>
            </li>
            <li>
              <button 
                onClick={() => setActivePage('story')} 
                className={`nav-item ${activePage === 'story' ? 'active' : ''}`}
              >
                Our Story
              </button>
            </li>
          </ul>
        </nav>

        {/* Center brand logo */}
        <button onClick={() => setActivePage('home')} className="logo">
          KYBR<span>.</span>
        </button>

        {/* Actions panel */}
        <div className="header-actions">
          <button className="btn-icon" aria-label="Search">
            <Search size={18} />
          </button>
          
          <button className="btn-icon" aria-label="Wishlist">
            <Heart size={18} />
          </button>

          <button className="btn-icon" aria-label="User Account">
            <User size={18} />
          </button>

          <button 
            className="btn-icon cart-icon-btn" 
            onClick={() => setIsCartOpen(true)}
            aria-label="Open Cart"
          >
            <ShoppingBag size={18} />
            {totalItems > 0 && <span className="cart-badge">{totalItems}</span>}
          </button>
        </div>
      </header>
    </div>
  );
};

export default Header;
