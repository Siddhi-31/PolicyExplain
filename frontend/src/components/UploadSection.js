import React, { useRef, useState } from 'react';

export default function UploadSection({ fileName, fileStatus, hasFile, onUpload, onReset }) {
  const inputRef = useRef();
  const [drag, setDrag] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault(); setDrag(false);
    const f = e.dataTransfer.files[0];
    if (f?.type === 'application/pdf') onUpload(f);
  };

  const handleChange = (e) => {
    if (e.target.files[0]) onUpload(e.target.files[0]);
  };

  if (hasFile) {
    return (
      <div style={{
        display:'flex', alignItems:'center', gap:16, background:'white',
        border:'1.5px solid var(--green)', borderRadius:16, padding:'18px 22px', marginBottom:20
      }}>
        <div style={{ width:48, height:48, background:'#E8F5E9', borderRadius:12, display:'flex', alignItems:'center', justifyContent:'center', fontSize:22 }}>📋</div>
        <div style={{ flex:1 }}>
          <div style={{ fontWeight:600, fontSize:'0.95rem' }}>{fileName}</div>
          <div style={{ fontSize:'0.82rem', color:'var(--muted)', marginTop:2 }}>{fileStatus}</div>
        </div>
        <button onClick={onReset} style={{
          padding:'8px 16px', background:'#FFF0F0', border:'1px solid #FFD0D0',
          color:'#CC0000', borderRadius:8, fontSize:'0.82rem', fontWeight:500, cursor:'pointer'
        }}>✕ Remove</button>
      </div>
    );
  }

  return (
    <div style={{ marginBottom:20 }}>
      <div
        onClick={() => inputRef.current.click()}
        onDragOver={(e) => { e.preventDefault(); setDrag(true); }}
        onDragLeave={() => setDrag(false)}
        onDrop={handleDrop}
        style={{
          border: `2.5px dashed ${drag ? 'var(--saffron)' : 'var(--border)'}`,
          borderRadius:20, padding:'48px 32px', textAlign:'center',
          background: drag ? 'var(--saffron-pale)' : 'white',
          cursor:'pointer', transition:'all 0.3s'
        }}
      >
        <div style={{ fontSize:'3rem', marginBottom:12 }}>📄</div>
        <div style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.4rem', fontWeight:700, marginBottom:8 }}>
          Upload Government Scheme PDF
        </div>
        <div style={{ color:'var(--muted)', fontSize:'0.9rem' }}>Drag & drop or click to browse</div>
        <button style={{
          marginTop:20, padding:'12px 28px', background:'var(--saffron)', color:'white',
          border:'none', borderRadius:12, fontWeight:600, fontSize:'0.95rem', cursor:'pointer'
        }}>Choose PDF File</button>
      </div>
      <input ref={inputRef} type="file" accept=".pdf" style={{ display:'none' }} onChange={handleChange} />
    </div>
  );
}
