import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';

const CartDrawer: React.FC = () => {
  const { 
    cart, 
    isCartOpen, 
    setIsCartOpen, 
    updateCartQuantity, 
    removeFromCart, 
    setActivePage 
  } = useApp();

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingLimit = 150;
  const progressPercent = Math.min((subtotal / shippingLimit) * 100, 100);
  const remainingForFreeShipping = shippingLimit - subtotal;

  const handleCheckoutClick = () => {
    setIsCartOpen(false);
    setActivePage('checkout');
  };

  return (
    <div className={`drawer-overlay ${isCartOpen ? 'open' : ''}`} onClick={() => setIsCartOpen(false)}>
      <div className="cart-drawer" onClick={(e) => e.stopPropagation()}>
        <div className="drawer-header">
          <h2>Your Cart ({cart.reduce((acc, item) => acc + item.quantity, 0)})</h2>
          <button className="btn-icon" onClick={() => setIsCartOpen(false)}>
            <X size={18} />
          </button>
        </div>

        <div className="drawer-body">
          {cart.length === 0 ? (
            <div className="empty-cart-state">
              <ShoppingBag size={48} strokeWidth={1} />
              <p>Your cart is empty. Start adding some premium streetwear pieces!</p>
              <button 
                className="btn btn-primary empty-cart-btn"
                onClick={() => {
                  setIsCartOpen(false);
                  setActivePage('shop');
                }}
              >
                Explore Shop
              </button>
            </div>
          ) : (
            <>
              {/* Free shipping progress */}
              <div className="free-shipping-progress">
                <div className="free-shipping-text">
                  {subtotal >= shippingLimit ? (
                    <span>🎉 You have qualified for **Free GCC Express Delivery**!</span>
                  ) : (
                    <span>
                      Add <strong>${remainingForFreeShipping.toFixed(2)} USD</strong> more for Free Shipping
                    </span>
                  )}
                  <span>{Math.round(progressPercent)}%</span>
                </div>
                <div className="progress-bar-container">
                  <div 
                    className="progress-bar-fill" 
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Items List */}
              <div className="cart-items-list">
                {cart.map((item, idx) => (
                  <div key={`${item.product.id}-${item.color}-${item.size}-${idx}`} className="cart-drawer-item">
                    <img 
                      src={item.product.images[item.color]?.[0] || item.product.images[Object.keys(item.product.images)[0]][0]} 
                      alt={item.product.name} 
                      className="cart-item-thumb"
                    />
                    <div className="cart-item-info">
                      <h4>{item.product.name}</h4>
                      <p className="cart-item-variant">
                        Color: {item.color} / Size: {item.size}
                      </p>
                      
                      <div className="cart-item-actions">
                        <div className="cart-item-qty">
                          <button 
                            className="cart-qty-btn"
                            onClick={() => updateCartQuantity(item.product.id, item.color, item.size, item.quantity - 1)}
                          >
                            <Minus size={12} />
                          </button>
                          <span className="cart-qty-val">{item.quantity}</span>
                          <button 
                            className="cart-qty-btn"
                            onClick={() => updateCartQuantity(item.product.id, item.color, item.size, item.quantity + 1)}
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                        
                        <button 
                          onClick={() => removeFromCart(item.product.id, item.color, item.size)}
                          style={{ color: 'var(--color-text-muted)', display: 'inline-flex', padding: '4px' }}
                          title="Remove item"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </div>
                    <div className="cart-item-price">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-drawer-footer">
            <div className="cart-subtotal-row">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)} USD</span>
            </div>
            
            <button className="btn btn-primary" onClick={handleCheckoutClick}>
              Proceed To Checkout
            </button>
            
            <p className="cart-disclaimer">
              Shipping & taxes calculated at checkout. Secure SSL Checkout.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartDrawer;
