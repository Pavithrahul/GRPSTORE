import React, { useState } from 'react';
import './App.css';

function App() {
  const [page, setPage] = useState('home');
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: 'Rice (Basmati)', price: 120, image: 'https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&w=300' },
    { id: 2, name: 'Wheat Flour', price: 80, image: 'https://images.pexels.com/photos/461208/pexels-photo-461208.jpeg?auto=compress&w=300' },
    { id: 3, name: 'Toor Dal', price: 100, image: 'https://images.pexels.com/photos/416656/pexels-photo-416656.jpeg?auto=compress&w=300' },
    { id: 4, name: 'Turmeric Powder', price: 50, image: 'https://images.pexels.com/photos/461382/pexels-photo-461382.jpeg?auto=compress&w=300' },
    { id: 5, name: 'Bath Soap', price: 30, image: 'https://images.pexels.com/photos/162712/eggs-easter-eggs-food-paint-162712.jpeg?auto=compress&w=300' }
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const removeFromCart = (id) => {
    setCart(cart.filter(item => item.id !== id));
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      {/* Navigation */}
      <nav style={{ background: '#059669', color: 'white', padding: '1rem', borderRadius: '8px', marginBottom: '2rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <h1 style={{ margin: 0 }}>GRP Store</h1>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <button onClick={() => setPage('home')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>Home</button>
            <button onClick={() => setPage('products')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>Products</button>
            <button onClick={() => setPage('cart')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>Cart ({cart.length})</button>
            <button onClick={() => setPage('order')} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer' }}>Order</button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main>
        {page === 'home' && (
          <div style={{ textAlign: 'center', padding: '3rem', background: '#f0fdf4', borderRadius: '12px' }}>
            <h2 style={{ color: '#059669', fontSize: '2.5rem', marginBottom: '1rem' }}>Welcome to GRP Store</h2>
            <p style={{ fontSize: '1.2rem', color: '#64748b' }}>Your one-stop shop for fresh groceries delivered to your doorstep!</p>
          </div>
        )}

        {page === 'products' && (
          <div>
            <h2 style={{ textAlign: 'center', marginBottom: '2rem', color: '#1e293b' }}>Our Products</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              {products.map(product => (
                <div key={product.id} style={{ background: 'white', padding: '1.5rem', borderRadius: '12px', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', textAlign: 'center' }}>
                  <img src={product.image} alt={product.name} style={{ width: '100%', height: '150px', objectFit: 'cover', borderRadius: '8px', marginBottom: '1rem' }} />
                  <h3 style={{ margin: '0.5rem 0', color: '#1e293b' }}>{product.name}</h3>
                  <p style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#059669', margin: '1rem 0' }}>₹{product.price}</p>
                  <button 
                    onClick={() => addToCart(product)}
                    style={{ 
                      background: '#059669', 
                      color: 'white', 
                      border: 'none', 
                      padding: '0.5rem 1rem', 
                      borderRadius: '6px', 
                      cursor: 'pointer',
                      width: '100%'
                    }}
                  >
                    Add to Cart
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {page === 'cart' && (
          <div>
            <h2 style={{ color: '#1e293b', marginBottom: '1.5rem' }}>Your Shopping Cart</h2>
            {cart.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>Your cart is empty</p>
            ) : (
              <div>
                {cart.map((item, index) => (
                  <div key={index} style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', background: '#f8fafc', borderRadius: '8px', marginBottom: '0.5rem' }}>
                    <img src={item.image} alt={item.name} style={{ width: '60px', height: '60px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div style={{ flex: 1 }}>
                      <h4 style={{ margin: 0, color: '#1e293b' }}>{item.name}</h4>
                      <p style={{ margin: 0, color: '#64748b' }}>₹{item.price}</p>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.id)}
                      style={{ background: '#ef4444', color: 'white', border: 'none', padding: '0.5rem', borderRadius: '4px', cursor: 'pointer' }}
                    >
                      Remove
                    </button>
                  </div>
                ))}
                <div style={{ textAlign: 'center', padding: '1rem', background: '#f0fdf4', borderRadius: '8px', marginTop: '1rem' }}>
                  <h3 style={{ color: '#059669', margin: 0 }}>Total: ₹{total}</h3>
                </div>
              </div>
            )}
          </div>
        )}

        {page === 'order' && (
          <div>
            <h2 style={{ color: '#1e293b', marginBottom: '1.5rem' }}>Place Your Order</h2>
            {cart.length === 0 ? (
              <p style={{ textAlign: 'center', padding: '2rem', color: '#64748b' }}>Your cart is empty. Add some products first!</p>
            ) : (
              <div>
                <h3 style={{ color: '#374151', marginBottom: '1rem' }}>Order Summary</h3>
                {cart.map((item, index) => (
                  <div key={index} style={{ padding: '0.5rem', background: '#f8fafc', borderRadius: '4px', marginBottom: '0.5rem' }}>
                    {item.name} - ₹{item.price}
                  </div>
                ))}
                <div style={{ marginTop: '1rem', padding: '1rem', background: '#f0fdf4', borderRadius: '8px' }}>
                  <h4 style={{ color: '#059669', margin: '0 0 1rem 0' }}>Total: ₹{total}</h4>
                  <form name="order" method="POST" data-netlify="true" style={{ marginBottom: '1rem' }}>
                    <input type="hidden" name="form-name" value="order" />
                    <div style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Your Name:</label>
                      <input type="text" name="customer_name" required style={{ width: '100%', padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }} />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Phone Number:</label>
                      <input type="tel" name="customer_phone" required style={{ width: '100%', padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px' }} />
                    </div>
                    <div style={{ marginBottom: '1rem' }}>
                      <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 'bold' }}>Address:</label>
                      <textarea name="customer_address" required style={{ width: '100%', padding: '0.5rem', border: '1px solid #ccc', borderRadius: '4px', height: '80px' }}></textarea>
                    </div>
                    <input type="hidden" name="order_contents" value={cart.map(item => `${item.name} - ₹${item.price}`).join(', ')} />
                    <button type="submit" style={{ background: '#059669', color: 'white', border: 'none', padding: '0.75rem 1.5rem', borderRadius: '6px', cursor: 'pointer', marginRight: '1rem' }}>
                      Place Order (Email)
                    </button>
                  </form>
                  <a
                    href={`https://wa.me/919717988351?text=${encodeURIComponent(`Order from GRP Store:\n${cart.map(item => `${item.name} - ₹${item.price}`).join('\n')}\nTotal: ₹${total}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ 
                      display: 'inline-block', 
                      background: '#25d366', 
                      color: 'white', 
                      padding: '0.75rem 1.5rem', 
                      borderRadius: '6px', 
                      textDecoration: 'none', 
                      fontWeight: 'bold' 
                    }}
                  >
                    Send Order via WhatsApp
                  </a>
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

export default App;
