import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ArrowLeft, ShoppingCart, Check, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { user } = useAuth();
  
  const [product, setProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [adding, setAdding] = useState(false);
  const [added, setAdded] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/products/${id}`);
        if (!response.ok) {
          throw new Error('Product not found');
        }
        const data = await response.json();
        setProduct(data);
      } catch (err) {
        console.error('Error fetching product:', err);
        setError(err.message || 'Error loading product details');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      navigate('/auth');
      return;
    }

    setAdding(true);
    try {
      await addToCart(product.id, quantity);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      alert(err.message || 'Failed to add to cart');
    } finally {
      setAdding(false);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px', flexDirection: 'column', gap: '10px' }}>
        <div style={{ border: '4px solid var(--border-color)', borderTop: '4px solid var(--primary)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite' }}></div>
        <span>Loading product details...</span>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div style={{ textAlign: 'center', padding: '40px 20px' }}>
        <h3 style={{ color: 'var(--error)', marginBottom: '15px' }}>{error || 'Product not found'}</h3>
        <Link to="/" className="btn btn-primary">Back to Catalog</Link>
      </div>
    );
  }

  const isLowStock = product.stock > 0 && product.stock < 5;
  const isOutOfStock = product.stock === 0;

  return (
    <div style={{ marginTop: '10px' }}>
      <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', marginBottom: '20px', color: 'var(--text-secondary)' }}>
        <ArrowLeft size={16} />
        <span>Back to search results</span>
      </Link>

      <div style={{ display: 'flex', gap: '40px', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        
        {/* Product Image Column */}
        <div style={{ flex: '1.2', minWidth: '320px', backgroundColor: '#fff', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--border-color)', padding: '24px', display: 'flex', justifyContent: 'center', alignItems: 'center', aspectRatio: '1.1' }}>
          <img
            src={product.image_url || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80'}
            alt={product.name}
            style={{ maxWidth: '100%', maxHeight: '100%', objectFit: 'contain' }}
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80';
            }}
          />
        </div>

        {/* Product Details Column */}
        <div style={{ flex: '1.5', minWidth: '300px' }}>
          <span style={{ fontSize: '13px', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 'bold' }}>{product.category || 'General'}</span>
          <h1 style={{ fontSize: '28px', fontWeight: '700', marginTop: '4px', marginBottom: '12px', lineHeight: '1.2' }}>{product.name}</h1>
          
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '15px', marginBottom: '20px' }}>
            <span style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--text-primary)' }}>
              ${parseFloat(product.price).toFixed(2)}
            </span>
          </div>

          <div style={{ marginBottom: '24px' }}>
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '8px' }}>About this item</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '15px', whiteSpace: 'pre-line', lineHeight: '1.6' }}>
              {product.description || 'No description provided.'}
            </p>
          </div>

          {/* Guarantee Items */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px', borderTop: '1px solid var(--border-color)', paddingTop: '20px', borderBottom: '1px solid var(--border-color)', paddingBottom: '20px' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', fontSize: '12px', color: 'var(--text-secondary)' }}>
              <Truck size={24} style={{ color: 'var(--info)', marginBottom: '6px' }} />
              <span>Free Delivery</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', fontSize: '12px', color: 'var(--text-secondary)' }}>
              <ShieldCheck size={24} style={{ color: 'var(--success)', marginBottom: '6px' }} />
              <span>1 Year Warranty</span>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', fontSize: '12px', color: 'var(--text-secondary)' }}>
              <RefreshCw size={24} style={{ color: 'var(--warning)', marginBottom: '6px' }} />
              <span>30-Day Returns</span>
            </div>
          </div>
        </div>

        {/* Action Panel Column */}
        <div style={{ flex: '0.8', minWidth: '240px', backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: '24px', boxShadow: 'var(--shadow-sm)' }}>
          <div style={{ fontSize: '24px', fontWeight: 'bold', marginBottom: '12px' }}>
            ${(parseFloat(product.price) * quantity).toFixed(2)}
          </div>

          <div style={{ marginBottom: '15px' }}>
            {isOutOfStock ? (
              <span className="badge badge-out-of-stock" style={{ fontSize: '13px' }}>Currently Unavailable</span>
            ) : isLowStock ? (
              <span className="badge badge-low-stock" style={{ fontSize: '13px' }}>Only {product.stock} items left in stock - order soon!</span>
            ) : (
              <span className="badge badge-in-stock" style={{ fontSize: '13px' }}>In Stock</span>
            )}
          </div>

          {!isOutOfStock && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '20px' }}>
              <span style={{ fontSize: '14px', fontWeight: '500' }}>Qty:</span>
              <select
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value))}
                style={{
                  padding: '6px 12px',
                  border: '1px solid var(--border-color)',
                  borderRadius: '4px',
                  fontSize: '14px',
                  backgroundColor: 'var(--bg-secondary)',
                  color: 'var(--text-primary)',
                }}
              >
                {[...Array(Math.min(10, product.stock)).keys()].map(x => (
                  <option key={x + 1} value={x + 1}>{x + 1}</option>
                ))}
              </select>
            </div>
          )}

          <button
            onClick={handleAddToCart}
            disabled={isOutOfStock || adding}
            className={`btn ${added ? 'btn-secondary' : 'btn-primary'}`}
            style={{ width: '100%', padding: '12px', borderRadius: '20px', fontWeight: 'bold', display: 'flex', gap: '8px', justifyContent: 'center' }}
          >
            {adding ? (
              <span>Adding to Cart...</span>
            ) : added ? (
              <>
                <Check size={18} />
                <span>Added to Cart</span>
              </>
            ) : (
              <>
                <ShoppingCart size={18} />
                <span>Add to Cart</span>
              </>
            )}
          </button>
          
          {!user && (
            <p style={{ fontSize: '12px', color: 'var(--text-muted)', textAlign: 'center', marginTop: '12px' }}>
              <Link to="/auth">Sign in</Link> to buy this item.
            </p>
          )}
        </div>

      </div>
      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default ProductDetails;
