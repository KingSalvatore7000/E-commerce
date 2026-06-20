import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { Search, ShoppingCart, User, LogOut, Sun, Moon, LayoutDashboard, ShoppingBag } from 'lucide-react';

const Navbar = ({ onSearch }) => {
  const { user, logout, isAdmin } = useAuth();
  const { cartCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [theme, setTheme] = useState(document.documentElement.getAttribute('data-theme') || 'light');
  const navigate = useNavigate();

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (onSearch) {
      onSearch(searchQuery);
    }
    navigate('/');
  };

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <header style={{ backgroundColor: 'var(--bg-nav)', backdropFilter: 'blur(16px) saturate(180%)', borderBottom: '1px solid var(--border-color)', padding: '14px 0', position: 'sticky', top: 0, zIndex: 100, boxShadow: 'var(--shadow-sm)' }}>
      <div style={{ maxWidth: '1400px', margin: '0 auto', padding: '0 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '20px', flexWrap: 'wrap' }}>
        
        {/* Logo */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
          <span style={{ fontSize: '24px', fontWeight: 'bold', color: 'var(--text-light)', letterSpacing: '-0.5px' }}>
            aura<span style={{ color: 'var(--primary)', textShadow: '0 0 10px rgba(139, 92, 246, 0.6)' }}>store</span>
          </span>
        </Link>

        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} style={{ display: 'flex', flex: 1, minWidth: '280px', height: '40px' }}>
          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              flex: 1,
              padding: '0 15px',
              border: '1px solid var(--border-color)',
              borderRight: 'none',
              borderRadius: '6px 0 0 6px',
              fontSize: '15px',
              outline: 'none',
              fontFamily: 'var(--font-sans)',
              backgroundColor: 'rgba(255, 255, 255, 0.04)',
              color: 'var(--text-primary)',
              transition: 'var(--transition-smooth)',
            }}
            onFocus={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.08)';
              e.currentTarget.style.borderColor = 'var(--primary)';
            }}
            onBlur={(e) => {
              e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.04)';
              e.currentTarget.style.borderColor = 'var(--border-color)';
            }}
          />
          <button
            type="submit"
            style={{
              backgroundColor: 'var(--primary)',
              color: 'var(--text-light)',
              border: 'none',
              borderRadius: '0 6px 6px 0',
              padding: '0 18px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transition: 'var(--transition-smooth)',
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'var(--primary-hover)'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'var(--primary)'}
          >
            <Search size={20} />
          </button>
        </form>

        {/* Navigation Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '24px', color: 'var(--text-light)' }}>
          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            style={{ background: 'none', color: 'var(--text-light)', border: 'none', display: 'flex', alignItems: 'center', padding: '4px' }}
            title="Toggle Theme"
          >
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          {/* Admin Dashboard Link */}
          {isAdmin && (
            <Link to="/admin" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--primary)', fontWeight: '600' }} title="Admin Dashboard">
              <LayoutDashboard size={18} />
              <span>Admin</span>
            </Link>
          )}

          {/* Orders (Public User Dashboard) */}
          {user && (
            <Link to="/orders" style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--text-light)' }}>
              <ShoppingBag size={18} />
              <span>Orders</span>
            </Link>
          )}

          {/* User Signin/Signout */}
          {user ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <User size={18} />
                <span style={{ fontWeight: '500' }}>{user.name.split(' ')[0]}</span>
              </div>
              <button
                onClick={logout}
                style={{ background: 'none', color: '#ff4d4d', border: 'none', display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '500' }}
              >
                <LogOut size={16} />
                <span>Sign Out</span>
              </button>
            </div>
          ) : (
            <Link to="/auth" style={{ color: 'var(--text-light)', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <User size={18} />
              <span>Sign In</span>
            </Link>
          )}

          {/* Cart Indicator */}
          <Link
            to="/cart"
            style={{
              display: 'flex',
              alignItems: 'center',
              color: 'var(--text-light)',
              textDecoration: 'none',
              position: 'relative',
              padding: '6px 10px',
              borderRadius: '4px',
              border: '1px solid transparent',
              transition: 'border 0.2s',
            }}
            onMouseOver={(e) => e.currentTarget.style.border = '1px solid var(--text-light)'}
            onMouseOut={(e) => e.currentTarget.style.border = '1px solid transparent'}
          >
            <ShoppingCart size={22} />
            <span
              style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: 'var(--primary)',
                color: '#0f1111',
                borderRadius: '50%',
                padding: '1px 6px',
                fontSize: '11px',
                fontWeight: 'bold',
                minWidth: '18px',
                textAlign: 'center',
                boxShadow: '0 2px 4px rgba(0,0,0,0.3)',
              }}
            >
              {cartCount}
            </span>
            <span style={{ marginLeft: '8px', fontWeight: 'bold' }}>Cart</span>
          </Link>
        </div>

      </div>
    </header>
  );
};

export default Navbar;
