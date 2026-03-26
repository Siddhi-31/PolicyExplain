import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const QUICK = [
  'Am I eligible for this scheme?',
  'What documents do I need?',
  'How much benefit will I get?',
  'Where do I apply?',
  'What is the deadline?',
];

export default function ChatSection({ sessionId, language, apiBase }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const send = async (q) => {
    const question = q || input.trim();
    if (!question || loading) return;
    setInput('');
    setMessages(m => [...m, { type: 'user', text: question }]);
    setLoading(true);
    try {
      const { data } = await axios.post(`${apiBase}/chat`, {
        session_id: sessionId, question, language
      });
      setMessages(m => [...m, { type: 'bot', text: data.answer }]);
    } catch {
      setMessages(m => [...m, { type: 'bot', text: 'Sorry, something went wrong. Please try again.' }]);
    }
    setLoading(false);
  };

  return (
    <div className="fade-up" style={{
      background:'white', borderRadius:20, border:'1px solid var(--border)',
      boxShadow:'0 4px 24px rgba(26,18,9,0.08)', overflow:'hidden', marginBottom:24
    }}>
      <div style={{ background:'linear-gradient(135deg,#E8F5E9,white)', padding:'18px 24px', borderBottom:'1px solid var(--border)' }}>
        <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.1rem', fontWeight:700 }}>
          💬 Ask Anything About This Scheme
        </h3>
        <p style={{ fontSize:'0.83rem', color:'var(--muted)', marginTop:2 }}>
          Responding in: <strong>{language}</strong>
        </p>
      </div>

      {/* Quick questions */}
      <div style={{ padding:'12px 20px 0', display:'flex', flexWrap:'wrap', gap:8 }}>
        {QUICK.map(q => (
          <button key={q} onClick={() => send(q)} style={{
            padding:'6px 12px', background:'white', border:'1px solid var(--border)',
            borderRadius:20, fontSize:'0.78rem', cursor:'pointer', color:'var(--text)',
            transition:'all 0.2s'
          }}>{q}</button>
        ))}
      </div>

      {/* Messages */}
      <div style={{ padding:20, maxHeight:360, overflowY:'auto', display:'flex', flexDirection:'column', gap:14 }}>
        {messages.length === 0 && (
          <div style={{ textAlign:'center', color:'var(--muted)', fontSize:'0.88rem', padding:32 }}>
            Ask me anything about this scheme! 🙏
          </div>
        )}
        {messages.map((m, i) => (
          <div key={i} style={{
            maxWidth:'85%', padding:'12px 16px', borderRadius:16, fontSize:'0.9rem', lineHeight:1.6,
            alignSelf: m.type === 'user' ? 'flex-end' : 'flex-start',
            background: m.type === 'user' ? 'var(--saffron)' : 'var(--sand)',
            color: m.type === 'user' ? 'white' : 'var(--text)',
            borderBottomRightRadius: m.type === 'user' ? 4 : 16,
            borderBottomLeftRadius: m.type === 'bot' ? 4 : 16,
          }}
            dangerouslySetInnerHTML={{ __html: m.text.replace(/\*\*(.*?)\*\*/g,'<strong>$1</strong>').replace(/\n/g,'<br/>') }}
          />
        ))}
        {loading && (
          <div style={{ alignSelf:'flex-start', padding:'12px 16px', background:'var(--sand)', borderRadius:16, color:'var(--muted)', fontSize:'0.88rem' }}>
            Thinking... 🤔
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <div style={{ display:'flex', gap:10, padding:'16px 20px', borderTop:'1px solid var(--border)', background:'var(--cream)' }}>
        <input
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyPress={e => e.key === 'Enter' && send()}
          placeholder="Type your question here..."
          style={{
            flex:1, padding:'12px 16px', border:'1.5px solid var(--border)', borderRadius:12,
            fontSize:'0.9rem', fontFamily:"'DM Sans',sans-serif", background:'white',
            color:'var(--text)', outline:'none'
          }}
        />
        <button onClick={() => send()} disabled={loading || !input.trim()} style={{
          padding:'12px 20px', background:'var(--green)', color:'white', border:'none',
          borderRadius:12, fontWeight:600, cursor: loading ? 'not-allowed' : 'pointer',
          fontSize:'1rem', opacity: loading ? 0.6 : 1
        }}>Send ↑</button>
      </div>
    </div>
  );
}
