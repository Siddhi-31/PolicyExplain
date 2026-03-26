import React from 'react';

const btn = (label, onClick, bg, shadow, disabled) => (
  <button onClick={onClick} disabled={disabled} style={{
    flex:1, minWidth:140, padding:'14px 20px', borderRadius:14, border:'none',
    fontSize:'0.95rem', fontWeight:600, cursor: disabled ? 'not-allowed' : 'pointer',
    background: bg, color:'white', opacity: disabled ? 0.5 : 1,
    boxShadow: shadow, transition:'all 0.2s'
  }}>{label}</button>
);

export default function ActionButtons({ loading, hasSummary, onSummarize, onAudio, onClear }) {
  return (
    <div style={{ display:'flex', gap:12, marginBottom:28, flexWrap:'wrap' }}>
      {btn('📋 Explain This Scheme', onSummarize, 'linear-gradient(135deg,#FF6B00,#FF8C38)', '0 4px 16px rgba(255,107,0,0.3)', loading)}
      {btn('🔊 Listen in My Language', onAudio, 'linear-gradient(135deg,#000080,#1a1aaa)', '0 4px 16px rgba(0,0,128,0.2)', loading || !hasSummary)}
      <button onClick={onClear} style={{
        flex:1, minWidth:140, padding:'14px 20px', borderRadius:14,
        border:'1px solid var(--border)', fontSize:'0.95rem', fontWeight:600,
        cursor:'pointer', background:'var(--sand)', color:'var(--muted)'
      }}>🗑️ Clear</button>
    </div>
  );
}
