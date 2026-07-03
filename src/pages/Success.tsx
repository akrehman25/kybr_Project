import React from 'react';
import { useApp } from '../context/AppContext';
import { Check, ArrowRight } from 'lucide-react';

const Success: React.FC = () => {
  const { setActivePage } = useApp();

  // Generate a random order number
  const orderNum = `KYBR-${Math.floor(100000 + Math.random() * 900000)}-DXB`;

  return (
    <div className="container">
      <div className="success-layout">
        <div className="success-check-circle">
          <Check size={40} strokeWidth={3} />
        </div>
        
        <h1>Order Placed Successfully!</h1>
        <p>
          Thank you for choosing KYBR. Your order has been registered on our servers. We are preparing your premium custom-weave streetwear items.
        </p>

        <div className="success-details-card">
          <div className="success-detail-row">
            <span>Order Reference</span>
            <span style={{ color: 'var(--color-accent-dark)' }}>{orderNum}</span>
          </div>
          <div className="success-detail-row">
            <span>Est. Shipping Time</span>
            <span>2 - 3 Business Days (Express)</span>
          </div>
          <div className="success-detail-row">
            <span>Shipping Provider</span>
            <span>Aramex GCC Express</span>
          </div>
          <div className="success-detail-row">
            <span>Package Contents</span>
            <span>KYBR Premium Signature Box + Dust bags</span>
          </div>
        </div>

        <div style={{ display: 'flex', gap: '16px', width: '100%' }}>
          <button 
            className="btn btn-primary"
            onClick={() => setActivePage('shop')}
          >
            Continue Shopping <ArrowRight size={14} style={{ marginLeft: '8px' }} />
          </button>
          
          <button 
            className="btn btn-secondary"
            onClick={() => setActivePage('home')}
          >
            Back To Home
          </button>
        </div>
      </div>
    </div>
  );
};

export default Success;
