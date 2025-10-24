import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import OrdersPage from './pages/Orders';
import Footer from './components/Footer';

function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [orderId, setOrderId] = useState('');
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('user')); } catch { return null; }
  });
  const [showLogin, setShowLogin] = useState(false);

  const products = [
    { id: 1, name: 'Fresh Vegetables', price: 150, image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&w=300', category: 'Vegetables' },
    { id: 2, name: 'Organic Fruits', price: 200, image: 'https://images.pexels.com/photos/461208/pexels-photo-461208.jpeg?auto=compress&w=300', category: 'Fruits' },
    { id: 3, name: 'Fresh Dairy', price: 80, image: 'https://images.pexels.com/photos/416656/pexels-photo-416656.jpeg?auto=compress&w=300', category: 'Dairy' },
    { id: 4, name: 'Premium Rice', price: 120, image: 'https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&w=300', category: 'Grains' },
    { id: 5, name: 'Fresh Bread', price: 60, image: 'https://images.pexels.com/photos/162712/eggs-easter-eggs-food-paint-162712.jpeg?auto=compress&w=300', category: 'Bakery' },
    { id: 6, name: 'Organic Spices', price: 90, image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&w=300', category: 'Spices' }
  ];

  // Load orders from localStorage
  useEffect(() => {
    const savedOrders = localStorage.getItem('grpstore_orders');
    if (savedOrders) {
      setOrders(JSON.parse(savedOrders));
    }
  }, []);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  const generateOrderId = () => {
    return 'GRP' + Date.now().toString().slice(-6);
  };

  const placeOrder = (customerData) => {
    const newOrderId = generateOrderId();
    const newOrder = {
      id: newOrderId,
      customer: customerData,
      items: [...cart],
      total: total,
      status: 'pending',
      date: new Date().toISOString(),
      tracking: {
        placed: new Date().toISOString(),
        confirmed: null,
        prepared: null,
        out_for_delivery: null,
        delivered: null
      }
    };
    
    const updatedOrders = [...orders, newOrder];
    setOrders(updatedOrders);
    localStorage.setItem('grpstore_orders', JSON.stringify(updatedOrders));
    setOrderId(newOrderId);
    setCart([]);
    setPage('order-success');
  };

  const getOrderStatus = (order) => {
    const statuses = {
      'pending': { text: 'Order Placed', color: '#f59e0b', icon: '📝' },
      'confirmed': { text: 'Confirmed', color: '#3b82f6', icon: '✅' },
      'prepared': { text: 'Preparing', color: '#8b5cf6', icon: '👨‍🍳' },
      'out_for_delivery': { text: 'Out for Delivery', color: '#f97316', icon: '🚚' },
      'delivered': { text: 'Delivered', color: '#10b981', icon: '🎉' }
    };
    return statuses[order.status] || statuses['pending'];
  };

  return (
    <div style={{ fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, sans-serif', background: '#f8fafc', minHeight: '100vh' }}>
      {/* Modern Navigation */}
      <nav style={{ 
        background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', 
        color: 'white', 
        padding: '1rem 0',
        boxShadow: '0 4px 20px rgba(16, 185, 129, 0.15)',
        position: 'sticky',
        top: 0,
        zIndex: 100
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '0 2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ width: '40px', height: '40px', background: 'white', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <span style={{ color: '#10b981', fontSize: '1.5rem', fontWeight: 'bold' }}>G</span>
            </div>
            <h1 style={{ margin: 0, fontSize: '1.8rem', fontWeight: '800' }}>GRP Store</h1>
          </div>
          <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
            <button onClick={() => setPage('home')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '0.5rem 1rem', borderRadius: '8px', transition: 'all 0.3s' }}>Home</button>
            <button onClick={() => setPage('products')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '0.5rem 1rem', borderRadius: '8px', transition: 'all 0.3s' }}>Products</button>
            <button onClick={() => setPage('cart')} style={{ background: 'rgba(255,255,255,0.1)', border: 'none', color: 'white', cursor: 'pointer', padding: '0.5rem 1rem', borderRadius: '8px', transition: 'all 0.3s' }}>
              Cart ({cart.length})
            </button>
            <button onClick={() => setPage('orders')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '0.5rem 1rem', borderRadius: '8px', transition: 'all 0.3s' }}>My Orders</button>
            <button onClick={() => setPage('order')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', padding: '0.5rem 1rem', borderRadius: '8px', transition: 'all 0.3s' }}>Order</button>
            {user ? (
              <span style={{ marginLeft: 12 }}>
                Hello {user.username} {user.isAdmin ? '(admin)' : ''}
                <button onClick={() => { localStorage.removeItem('token'); localStorage.removeItem('user'); setUser(null); window.location.reload(); }} style={{ marginLeft: 8 }}>Logout</button>
              </span>
            ) : (
              <button onClick={() => setShowLogin(true)} style={{ background: 'none', border: '1px solid rgba(255,255,255,0.2)', color: 'white', padding: '0.5rem 1rem', borderRadius: '8px' }}>Login</button>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {page === 'home' && (
        <div style={{ 
          background: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)', 
          padding: '4rem 2rem',
          textAlign: 'center',
          position: 'relative',
          overflow: 'hidden'
        }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto', position: 'relative', zIndex: 2 }}>
            <h1 style={{ 
              fontSize: '4rem', 
              fontWeight: '800', 
              background: 'linear-gradient(135deg, #10b981, #059669)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              marginBottom: '1rem',
              lineHeight: '1.1'
            }}>
              Fresh Groceries<br />Delivered to Your Door
            </h1>
            <p style={{ fontSize: '1.25rem', color: '#64748b', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
              Discover the finest selection of fresh, organic groceries delivered right to your doorstep. Quality you can trust, convenience you'll love.
            </p>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button 
                onClick={() => setPage('products')}
                style={{ 
                  background: 'linear-gradient(135deg, #10b981, #059669)', 
                  color: 'white', 
                  border: 'none', 
                  padding: '1rem 2rem', 
                  borderRadius: '12px', 
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
                  transition: 'all 0.3s'
                }}
              >
                Shop Now
              </button>
              <button 
                onClick={() => setPage('orders')}
                style={{ 
                  background: 'white', 
                  color: '#10b981', 
                  border: '2px solid #10b981', 
                  padding: '1rem 2rem', 
                  borderRadius: '12px', 
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer',
                  transition: 'all 0.3s'
                }}
              >
                Track Orders
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Products Section */}
      {page === 'products' && (
        <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <h2 style={{ fontSize: '3rem', fontWeight: '800', color: '#1e293b', marginBottom: '1rem' }}>Our Products</h2>
            <p style={{ fontSize: '1.2rem', color: '#64748b', maxWidth: '600px', margin: '0 auto' }}>
              Handpicked fresh groceries from trusted local farmers and suppliers
            </p>
          </div>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', 
            gap: '2rem' 
          }}>
            {products.map(product => (
              <div key={product.id} style={{ 
                background: 'white', 
                borderRadius: '20px', 
                padding: '2rem', 
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                transition: 'all 0.3s ease',
                border: '1px solid rgba(16, 185, 129, 0.1)',
                position: 'relative',
                overflow: 'hidden'
              }}>
                <div style={{ 
                  position: 'absolute', 
                  top: 0, 
                  left: 0, 
                  right: 0, 
                  height: '4px', 
                  background: 'linear-gradient(90deg, #10b981, #059669)' 
                }}></div>
                <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    style={{ 
                      width: '100%', 
                      height: '200px', 
                      objectFit: 'cover', 
                      borderRadius: '16px',
                      marginBottom: '1rem'
                    }} 
                  />
                  <div style={{ 
                    background: 'rgba(16, 185, 129, 0.1)', 
                    color: '#10b981', 
                    padding: '0.5rem 1rem', 
                    borderRadius: '20px', 
                    fontSize: '0.9rem',
                    fontWeight: '600',
                    display: 'inline-block',
                    marginBottom: '1rem'
                  }}>
                    {product.category}
                  </div>
                  <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.5rem' }}>
                    {product.name}
                  </h3>
                  <p style={{ fontSize: '2rem', fontWeight: '800', color: '#10b981', marginBottom: '1.5rem' }}>
                    ₹{product.price}
                  </p>
                  <button 
                    onClick={() => addToCart(product)}
                    style={{ 
                      width: '100%', 
                      background: 'linear-gradient(135deg, #10b981, #059669)', 
                      color: 'white', 
                      border: 'none', 
                      padding: '1rem 2rem', 
                      borderRadius: '12px', 
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      transition: 'all 0.3s',
                      boxShadow: '0 4px 15px rgba(16, 185, 129, 0.3)'
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Cart Section */}
      {page === 'cart' && (
        <div style={{ padding: '4rem 2rem', maxWidth: '1200px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1e293b', marginBottom: '2rem', textAlign: 'center' }}>
            Your Shopping Cart
          </h2>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🛒</div>
              <h3 style={{ fontSize: '1.5rem', color: '#64748b', marginBottom: '1rem' }}>Your cart is empty</h3>
              <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Add some fresh groceries to get started!</p>
              <button 
                onClick={() => setPage('products')}
                style={{ 
                  background: 'linear-gradient(135deg, #10b981, #059669)', 
                  color: 'white', 
                  border: 'none', 
                  padding: '1rem 2rem', 
                  borderRadius: '12px', 
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div>
              <div style={{ 
                display: 'grid', 
                gap: '1rem', 
                marginBottom: '2rem' 
              }}>
                {cart.map((item, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'center', 
                    gap: '1rem', 
                    padding: '1.5rem', 
                    background: 'white', 
                    borderRadius: '16px', 
                    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
                    border: '1px solid rgba(16, 185, 129, 0.1)'
                  }}>
                    <img 
                      src={item.image} 
                      alt={item.name} 
                      style={{ 
                        width: '80px', 
                        height: '80px', 
                        objectFit: 'cover', 
                        borderRadius: '12px' 
                      }} 
                    />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ fontSize: '1.2rem', fontWeight: '600', color: '#1e293b', marginBottom: '0.5rem' }}>
                        {item.name}
                      </h4>
                      <p style={{ color: '#64748b', fontSize: '1rem' }}>
                        {item.category}
                      </p>
                    </div>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: '1.5rem', fontWeight: '700', color: '#10b981', marginBottom: '0.5rem' }}>
                        ₹{item.price}
                      </p>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        style={{ 
                          background: '#ef4444', 
                          color: 'white', 
                          border: 'none', 
                          padding: '0.5rem 1rem', 
                          borderRadius: '8px', 
                          cursor: 'pointer',
                          fontSize: '0.9rem',
                          fontWeight: '500'
                        }}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ 
                background: 'linear-gradient(135deg, #f0fdf4, #dcfce7)', 
                padding: '2rem', 
                borderRadius: '20px', 
                textAlign: 'center',
                border: '2px solid #10b981'
              }}>
                <h3 style={{ fontSize: '2rem', fontWeight: '800', color: '#10b981', marginBottom: '1rem' }}>
                  Total: ₹{total}
                </h3>
                <p style={{ color: '#64748b', marginBottom: '1.5rem' }}>
                  {cart.length} item{cart.length > 1 ? 's' : ''} in your cart
                </p>
                <button 
                  onClick={() => setPage('order')}
                  style={{ 
                    background: 'linear-gradient(135deg, #10b981, #059669)', 
                    color: 'white', 
                    border: 'none', 
                    padding: '1rem 2rem', 
                    borderRadius: '12px', 
                    fontSize: '1.1rem',
                    fontWeight: '600',
                    cursor: 'pointer',
                    boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)'
                  }}
                >
                  Proceed to Order
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Order Section */}
      {page === 'order' && (
        <div style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto' }}>
          <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#1e293b', marginBottom: '2rem', textAlign: 'center' }}>
            Place Your Order
          </h2>
          {cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '4rem', background: 'white', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
              <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>📝</div>
              <h3 style={{ fontSize: '1.5rem', color: '#64748b', marginBottom: '1rem' }}>Your cart is empty</h3>
              <p style={{ color: '#94a3b8', marginBottom: '2rem' }}>Add some products to your cart first!</p>
              <button 
                onClick={() => setPage('products')}
                style={{ 
                  background: 'linear-gradient(135deg, #10b981, #059669)', 
                  color: 'white', 
                  border: 'none', 
                  padding: '1rem 2rem', 
                  borderRadius: '12px', 
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Browse Products
              </button>
            </div>
          ) : (
            <div>
              <div style={{ 
                background: 'white', 
                padding: '2rem', 
                borderRadius: '20px', 
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                marginBottom: '2rem'
              }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '1rem' }}>
                  Order Summary
                </h3>
                {cart.map((item, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    justifyContent: 'space-between', 
                    alignItems: 'center',
                    padding: '1rem', 
                    background: '#f8fafc', 
                    borderRadius: '12px', 
                    marginBottom: '0.5rem' 
                  }}>
                    <span style={{ color: '#374151', fontWeight: '500' }}>{item.name}</span>
                    <span style={{ color: '#10b981', fontWeight: '700' }}>₹{item.price}</span>
                  </div>
                ))}
                <div style={{ 
                  borderTop: '2px solid #e2e8f0', 
                  paddingTop: '1rem', 
                  marginTop: '1rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center'
                }}>
                  <span style={{ fontSize: '1.2rem', fontWeight: '700', color: '#1e293b' }}>Total:</span>
                  <span style={{ fontSize: '1.5rem', fontWeight: '800', color: '#10b981' }}>₹{total}</span>
                </div>
              </div>

              <div style={{ 
                background: 'white', 
                padding: '2rem', 
                borderRadius: '20px', 
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)',
                marginBottom: '2rem'
              }}>
                <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '1.5rem' }}>
                  Delivery Information
                </h3>
                <form onSubmit={(e) => {
                  e.preventDefault();
                  const formData = new FormData(e.target);
                  const customerData = {
                    name: formData.get('customer_name'),
                    phone: formData.get('customer_phone'),
                    address: formData.get('customer_address')
                  };
                  placeOrder(customerData);
                }}>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#374151' }}>
                      Your Name *
                    </label>
                    <input 
                      type="text" 
                      name="customer_name" 
                      required 
                      style={{ 
                        width: '100%', 
                        padding: '1rem', 
                        border: '2px solid #e2e8f0', 
                        borderRadius: '12px', 
                        fontSize: '1rem',
                        transition: 'border-color 0.3s'
                      }} 
                    />
                  </div>
                  <div style={{ marginBottom: '1.5rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#374151' }}>
                      Phone Number *
                    </label>
                    <input 
                      type="tel" 
                      name="customer_phone" 
                      required 
                      style={{ 
                        width: '100%', 
                        padding: '1rem', 
                        border: '2px solid #e2e8f0', 
                        borderRadius: '12px', 
                        fontSize: '1rem',
                        transition: 'border-color 0.3s'
                      }} 
                    />
                  </div>
                  <div style={{ marginBottom: '2rem' }}>
                    <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '600', color: '#374151' }}>
                      Delivery Address *
                    </label>
                    <textarea 
                      name="customer_address" 
                      required 
                      rows="4"
                      style={{ 
                        width: '100%', 
                        padding: '1rem', 
                        border: '2px solid #e2e8f0', 
                        borderRadius: '12px', 
                        fontSize: '1rem',
                        resize: 'vertical',
                        transition: 'border-color 0.3s'
                      }}
                    ></textarea>
                  </div>
                  <button 
                    type="submit" 
                    style={{ 
                      width: '100%', 
                      background: 'linear-gradient(135deg, #10b981, #059669)', 
                      color: 'white', 
                      border: 'none', 
                      padding: '1rem 2rem', 
                      borderRadius: '12px', 
                      fontSize: '1.1rem',
                      fontWeight: '600',
                      cursor: 'pointer',
                      boxShadow: '0 8px 25px rgba(16, 185, 129, 0.3)',
                      marginBottom: '1rem'
                    }}
                  >
                    Place Order
                  </button>
                </form>
                <a
                  href={`https://wa.me/919717988351?text=${encodeURIComponent(`Order from GRP Store:\n${cart.map(item => `${item.name} - ₹${item.price}`).join('\n')}\nTotal: ₹${total}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ 
                    display: 'block',
                    width: '100%',
                    background: '#25d366', 
                    color: 'white', 
                    padding: '1rem 2rem', 
                    borderRadius: '12px', 
                    textDecoration: 'none', 
                    fontWeight: '600',
                    textAlign: 'center',
                    fontSize: '1.1rem',
                    boxShadow: '0 8px 25px rgba(37, 211, 102, 0.3)',
                    transition: 'all 0.3s'
                  }}
                >
                  Send Order via WhatsApp
                </a>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Order Success */}
      {page === 'order-success' && (
        <div style={{ padding: '4rem 2rem', maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <div style={{ background: 'white', padding: '3rem', borderRadius: '20px', boxShadow: '0 10px 30px rgba(0,0,0,0.1)' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎉</div>
            <h2 style={{ fontSize: '2.5rem', fontWeight: '800', color: '#10b981', marginBottom: '1rem' }}>
              Order Placed Successfully!
            </h2>
            <p style={{ fontSize: '1.2rem', color: '#64748b', marginBottom: '2rem' }}>
              Your order has been placed and will be processed shortly.
            </p>
            <div style={{ 
              background: '#f0fdf4', 
              padding: '1.5rem', 
              borderRadius: '12px', 
              marginBottom: '2rem',
              border: '2px solid #10b981'
            }}>
              <h3 style={{ fontSize: '1.5rem', fontWeight: '700', color: '#1e293b', marginBottom: '0.5rem' }}>
                Order ID: {orderId}
              </h3>
              <p style={{ color: '#64748b' }}>
                Save this ID to track your order
              </p>
            </div>
            <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
              <button 
                onClick={() => setPage('orders')}
                style={{ 
                  background: 'linear-gradient(135deg, #10b981, #059669)', 
                  color: 'white', 
                  border: 'none', 
                  padding: '1rem 2rem', 
                  borderRadius: '12px', 
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Track Order
              </button>
              <button 
                onClick={() => setPage('home')}
                style={{ 
                  background: 'white', 
                  color: '#10b981', 
                  border: '2px solid #10b981', 
                  padding: '1rem 2rem', 
                  borderRadius: '12px', 
                  fontSize: '1.1rem',
                  fontWeight: '600',
                  cursor: 'pointer'
                }}
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Orders Tracking */}
      {page === 'orders' && (
        <OrdersPage token={localStorage.getItem('token')} />
      )}

      {showLogin && (
        <Login onLogin={(u) => { setUser(u); setShowLogin(false); }} onClose={() => setShowLogin(false)} />
      )}

      <Footer />

      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(180deg); }
        }
        button:hover {
          transform: translateY(-2px);
        }
        input:focus, textarea:focus {
          border-color: #10b981 !important;
          outline: none;
        }
        @media (max-width: 768px) {
          nav div {
            flex-direction: column;
            gap: 1rem;
          }
          .hero h1 {
            font-size: 2.5rem !important;
          }
          .products-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}

export default App;