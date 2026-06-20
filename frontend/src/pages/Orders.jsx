import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Phone, Package, DollarSign } from 'lucide-react';

const Orders = () => {
  const { token } = useAuth();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await fetch('/api/orders', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });
        const data = await response.json();
        if (response.ok) {
          setOrders(data);
        }
      } catch (error) {
        console.error('Error fetching orders:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, [token]);

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric', hour: '2-digit', minute: '2-digit' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getStatusStepIndex = (status) => {
    const steps = ['pending', 'processing', 'shipped', 'delivered'];
    return steps.indexOf(status);
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '400px', flexDirection: 'column', gap: '10px' }}>
        <div style={{ border: '4px solid var(--border-color)', borderTop: '4px solid var(--primary)', borderRadius: '50%', width: '40px', height: '40px', animation: 'spin 1s linear infinite' }}></div>
        <span>Loading your orders...</span>
      </div>
    );
  }

  return (
    <div style={{ marginTop: '10px' }}>
      <h1 className="section-title">Your Orders</h1>

      {orders.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: 'var(--bg-secondary)', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--border-color)' }}>
          <Package size={64} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
          <h2 style={{ fontSize: '22px', marginBottom: '8px' }}>No Orders Found</h2>
          <p style={{ color: 'var(--text-secondary)', marginBottom: '24px' }}>You haven't placed any orders yet.</p>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
          {orders.map((order) => {
            const currentStep = getStatusStepIndex(order.status);
            const isCancelled = order.status === 'cancelled';

            return (
              <div key={order.id} style={{ backgroundColor: 'var(--bg-secondary)', border: '1px solid var(--border-color)', borderRadius: 'var(--border-radius-lg)', overflow: 'hidden', boxShadow: 'var(--shadow-sm)' }}>
                
                {/* Order Top Bar Info */}
                <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '15px', padding: '16px 24px', backgroundColor: 'var(--bg-primary)', borderBottom: '1px solid var(--border-color)', fontSize: '14px', color: 'var(--text-secondary)' }}>
                  <div>
                    <span style={{ textTransform: 'uppercase', fontSize: '12px', fontWeight: '600', display: 'block', color: 'var(--text-muted)' }}>Order Placed</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '500', color: 'var(--text-primary)' }}>
                      <Calendar size={14} />
                      {formatDate(order.createdAt)}
                    </span>
                  </div>
                  <div>
                    <span style={{ textTransform: 'uppercase', fontSize: '12px', fontWeight: '600', display: 'block', color: 'var(--text-muted)' }}>Total Amount</span>
                    <span style={{ display: 'flex', alignItems: 'center', fontWeight: '700', color: 'var(--text-primary)' }}>
                      <DollarSign size={14} />
                      {parseFloat(order.totalAmount).toFixed(2)}
                    </span>
                  </div>
                  <div>
                    <span style={{ textTransform: 'uppercase', fontSize: '12px', fontWeight: '600', display: 'block', color: 'var(--text-muted)' }}>Ship To</span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px', fontWeight: '500', color: 'var(--text-primary)' }} title={order.shippingAddress}>
                      <MapPin size={14} />
                      <span style={{ display: 'inline-block', maxWidth: '180px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {order.shippingAddress}
                      </span>
                    </span>
                  </div>
                  <div>
                    <span style={{ textTransform: 'uppercase', fontSize: '12px', fontWeight: '600', display: 'block', color: 'var(--text-muted)' }}>Order ID</span>
                    <span style={{ fontWeight: '500', color: 'var(--text-primary)' }}>#{order.id}</span>
                  </div>
                </div>

                <div style={{ padding: '24px' }}>
                  {/* Status Timeline */}
                  {!isCancelled ? (
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative', marginBottom: '35px', padding: '0 10px', flexWrap: 'wrap', gap: '20px' }}>
                      {/* Timeline connection bar */}
                      <div style={{ position: 'absolute', top: '15px', left: '4%', right: '4%', height: '4px', backgroundColor: 'var(--border-color)', zIndex: 1, width: '92%' }}></div>
                      <div style={{ position: 'absolute', top: '15px', left: '4%', width: `${Math.max(0, currentStep) * 30.6}%`, height: '4px', backgroundColor: 'var(--primary)', zIndex: 2, transition: 'width 0.4s ease' }}></div>

                      {['Ordered', 'Processing', 'Shipped', 'Delivered'].map((label, index) => {
                        const active = index <= currentStep;
                        return (
                          <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative', zIndex: 3, flex: '1', minWidth: '80px' }}>
                            <div style={{
                              width: '32px',
                              height: '32px',
                              borderRadius: '50%',
                              backgroundColor: active ? 'var(--primary)' : 'var(--bg-secondary)',
                              border: `3px solid ${active ? 'var(--primary)' : 'var(--border-color)'}`,
                              color: active ? '#0f1111' : 'var(--text-muted)',
                              fontWeight: 'bold',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              fontSize: '13px',
                              marginBottom: '6px',
                              boxShadow: 'var(--shadow-sm)'
                            }}>
                              {index + 1}
                            </div>
                            <span style={{ fontSize: '12px', fontWeight: active ? '600' : 'normal', color: active ? 'var(--text-primary)' : 'var(--text-muted)', textAlign: 'center' }}>
                              {label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div style={{ backgroundColor: 'var(--error-bg)', color: 'var(--error)', padding: '12px 24px', borderRadius: 'var(--border-radius-md)', marginBottom: '24px', fontWeight: '600', display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <Package size={18} />
                      This order was cancelled.
                    </div>
                  )}

                  {/* Order Items List */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                    {order.OrderItems && order.OrderItems.map((item) => {
                      if (!item.Product) return null;
                      return (
                        <div key={item.id} style={{ display: 'flex', alignItems: 'center', gap: '15px', borderBottom: '1px solid var(--border-color)', paddingBottom: '12px' }}>
                          <img
                            src={item.Product.image_url}
                            alt={item.Product.name}
                            style={{ width: '60px', height: '60px', objectFit: 'contain', border: '1px solid var(--border-color)', borderRadius: '4px', backgroundColor: '#fff' }}
                            onError={(e) => {
                              e.target.src = 'https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&w=600&q=80';
                            }}
                          />
                          <div style={{ flex: 1 }}>
                            <h4 style={{ fontSize: '15px', fontWeight: '600' }}>{item.Product.name}</h4>
                            <div style={{ fontSize: '13px', color: 'var(--text-secondary)', display: 'flex', gap: '15px', marginTop: '4px' }}>
                              <span>Quantity: {item.quantity}</span>
                              <span>Price Paid: ${parseFloat(item.price).toFixed(2)}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '15px', fontSize: '13px', color: 'var(--text-secondary)', gap: '20px', flexWrap: 'wrap' }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Phone size={13} /> {order.contactPhone}</span>
                    <span>Status: <span className={`badge status-${order.status}`}>{order.status}</span></span>
                  </div>

                </div>

              </div>
            );
          })}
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

export default Orders;
