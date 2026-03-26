import React from 'react';

export default function Header() {
  return (
    <>
      <div style={{ height: 5, background: 'linear-gradient(90deg, #FF6B00 33%, #fff 33%, #fff 66%, #138808 66%)' }} />
      <header style={{
        background: 'linear-gradient(135deg, #FF6B00 0%, #FF8C38 40%, #138808 100%)',
        padding: 0, position: 'relative', overflow: 'hidden'
      }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', padding: '28px 24px', display: 'flex', alignItems: 'center', gap: 20 }}>
          <div style={{
            width: 56, height: 56, background: 'rgba(255,255,255,0.2)', borderRadius: 14,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 28, border: '1px solid rgba(255,255,255,0.3)'
          }}>🏛️</div>
          <div>
            <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: '2rem', fontWeight: 900, color: 'white', lineHeight: 1.1, textShadow: '0 2px 8px rgba(0,0,0,0.2)' }}>
              PolicyExplain
            </h1>
            <p style={{ color: 'rgba(255,255,255,0.88)', fontSize: '0.95rem', marginTop: 4 }}>
              Government Schemes Made Simple — in Your Language
            </p>
          </div>
        </div>
      </header>
      <div style={{ height: 5, background: 'linear-gradient(90deg, #FF6B00 33%, #fff 33%, #fff 66%, #138808 66%)' }} />
    </>
  );
}
