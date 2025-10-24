import React, { useEffect, useState } from 'react';
import { fetchOrders, updateOrderStatus } from '../services/api';

export default function Orders({ token }) {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);

  async function load() {
    if (!token) return;
    try {
      const data = await fetchOrders(token);
      setOrders(data);
    } catch (err) {
      setError(err.message);
    }
  }

  useEffect(() => {
    load();
    const t = setInterval(load, 15000);
    return () => clearInterval(t);
  }, [token]);

  async function onUpdate(orderId, status) {
    try {
      await updateOrderStatus(token, orderId, status);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (!token) return <div style={{ padding: '2rem' }}>Please log in to see your orders.</div>;

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Orders</h1>
      {error && <div style={{ color: 'red' }}>{error}</div>}
      {orders.length === 0 && <div>No orders</div>}
      <ul>
        {orders.map(o => (
          <li key={o.id} style={{ marginBottom: 12, padding: 12, background: 'white', borderRadius: 8 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <div>Order #{o.id} — {o.status}</div>
              <div>
                <button onClick={() => onUpdate(o.id, 'processing')} style={{ marginRight: 6 }}>Processing</button>
                <button onClick={() => onUpdate(o.id, 'shipped')} style={{ marginRight: 6 }}>Shipped</button>
                <button onClick={() => onUpdate(o.id, 'delivered')}>Delivered</button>
              </div>
            </div>
            <div style={{ marginTop: 8 }}>Items: {Array.isArray(o.items) ? o.items.map(i => `${i.name} x${i.qty}`).join(', ') : JSON.stringify(o.items)}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
