import React from 'react';

export default function Footer() {
  return (
    <footer style={{ 
      background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)', 
      color: 'white', 
      padding: '3rem 2rem 2rem',
      marginTop: '4rem'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <div style={{ width: '40px', height: '40px', background: '#10b981', borderRadius: '8px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <span style={{ color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}>G</span>
          </div>
          <h3 style={{ fontSize: '1.5rem', fontWeight: '800', margin: 0 }}>GRP Store</h3>
        </div>
        <p style={{ color: '#94a3b8', marginBottom: '2rem', maxWidth: '600px', margin: '0 auto 2rem' }}>
          Fresh groceries delivered to your doorstep. Quality you can trust, convenience you'll love.
        </p>
        <div style={{ marginBottom: '1rem', color: '#cbd5e1' }}>
          <div>Shop address: 42 Marundeeswarar Shopping Complex, East Coast Road, Kamaraj Nagar, Thiruvanmiyur, Chennai, Tamil Nadu 600041</div>
          <div>Contact: Pavithra — 8056645757</div>
        </div>
        <div style={{ borderTop: '1px solid #475569', paddingTop: '2rem', color: '#94a3b8' }}>
          <p style={{ margin: 0 }}>© 2024 GRP Store. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
