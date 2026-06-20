import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, ArrowRight, ShoppingCart } from 'lucide-react';

const Cart = () => {
  const { cart, loading, updateQuantity, removeFromCart, cartTotal, cartCount } = useCart();
  const navigate = useNavigate();

  const handleQtyChange = (productId, newQty) => {
    updateQuantity(productId, newQty);
  };

  const handleRemove = (productId) => {
    removeFromCart(productId);
  };

  if (loading && cart.length === 0) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px', flexDirection: 'column', gap: '10px' }}>
        <div style={{ border: '4px solid var(--border-color)', borderTop: '4px solid var(--primary)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite' }}></div>
        <span>Loading your shopping cart...</span>
      </div>
    );
  }

  return (
    <div style={{ marginTop: '10px' }}>
      <h1 className="section-title">Shopping Cart</h1>

      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--border-color)' }}>
          <ShoppingCart size={64} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
          <h2 style={{ fontSize: '22px', marginBottom: '8px' }}>Your Cart is Empty</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>Scan the catalog to discover products and add them to your cart.</p>
          <Link to="/" className="btn btn-primary" style={{ padding: '12px 24px', borderRadius: '20px', fontWeight: 'bold' }}>Shop Now</Link>
        </div>
      ) : (
        <div style={{ display: 'flex', gap: '30px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
          
          {/* Cart Items List */}
          <div style={{ flex: '2.5', minWidth: '320px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: '24px' }}>
            
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '15px', fontSize: '14px', color: 'var(--text-secondary)', fontWeight: '500' }}>
              <span>Product Details</span>
              <div style={{ display: 'flex', gap: '80px' }}>
                <span>Quantity</span>
                <span>Price</span>
              </div>
            </div>

            {cart.map((item) => {
              if (!item.Product) return null;
              return (
                <div key={item.id} style={{ display: 'flex', padding: '16px 0', borderBottom: '1px solid var(--border-color)', gap: '16px', flexWrap: 'wrap', alignItems: 'center' }}>
                  
                  {/* Product Image */}
                  <div style={{ width: '80px', height: '80px', backgroundColor: '#fff', borderRadius: 'var(--border-radius-sm)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                    <img
                      src={item.Product.image_url}
                      alt={item.Product.name}
                      style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80';
                      }}
                    />
                  </div>

                  {/* Product Name & Remove Action */}
                  <div style={{ flex: 1, minWidth: '200px' }}>
                    <Link to={`/product/${item.Product.id}`} style={{ fontWeight: '600', fontSize: '15px', color: 'var(--text-primary)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                      {item.Product.name}
                    </Link>
                    <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block', marginTop: '4px', textTransform: 'uppercase' }}>
                      Category: {item.Product.category || 'General'}
                    </span>
                    <button
                      onClick={() => handleRemove(item.Product.id)}
                      style={{ display: 'flex', alignItems: 'center', gap: '4px', background: 'none', border: 'none', color: 'var(--error)', fontSize: '12px', marginTop: '8px', cursor: 'pointer' }}
                    >
                      <Trash2 size={13} />
                      <span>Remove</span>
                    </button>
                  </div>

                  {/* Quantity selector & Price */}
                  <div style={{ display: 'flex', alignItems: 'center', gap: '60px' }}>
                    
                    {/* Qty Dropdown */}
                    <select
                      value={item.quantity}
                      onChange={(e) => handleQtyChange(item.Product.id, parseInt(e.target.value))}
                      style={{
                        padding: '6px 10px',
                        border: '1px solid var(--border-color)',
                        borderRadius: '4px',
                        fontSize: '14px',
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                      }}
                    >
                      {[...Array(Math.max(10, item.Product.stock)).keys()].map(x => (
                        <option key={x + 1} value={x + 1}>{x + 1}</option>
                      ))}
                    </select>

                    {/* Price */}
                    <div style={{ minWidth: '80px', textAlign: 'right', fontWeight: 'bold', fontSize: '16px' }}>
                      ${(parseFloat(item.Product.price) * item.quantity).toFixed(2)}
                    </div>

                  </div>

                </div>
              );
            })}
          </div>

          {/* Subtotal Panel */}
          <div style={{ flex: '1', minWidth: '280px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: '24px', boxShadow: 'var(--shadow-sm)' }}>
            <h3 style={{ fontSize: '18px', fontWeight: '600', marginBottom: '15px' }}>Summary</h3>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px', fontSize: '15px' }}>
              <span>Subtotal ({cartCount} {cartCount === 1 ? 'item' : 'items'}):</span>
              <span style={{ fontWeight: 'bold' }}>${cartTotal.toFixed(2)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px', fontSize: '15px', color: 'var(--success)' }}>
              <span>Delivery:</span>
              <span>FREE</span>
            </div>
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '15px', marginBottom: '24px', display: 'flex', justifyContent: 'space-between', fontSize: '18px', fontWeight: 'bold' }}>
              <span>Total:</span>
              <span>${cartTotal.toFixed(2)}</span>
            </div>

            <button
              onClick={() => navigate('/checkout')}
              className="btn btn-primary"
              style={{ width: '100%', padding: '12px', borderRadius: '20px', fontWeight: 'bold', display: 'flex', gap: '8px', justifyContent: 'center' }}
            >
              <span>Proceed to Checkout</span>
              <ArrowRight size={18} />
            </button>
          </div>

        </div>
      )}
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Cart;
