import React, { useState, useEffect } from 'react';
import ProductCard from '../components/ProductCard';
import { Filter } from 'lucide-react';

const Catalog = ({ searchQuery, setSearchQuery }) => {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [sortOption, setSortOption] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCatalog = async () => {
      setLoading(true);
      try {
        let url = `/api/products?`;
        if (searchQuery) url += `search=${encodeURIComponent(searchQuery)}&`;
        if (selectedCategory) url += `category=${encodeURIComponent(selectedCategory)}&`;
        if (sortOption) url += `sort=${encodeURIComponent(sortOption)}&`;

        const response = await fetch(url);
        const data = await response.json();
        if (response.ok) {
          setProducts(data.products);
          setCategories(data.categories);
        }
      } catch (error) {
        console.error('Error fetching catalog:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchCatalog();
  }, [searchQuery, selectedCategory, sortOption]);

  const clearFilters = () => {
    setSelectedCategory('');
    setSortOption('');
    if (setSearchQuery) {
      setSearchQuery('');
    }
  };

  return (
    <div style={{ display: 'flex', gap: '30px', marginTop: '10px', flexWrap: 'wrap' }}>
      
      {/* Sidebar Filters */}
      <aside style={{ flex: '1', minWidth: '220px', maxWidth: '280px' }}>
        <div style={{ backgroundColor: 'var(--bg-secondary)', padding: '20px', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', position: 'sticky', top: '80px' }}>
          <h3 style={{ fontSize: '18px', fontWeight: 'bold', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Filter size={18} />
            Filters
          </h3>

          {/* Category Filter */}
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Departments</h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <button
                onClick={() => setSelectedCategory('')}
                style={{
                  textAlign: 'left',
                  background: 'none',
                  border: 'none',
                  color: selectedCategory === '' ? 'var(--primary)' : 'var(--text-primary)',
                  fontWeight: selectedCategory === '' ? 'bold' : 'normal',
                  fontSize: '14px',
                  cursor: 'pointer',
                }}
              >
                All Departments
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    textAlign: 'left',
                    background: 'none',
                    border: 'none',
                    color: selectedCategory === cat ? 'var(--primary)' : 'var(--text-primary)',
                    fontWeight: selectedCategory === cat ? 'bold' : 'normal',
                    fontSize: '14px',
                    cursor: 'pointer',
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Sort Filter */}
          <div style={{ marginBottom: '24px' }}>
            <h4 style={{ fontSize: '14px', fontWeight: '600', marginBottom: '10px', textTransform: 'uppercase', color: 'var(--text-muted)' }}>Sort By</h4>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value)}
              style={{
                width: '100%',
                padding: '8px',
                border: '1px solid var(--border-color)',
                borderRadius: '4px',
                fontSize: '14px',
                fontFamily: 'var(--font-sans)',
                backgroundColor: 'var(--bg-secondary)',
                color: 'var(--text-primary)',
              }}
            >
              <option value="">Featured</option>
              <option value="price_asc">Price: Low to High</option>
              <option value="price_desc">Price: High to Low</option>
              <option value="name_asc">Name: A to Z</option>
              <option value="name_desc">Name: Z to A</option>
            </select>
          </div>

          <button
            onClick={clearFilters}
            className="btn btn-outline"
            style={{ width: '100%', padding: '8px', fontSize: '13px' }}
          >
            Clear All
          </button>
        </div>
      </aside>

      {/* Main Catalog View */}
      <main style={{ flex: '3', minWidth: '300px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', marginBottom: '15px' }}>
          <h2 style={{ fontSize: '20px', fontWeight: 'bold' }}>
            {searchQuery ? `Results for "${searchQuery}"` : selectedCategory ? selectedCategory : 'All Products'}
          </h2>
          <span style={{ fontSize: '14px', color: 'var(--text-secondary)' }}>
            {products.length} {products.length === 1 ? 'product' : 'products'} found
          </span>
        </div>

        {loading ? (
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '300px', flexDirection: 'column', gap: '10px' }}>
            <div style={{ border: '4px solid var(--border-color)', borderTop: '4px solid var(--primary)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite' }}></div>
            <span>Loading catalog...</span>
          </div>
        ) : products.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--border-radius-md)', border: '1px solid var(--border-color)', width: '100%' }}>
            <h3 style={{ fontSize: '20px', marginBottom: '8px' }}>No products match your search</h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '16px' }}>Try double-checking your spelling or using more general search queries.</p>
            <button onClick={clearFilters} className="btn btn-primary">Go to Catalog Home</button>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default Catalog;
