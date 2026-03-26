import React from 'react';

const LANGS = ['English','Hindi','Tamil','Telugu','Kannada','Bengali','Marathi','Gujarati','Malayalam','Punjabi'];

export default function LanguageBar({ selected, onChange }) {
  return (
    <div style={{
      display:'flex', alignItems:'center', gap:12, marginBottom:28, flexWrap:'wrap',
      background:'white', padding:'14px 20px', borderRadius:16,
      border:'1px solid var(--border)', boxShadow:'0 4px 24px rgba(26,18,9,0.08)'
    }}>
      <span style={{ fontSize:'0.82rem', fontWeight:600, color:'var(--muted)', textTransform:'uppercase', letterSpacing:'0.05em', whiteSpace:'nowrap' }}>
        🌐 Language:
      </span>
      <div style={{ display:'flex', flexWrap:'wrap', gap:8 }}>
        {LANGS.map(l => (
          <button key={l} onClick={() => onChange(l)} style={{
            padding:'6px 14px', borderRadius:20, cursor:'pointer', fontSize:'0.82rem', fontWeight: l===selected?600:500,
            border: l===selected ? 'none' : '1.5px solid var(--border)',
            background: l===selected ? 'var(--saffron)' : 'var(--cream)',
            color: l===selected ? 'white' : 'var(--text)',
            transition:'all 0.2s'
          }}>{l}</button>
        ))}
      </div>
    </div>
  );
}
