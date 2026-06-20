import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { CreditCard, Truck, AlertCircle, ShoppingBag } from 'lucide-react';

const Checkout = () => {
  const { cart, cartTotal, clearCartLocally } = useCart();
  const { token } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!address || !phone) {
      setError('Please fill in all required fields');
      return;
    }

    setLoading(true);
    setError('');

    try {
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          shippingAddress: address,
          contactPhone: phone,
        }),
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.message || 'Checkout failed');
      }

      clearCartLocally();
      navigate('/orders');
    } catch (err) {
      console.error('Checkout error:', err);
      setError(err.message || 'Server error processing checkout. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (cart.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 20px' }}>
        <h2>No items in checkout</h2>
        <p style={{ color: 'var(--text-secondary)', margin: '15px 0' }}>Your shopping cart is currently empty.</p>
        <Link to="/" className="btn btn-primary">Back to Catalog</Link>
      </div>
    );
  }

  return (
    <div style={{ marginTop: '10px' }}>
      <h1 className="section-title">Checkout</h1>

      <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        
        {/* Shipping Form Panel */}
        <form onSubmit={handleCheckout} style={{ flex: '2', minWidth: '320px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: '24px' }}>
          
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Truck size={20} style={{ color: 'var(--primary)' }} />
            Shipping Information
          </h3>

          {error && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: 'var(--error-bg)', color: 'var(--error)', padding: '12px', borderRadius: '4px', marginBottom: '20px', fontSize: '14px', fontWeight: '500' }}>
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          <div className="form-group">
            <label className="form-label">Full Shipping Address *</label>
            <textarea
              className="form-input"
              rows="3"
              placeholder="123 Amazon Way, Suite 100, Seattle, WA 98101"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              required
              style={{ resize: 'vertical' }}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Contact Phone Number *</label>
            <input
              type="tel"
              className="form-input"
              placeholder="e.g. +1 234-567-8901"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
          </div>

          <h3 style={{ fontSize: '18px', fontWeight: '600', marginTop: '30px', marginBottom: '20px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CreditCard size={20} style={{ color: 'var(--primary)' }} />
            Payment Method
          </h3>

          <div style={{ border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-md)', padding: '16px', backgroundColor: 'var(--bg-primary)', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <input type="radio" checked readOnly style={{ accentColor: 'var(--primary)', cursor: 'pointer' }} />
            <div>
              <div style={{ fontWeight: '600', fontSize: '14px' }}>Cash on Delivery / Pay on Delivery</div>
              <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>Pay when your order is delivered to your doorstep.</div>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="btn btn-primary"
            style={{ width: '100%', padding: '14px', borderRadius: '20px', fontWeight: 'bold', fontSize: '16px', marginTop: '30px' }}
          >
            {loading ? 'Processing Order...' : `Place Order - $${cartTotal.toFixed(2)}`}
          </button>
        </form>

        {/* Order Summary Panel */}
        <aside style={{ flex: '1', minWidth: '280px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: '24px', boxShadow: 'var(--shadow-sm)' }}>
          <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <ShoppingBag size={18} />
            Order Summary
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', borderBottom: '1px solid var(--border-color)', paddingBottom: '15px', marginBottom: '15px' }}>
            {cart.map((item) => (
              <div key={item.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '14px' }}>
                <span style={{ display: '-webkit-box', WebkitLineClamp: 1, WebkitBoxOrient: 'vertical', overflow: 'hidden', maxWidth: '180px' }}>
                  {item.Product ? item.Product.name : 'Product'}
                </span>
                <span style={{ color: 'var(--text-secondary)' }}>x{item.quantity}</span>
                <span style={{ fontWeight: '500' }}>
                  ${(parseFloat(item.Product ? item.Product.price : 0) * item.quantity).toFixed(2)}
                </span>
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px', fontSize: '14px' }}>
            <span>Subtotal:</span>
            <span>${cartTotal.toFixed(2)}</span>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '15px', fontSize: '14px', color: 'var(--success)' }}>
            <span>Shipping & Handling:</span>
            <span>FREE</span>
          </div>
          
          <div style={{ borderTop: '2px solid var(--border-color)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold' }}>
            <span>Order Total:</span>
            <span style={{ color: 'var(--warning)' }}>${cartTotal.toFixed(2)}</span>
          </div>
        </aside>

      </div>
    </div>
  );
};

export default Checkout;
