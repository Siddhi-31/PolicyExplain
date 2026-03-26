import React from 'react';

export default function AudioPlayer({ url }) {
  return (
    <div className="fade-up" style={{
      background:'linear-gradient(135deg,#EEF2FF,white)',
      border:'1px solid #C7D2FE', borderRadius:16, padding:'20px 24px',
      marginBottom:24, display:'flex', alignItems:'center', gap:16
    }}>
      <span style={{ fontSize:'0.88rem', color:'var(--blue)', fontWeight:600, whiteSpace:'nowrap' }}>
        🔊 Audio Summary
      </span>
      <audio src={url} controls style={{ flex:1, height:40 }} autoPlay />
    </div>
  );
}
