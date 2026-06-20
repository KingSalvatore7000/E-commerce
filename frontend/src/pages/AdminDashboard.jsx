import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { LayoutDashboard, ShoppingBag, Plus, Trash2, Edit3, DollarSign, Users, AlertTriangle } from 'lucide-react';

const AdminDashboard = () => {
  const { token } = useAuth();
  
  const [activeTab, setActiveTab] = useState('stats');
  const [stats, setStats] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  
  const [loading, setLoading] = useState(true);
  
  // Modal states
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [stock, setStock] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [category, setCategory] = useState('');

  const fetchStats = async () => {
    try {
      const response = await fetch('/api/orders/admin/stats', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) setStats(data);
    } catch (e) {
      console.error('Stats load error', e);
    }
  };

  const fetchProducts = async () => {
    try {
      const response = await fetch('/api/products');
      const data = await response.json();
      if (response.ok) setProducts(data.products);
    } catch (e) {
      console.error('Products load error', e);
    }
  };

  const fetchOrders = async () => {
    try {
      const response = await fetch('/api/orders/all', {
        headers: { 'Authorization': `Bearer ${token}` }
      });
      const data = await response.json();
      if (response.ok) setOrders(data);
    } catch (e) {
      console.error('Orders load error', e);
    }
  };

  const loadData = async () => {
    setLoading(true);
    await Promise.all([fetchStats(), fetchProducts(), fetchOrders()]);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, [token]);

  const handleOpenAddModal = () => {
    setEditingProduct(null);
    setName('');
    setDescription('');
    setPrice('');
    setStock('');
    setImageUrl('');
    setCategory('');
    setShowModal(true);
  };

  const handleOpenEditModal = (product) => {
    setEditingProduct(product);
    setName(product.name);
    setDescription(product.description || '');
    setPrice(product.price);
    setStock(product.stock);
    setImageUrl(product.image_url || '');
    setCategory(product.category || '');
    setShowModal(true);
  };

  const handleSaveProduct = async (e) => {
    e.preventDefault();
    const payload = { name, description, price: parseFloat(price), stock: parseInt(stock), image_url: imageUrl, category };
    const method = editingProduct ? 'PUT' : 'POST';
    const url = editingProduct ? `/api/products/${editingProduct.id}` : '/api/products';

    try {
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setShowModal(false);
        await loadData();
      } else {
        const data = await response.json();
        alert(data.message || 'Failed to save product');
      }
    } catch (error) {
      console.error('Save product error', error);
      alert('Server error saving product');
    }
  };

  const handleDeleteProduct = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;

    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });

      if (response.ok) {
        await loadData();
      } else {
        alert('Failed to delete product');
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      const response = await fetch(`/api/orders/${orderId}/status`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ status: newStatus }),
      });

      if (response.ok) {
        await loadData();
      } else {
        alert('Failed to update status');
      }
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px', flexDirection: 'column', gap: '10px' }}>
        <div style={{ border: '4px solid var(--border-color)', borderTop: '4px solid var(--primary)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite' }}></div>
        <span>Loading Admin Panel...</span>
      </div>
    );
  }

  return (
    <div style={{ marginTop: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px', marginBottom: '24px' }}>
        <h1 style={{ fontSize: '26px', fontWeight: 'bold' }}>Admin Dashboard</h1>
        <div style={{ display: 'flex', gap: '12px' }}>
          <button
            onClick={() => setActiveTab('stats')}
            className={`btn ${activeTab === 'stats' ? 'btn-primary' : 'btn-outline'}`}
            style={{ borderRadius: '20px' }}
          >
            <LayoutDashboard size={16} />
            <span>Catalog & Stats</span>
          </button>
          <button
            onClick={() => setActiveTab('orders')}
            className={`btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-outline'}`}
            style={{ borderRadius: '20px' }}
          >
            <ShoppingBag size={16} />
            <span>Customer Orders ({orders.length})</span>
          </button>
        </div>
      </div>

      {activeTab === 'stats' ? (
        <div>
          {/* Stats Cards Row */}
          {stats && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '20px', marginBottom: '30px' }}>
              <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ backgroundColor: '#eef8ff', color: 'var(--info)', padding: '12px', borderRadius: '50%', display: 'flex' }}>
                  <ShoppingBag size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'block', fontWeight: '500' }}>Total Orders</span>
                  <span style={{ fontSize: '22px', fontWeight: 'bold' }}>{stats.totalOrders}</span>
                </div>
              </div>

              <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ backgroundColor: 'var(--success-bg)', color: 'var(--success)', padding: '12px', borderRadius: '50%', display: 'flex' }}>
                  <DollarSign size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'block', fontWeight: '500' }}>Total Sales</span>
                  <span style={{ fontSize: '22px', fontWeight: 'bold' }}>${stats.totalSales}</span>
                </div>
              </div>

              <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ backgroundColor: 'var(--primary-light)', color: 'var(--primary)', padding: '12px', borderRadius: '50%', display: 'flex' }}>
                  <Users size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '13px', color: 'var(--text-muted)', display: 'block', fontWeight: '500' }}>Active Users</span>
                  <span style={{ fontSize: '22px', fontWeight: 'bold' }}>{stats.totalUsers}</span>
                </div>
              </div>

              <div style={{ backgroundColor: 'var(--warning-bg)', color: 'var(--warning)', padding: '20px', borderRadius: 'var(--border-radius-lg)', border: '1px solid rgba(196, 85, 0, 0.2)', display: 'flex', alignItems: 'center', gap: '15px' }}>
                <div style={{ backgroundColor: '#fff0e5', padding: '12px', borderRadius: '50%', display: 'flex' }}>
                  <AlertTriangle size={24} />
                </div>
                <div>
                  <span style={{ fontSize: '13px', color: 'var(--warning)', display: 'block', fontWeight: '600' }}>Low Stock Items</span>
                  <span style={{ fontSize: '22px', fontWeight: 'bold' }}>{stats.lowStockProducts}</span>
                </div>
              </div>
            </div>
          )}

          {/* Product Manager section */}
          <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: '24px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', marginBottom: '20px', flexWrap: 'wrap', gap: '10px' }}>
              <h2 style={{ fontSize: '18px', fontWeight: '700' }}>Inventory Products</h2>
              <button onClick={handleOpenAddModal} className="btn btn-primary" style={{ padding: '8px 16px', borderRadius: '20px', fontSize: '13px', fontWeight: 'bold' }}>
                <Plus size={16} />
                <span>Add Product</span>
              </button>
            </div>

            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px', minWidth: '600px' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '12px 8px' }}>Image</th>
                    <th style={{ padding: '12px 8px' }}>Product Details</th>
                    <th style={{ padding: '12px 8px' }}>Department</th>
                    <th style={{ padding: '12px 8px' }}>Price</th>
                    <th style={{ padding: '12px 8px' }}>Stock</th>
                    <th style={{ padding: '12px 8px', textAlign: 'right' }}>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((p) => (
                    <tr key={p.id} style={{ borderBottom: '1px solid var(--border-color)', verticalAlign: 'middle' }}>
                      <td style={{ padding: '12px 8px' }}>
                        <img
                          src={p.image_url}
                          alt={p.name}
                          style={{ width: '40px', height: '40px', objectFit: 'contain', border: '1px solid var(--border-color)', borderRadius: '4px', backgroundColor: '#fff' }}
                          onError={(e) => {
                            e.target.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80';
                          }}
                        />
                      </td>
                      <td style={{ padding: '12px 8px', fontWeight: '600', maxWidth: '280px', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }} title={p.name}>
                        {p.name}
                      </td>
                      <td style={{ padding: '12px 8px', color: 'var(--text-secondary)' }}>{p.category || 'General'}</td>
                      <td style={{ padding: '12px 8px', fontWeight: 'bold' }}>${parseFloat(p.price).toFixed(2)}</td>
                      <td style={{ padding: '12px 8px' }}>
                        <span className={`badge ${p.stock === 0 ? 'badge-out-of-stock' : p.stock < 5 ? 'badge-low-stock' : 'badge-in-stock'}`}>
                          {p.stock} units
                        </span>
                      </td>
                      <td style={{ padding: '12px 8px', textAlign: 'right' }}>
                        <div style={{ display: 'inline-flex', gap: '8px' }}>
                          <button
                            onClick={() => handleOpenEditModal(p)}
                            style={{ background: 'none', color: 'var(--info)', border: 'none', padding: '4px', cursor: 'pointer' }}
                            title="Edit Product"
                          >
                            <Edit3 size={16} />
                          </button>
                          <button
                            onClick={() => handleDeleteProduct(p.id)}
                            style={{ background: 'none', color: 'var(--error)', border: 'none', padding: '4px', cursor: 'pointer' }}
                            title="Delete Product"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      ) : (
        /* Orders Management Tab */
        <div style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', padding: '24px' }}>
          <h2 style={{ fontSize: '18px', fontWeight: '700', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px', marginBottom: '20px' }}>Customer Transactions</h2>

          {orders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px 0', color: 'var(--text-muted)' }}>
              No client orders placed yet.
            </div>
          ) : (
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '14px', minWidth: '750px' }}>
                <thead>
                  <tr style={{ borderBottom: '2px solid var(--border-color)', color: 'var(--text-secondary)' }}>
                    <th style={{ padding: '12px 8px' }}>Order ID</th>
                    <th style={{ padding: '12px 8px' }}>Customer</th>
                    <th style={{ padding: '12px 8px' }}>Date Placed</th>
                    <th style={{ padding: '12px 8px' }}>Shipping Address</th>
                    <th style={{ padding: '12px 8px' }}>Total Price</th>
                    <th style={{ padding: '12px 8px' }}>Status</th>
                    <th style={{ padding: '12px 8px', textAlign: 'right' }}>Modify Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '12px 8px', fontWeight: 'bold' }}>#{o.id}</td>
                      <td style={{ padding: '12px 8px' }}>
                        <div style={{ fontWeight: '500' }}>{o.User ? o.User.name : 'Unknown'}</div>
                        <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>{o.User ? o.User.email : ''}</div>
                      </td>
                      <td style={{ padding: '12px 8px' }}>{new Date(o.createdAt).toLocaleDateString()}</td>
                      <td style={{ padding: '12px 8px', maxWidth: '180px', textOverflow: 'ellipsis', overflow: 'hidden', whiteSpace: 'nowrap' }} title={o.shippingAddress}>
                        {o.shippingAddress}
                      </td>
                      <td style={{ padding: '12px 8px', fontWeight: '700' }}>${parseFloat(o.totalAmount).toFixed(2)}</td>
                      <td style={{ padding: '12px 8px' }}>
                        <span className={`badge status-${o.status}`}>{o.status}</span>
                      </td>
                      <td style={{ padding: '12px 8px', textAlign: 'right' }}>
                        <select
                          value={o.status}
                          onChange={(e) => handleUpdateOrderStatus(o.id, e.target.value)}
                          style={{
                            padding: '4px 8px',
                            border: '1px solid var(--border-color)',
                            borderRadius: '4px',
                            backgroundColor: 'var(--bg-secondary)',
                            color: 'var(--text-primary)',
                            fontSize: '13px',
                          }}
                        >
                          <option value="pending">Pending</option>
                          <option value="processing">Processing</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}

      {/* Modal Overlay for Add/Edit Product */}
      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3 className="modal-title">{editingProduct ? 'Edit Product details' : 'Add New Inventory Product'}</h3>
              <button onClick={() => setShowModal(false)} className="modal-close-btn">&times;</button>
            </div>
            
            <form onSubmit={handleSaveProduct}>
              <div className="form-group">
                <label className="form-label">Product Name *</label>
                <input
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Category / Department</label>
                <input
                  type="text"
                  className="form-input"
                  value={category}
                  placeholder="e.g. Electronics, Books, Apparel"
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>

              <div style={{ display: 'flex', gap: '15px' }}>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Price ($) *</label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    className="form-input"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                    required
                  />
                </div>
                <div className="form-group" style={{ flex: 1 }}>
                  <label className="form-label">Stock Units *</label>
                  <input
                    type="number"
                    min="0"
                    className="form-input"
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Image URL</label>
                <input
                  type="url"
                  className="form-input"
                  placeholder="https://example.com/image.jpg"
                  value={imageUrl}
                  onChange={(e) => setImageUrl(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Description</label>
                <textarea
                  className="form-input"
                  rows="3"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  style={{ resize: 'vertical' }}
                />
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '12px', marginTop: '20px' }}>
                <button type="button" onClick={() => setShowModal(false)} className="btn btn-outline">Cancel</button>
                <button type="submit" className="btn btn-primary">Save Product</button>
              </div>
            </form>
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

export default AdminDashboard;
