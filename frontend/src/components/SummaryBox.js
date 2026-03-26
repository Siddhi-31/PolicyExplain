import React from 'react';

function formatSummary(text) {
  return text
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\n/g, '<br/>');
}

export default function SummaryBox({ summary, language }) {
  return (
    <div className="fade-up" style={{
      background:'white', borderRadius:20, border:'1px solid var(--border)',
      boxShadow:'0 4px 24px rgba(26,18,9,0.08)', overflow:'hidden', marginBottom:24
    }}>
      <div style={{
        background:'linear-gradient(135deg,var(--saffron-pale),white)',
        padding:'18px 24px', borderBottom:'1px solid var(--border)',
        display:'flex', alignItems:'center', justifyContent:'space-between'
      }}>
        <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.1rem', fontWeight:700 }}>
          📋 Policy Summary
        </h3>
        <span style={{
          fontSize:'0.78rem', color:'var(--muted)', background:'var(--sand)',
          padding:'4px 10px', borderRadius:20
        }}>🌐 {language}</span>
      </div>
      <div
        style={{ padding:24, lineHeight:1.8, fontSize:'0.95rem', color:'var(--text)' }}
        dangerouslySetInnerHTML={{ __html: formatSummary(summary) }}
      />
    </div>
  );
}
