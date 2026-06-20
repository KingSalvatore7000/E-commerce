import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, Check } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { user } = useAuth();
  const [added, setAdded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleAddToCart = async (e) => {
    e.preventDefault(); // Prevent navigating to product detail view
    if (!user) {
      setError('Please sign in first');
      setTimeout(() => setError(''), 3000);
      return;
    }

    setLoading(true);
    try {
      await addToCart(product.id, 1);
      setAdded(true);
      setTimeout(() => setAdded(false), 2000);
    } catch (err) {
      setError(err.message || 'Failed to add item');
      setTimeout(() => setError(''), 4000);
    } finally {
      setLoading(false);
    }
  };

  const isLowStock = product.stock > 0 && product.stock < 5;
  const isOutOfStock = product.stock === 0;

  return (
    <div className="product-card">
      <Link to={`/product/${product.id}`} style={{ textDecoration: 'none', color: 'inherit', display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div className="product-card-image-wrapper">
          <img
            src={product.image_url || 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80'}
            alt={product.name}
            className="product-card-image"
            onError={(e) => {
              e.target.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80';
            }}
          />
        </div>
        
        <div className="product-card-info">
          <span className="product-card-category">{product.category || 'General'}</span>
          <h3 className="product-card-title">{product.name}</h3>
          
          <div style={{ margin: '8px 0' }}>
            {isOutOfStock ? (
              <span className="badge badge-out-of-stock">Out of Stock</span>
            ) : isLowStock ? (
              <span className="badge badge-low-stock">Only {product.stock} left in stock!</span>
            ) : (
              <span className="badge badge-in-stock">In Stock</span>
            )}
          </div>

          <div className="product-card-price-row">
            <span className="product-price">
              <span className="product-price-currency">$</span>
              {parseFloat(product.price).toFixed(2)}
            </span>

            <button
              onClick={handleAddToCart}
              disabled={isOutOfStock || loading}
              className={`btn ${added ? 'btn-secondary' : 'btn-primary'}`}
              style={{
                padding: '6px 12px',
                fontSize: '12px',
                borderRadius: '20px',
                minWidth: '100px',
                boxShadow: 'var(--shadow-sm)',
              }}
            >
              {loading ? (
                <span>Adding...</span>
              ) : added ? (
                <>
                  <Check size={14} />
                  <span>Added</span>
                </>
              ) : (
                <>
                  <ShoppingCart size={14} />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
          </div>
          
          {error && (
            <div style={{ color: 'var(--error)', fontSize: '11px', fontWeight: '500', marginTop: '8px', textAlign: 'center' }}>
              {error}
            </div>
          )}
        </div>
      </Link>
    </div>
  );
};

export default ProductCard;
