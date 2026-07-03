import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { CreditCard, Truck, Gift } from 'lucide-react';

const Checkout: React.FC = () => {
  const { cart, setActivePage, clearCart } = useApp();

  // Form states
  const [email, setEmail] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Dubai');
  const [phone, setPhone] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('card');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  // Discount code states
  const [discountCode, setDiscountCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState<number>(0); // percentage
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');

  // Loading checkout
  const [isSubmitting, setIsSubmitting] = useState(false);

  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  
  // Promotion calculations
  const discountAmount = subtotal * (appliedDiscount / 100);
  const discountedSubtotal = subtotal - discountAmount;
  
  // Shipping calculation
  const shippingCost = discountedSubtotal >= 150 ? 0 : 15;
  const grandTotal = discountedSubtotal + shippingCost;

  const handleApplyPromo = () => {
    if (discountCode.trim().toUpperCase() === 'LAUNCH20') {
      setAppliedDiscount(20);
      setPromoSuccess('Promo code LAUNCH20 applied: 20% discount!');
      setPromoError('');
    } else {
      setPromoError('Invalid coupon code. Try "LAUNCH20".');
      setPromoSuccess('');
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate payment processing/order placement
    setTimeout(() => {
      setIsSubmitting(false);
      clearCart();
      setActivePage('success');
    }, 1800);
  };

  if (cart.length === 0) {
    return (
      <div className="container" style={{ textAlign: 'center', padding: '100px 20px' }}>
        <h2>Your Cart is empty</h2>
        <p style={{ margin: '16px 0 24px 0', color: 'var(--color-text-muted)' }}>
          Please add products to your cart before proceeding to checkout.
        </p>
        <button className="btn btn-primary" style={{ width: 'auto' }} onClick={() => setActivePage('shop')}>
          Back To Shop
        </button>
      </div>
    );
  }

  return (
    <div className="container">
      <div className="breadcrumbs">
        <button onClick={() => setActivePage('home')}>Home</button>
        <span>&gt;</span>
        <button onClick={() => setActivePage('shop')}>Cart</button>
        <span>&gt;</span>
        <span style={{ color: 'var(--color-black)', fontWeight: 600 }}>Checkout</span>
      </div>

      <div className="checkout-layout">
        {/* Left Column: Form details */}
        <form onSubmit={handleSubmitOrder}>
          {/* Customer contact Info */}
          <div className="checkout-section-box">
            <h2>Contact Information</h2>
            <div className="form-grid">
              <div className="form-group form-group-full">
                <label htmlFor="email">Email Address</label>
                <input 
                  type="email" 
                  id="email" 
                  className="form-input" 
                  placeholder="name@example.com" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group form-group-full">
                <label htmlFor="phone">Phone Number (GCC Format)</label>
                <input 
                  type="tel" 
                  id="phone" 
                  className="form-input" 
                  placeholder="+971 50 123 4567" 
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  required 
                />
              </div>
            </div>
          </div>

          {/* Shipping Address */}
          <div className="checkout-section-box">
            <h2>Shipping Address</h2>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="firstName">First Name</label>
                <input 
                  type="text" 
                  id="firstName" 
                  className="form-input" 
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="lastName">Last Name</label>
                <input 
                  type="text" 
                  id="lastName" 
                  className="form-input" 
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group form-group-full">
                <label htmlFor="address">Street Address / Villa Number</label>
                <input 
                  type="text" 
                  id="address" 
                  className="form-input" 
                  placeholder="Street name, villa/apartment, block"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  required 
                />
              </div>
              <div className="form-group">
                <label htmlFor="city">City / Emirate</label>
                <select 
                  id="city" 
                  className="form-input"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                >
                  <option value="Dubai">Dubai</option>
                  <option value="Abu Dhabi">Abu Dhabi</option>
                  <option value="Sharjah">Sharjah</option>
                  <option value="Ajman">Ajman</option>
                  <option value="Ras Al Khaimah">Ras Al Khaimah</option>
                  <option value="Fujairah">Fujairah</option>
                  <option value="Umm Al Quwain">Umm Al Quwain</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="country">Country</label>
                <input 
                  type="text" 
                  id="country" 
                  className="form-input" 
                  value="United Arab Emirates" 
                  disabled 
                  style={{ backgroundColor: 'var(--color-accent-light)' }}
                />
              </div>
            </div>
          </div>

          {/* Payment Method */}
          <div className="checkout-section-box">
            <h2>Payment Method</h2>
            
            <div className="payment-method-selector">
              <div 
                className={`payment-method-card ${paymentMethod === 'card' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('card')}
              >
                <CreditCard size={18} />
                <span>Credit / Debit Card</span>
              </div>
              <div 
                className={`payment-method-card ${paymentMethod === 'cod' ? 'active' : ''}`}
                onClick={() => setPaymentMethod('cod')}
              >
                <Truck size={18} />
                <span>Cash on Delivery</span>
              </div>
            </div>

            {paymentMethod === 'card' && (
              <div className="form-grid">
                <div className="form-group form-group-full">
                  <label htmlFor="cardNumber">Card Number</label>
                  <input 
                    type="text" 
                    id="cardNumber" 
                    className="form-input" 
                    placeholder="4000 1234 5678 9010" 
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                    required={paymentMethod === 'card'}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cardExpiry">Expiry Date</label>
                  <input 
                    type="text" 
                    id="cardExpiry" 
                    className="form-input" 
                    placeholder="MM/YY" 
                    value={cardExpiry}
                    onChange={(e) => setCardExpiry(e.target.value)}
                    required={paymentMethod === 'card'}
                  />
                </div>
                <div className="form-group">
                  <label htmlFor="cardCvv">CVV</label>
                  <input 
                    type="password" 
                    id="cardCvv" 
                    className="form-input" 
                    placeholder="123" 
                    value={cardCvv}
                    onChange={(e) => setCardCvv(e.target.value)}
                    required={paymentMethod === 'card'}
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div style={{ fontSize: '13px', color: 'var(--color-text-muted)', backgroundColor: 'var(--color-bg)', padding: '16px', borderRadius: '4px', borderLeft: '3px solid var(--color-accent)' }}>
                ℹ Additional handling fee of $3 USD may apply for Cash On Delivery in GCC regions. Cash payable upon delivery of shipment.
              </div>
            )}
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            style={{ height: '56px', fontSize: '15px' }}
            disabled={isSubmitting}
          >
            {isSubmitting ? 'Processing Payment...' : 'Place Secure Order'}
          </button>
        </form>

        {/* Right Column: Order Summary */}
        <aside className="order-summary-box">
          <h2>Order Summary</h2>
          
          <div className="order-summary-items">
            {cart.map((item, idx) => (
              <div key={`${item.product.id}-${idx}`} style={{ display: 'flex', gap: '16px', marginBottom: '16px' }}>
                <img 
                  src={item.product.images[item.color]?.[0] || item.product.images[Object.keys(item.product.images)[0]][0]} 
                  alt={item.product.name} 
                  style={{ width: '60px', aspectRatio: '3/4', objectFit: 'cover', borderRadius: '4px', backgroundColor: '#ffffff' }}
                />
                <div style={{ flex: 1, fontSize: '12px' }}>
                  <h4 style={{ fontWeight: 700, textTransform: 'uppercase', marginBottom: '4px' }}>{item.product.name}</h4>
                  <p style={{ color: 'var(--color-text-muted)', marginBottom: '4px' }}>
                    Color: {item.color} / Size: {item.size}
                  </p>
                  <p>Qty: {item.quantity}</p>
                </div>
                <div style={{ fontSize: '13px', fontWeight: 700 }}>
                  ${(item.product.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          {/* Promo code entry */}
          <div>
            <label style={{ fontSize: '11px', fontWeight: 700, textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '8px', display: 'block' }}>
              Discount / Promo Code
            </label>
            <div className="promo-code-row">
              <input 
                type="text" 
                className="form-input" 
                placeholder='Try "LAUNCH20"'
                value={discountCode}
                onChange={(e) => setDiscountCode(e.target.value)}
                style={{ flex: 1, backgroundColor: '#ffffff' }}
              />
              <button 
                type="button" 
                className="btn btn-secondary" 
                style={{ padding: '0 20px', width: 'auto', fontSize: '11px' }}
                onClick={handleApplyPromo}
              >
                Apply
              </button>
            </div>
            {promoError && <p style={{ color: 'red', fontSize: '11px', marginTop: '-12px', marginBottom: '16px' }}>{promoError}</p>}
            {promoSuccess && <p style={{ color: 'green', fontSize: '11px', marginTop: '-12px', marginBottom: '16px' }}>{promoSuccess}</p>}
          </div>

          {/* Cost breakdown */}
          <table className="order-calc-table">
            <tbody>
              <tr>
                <td>Subtotal</td>
                <td>${subtotal.toFixed(2)} USD</td>
              </tr>
              {appliedDiscount > 0 && (
                <tr style={{ color: 'green' }}>
                  <td>Discount ({appliedDiscount}%)</td>
                  <td>-${discountAmount.toFixed(2)} USD</td>
                </tr>
              )}
              <tr>
                <td>Shipping</td>
                <td>{shippingCost === 0 ? 'FREE' : `$${shippingCost.toFixed(2)} USD`}</td>
              </tr>
              <tr className="order-calc-total">
                <td>Total</td>
                <td>${grandTotal.toFixed(2)} USD</td>
              </tr>
            </tbody>
          </table>

          <div style={{ display: 'flex', gap: '12px', alignItems: 'center', fontSize: '11px', color: 'var(--color-text-muted)', marginTop: '20px', borderTop: '1px solid var(--color-border)', paddingTop: '20px' }}>
            <Gift size={16} />
            <span>Premium startup gift package included (KYBR branded dust bags).</span>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default Checkout;
