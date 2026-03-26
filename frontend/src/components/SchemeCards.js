import React from 'react';

const DEMOS = [
  {
    name: 'PM Kisan Samman Nidhi', emoji: '🌾', cat: 'Agriculture', desc: '₹6,000/year for farmers',
    summary: `📋 **Scheme Name & Overview**\nPM Kisan gives ₹6,000/year to small farmers in 3 installments of ₹2,000 directly to their bank account.\n\n✅ **Who Can Apply**\n• Farmers who own agricultural land\n• Land must be in your name or family's name\n• All states covered\n\n❌ **Who CANNOT Apply**\n• Government employees\n• Income tax payers\n• Professionals (doctors, lawyers, engineers)\n\n💰 **Benefits**\n• ₹6,000 per year\n• Direct to bank account (no middleman)\n\n📝 **How To Apply**\n1. Visit nearest Common Service Centre (CSC)\n2. Carry Aadhaar card, land records, bank passbook\n3. Fill PM Kisan registration form\n4. Aadhaar will be verified\n5. Money starts coming after verification\n\n📞 **Help**\n• Helpline: 155261 (Toll Free)\n• Website: pmkisan.gov.in\n\n⚠️ **Avoid These Mistakes**\n• Registration is FREE — don't pay agents\n• Link Aadhaar to bank account`
  },
  {
    name: 'Ayushman Bharat', emoji: '🏥', cat: 'Health', desc: '₹5 lakh health insurance',
    summary: `📋 **Scheme Name & Overview**\nAyushman Bharat (PM-JAY) gives ₹5 lakh free health insurance per year to poor families for hospital treatment.\n\n✅ **Who Can Apply**\n• Families in SECC 2011 data\n• Rural: no house, daily wage workers, SC/ST\n• Urban: rag pickers, construction workers, street vendors\n• No age limit\n\n💰 **Benefits**\n• ₹5 lakh health cover per family per year\n• Covers pre-existing diseases from Day 1\n• Cashless treatment at empanelled hospitals\n• 1,500+ procedures covered\n\n📝 **How To Apply**\n1. Call 14555 to check eligibility\n2. Visit nearest CSC or empanelled hospital\n3. Carry Aadhaar and ration card\n4. Get free Ayushman card\n\n📞 **Help**\n• Toll-Free: 14555\n• Website: pmjay.gov.in\n\n⚠️ **Avoid These Mistakes**\n• Card is FREE — don't pay anyone\n• Treatment only at empanelled hospitals\n• Show card BEFORE treatment`
  },
  { name: 'MGNREGA', emoji: '👷', cat: 'Employment', desc: '100 days guaranteed work', summary: 'Upload the MGNREGA PDF for full AI analysis!' },
  { name: 'PM Ujjwala Yojana', emoji: '🔥', cat: 'Energy', desc: 'Free LPG for BPL women', summary: 'Upload the PM Ujjwala PDF for full AI analysis!' },
  { name: 'Sukanya Samriddhi', emoji: '👧', cat: 'Education', desc: 'Savings for girl child', summary: 'Upload the Sukanya Samriddhi PDF for full AI analysis!' },
];

export default function SchemeCards({ onLoad }) {
  return (
    <div style={{ marginBottom:28 }}>
      <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:'1.2rem', fontWeight:700, marginBottom:8 }}>
        🏛️ Popular Government Schemes
      </h2>
      <p style={{ fontSize:'0.85rem', color:'var(--muted)', marginBottom:14 }}>
        Upload any scheme PDF above, or click below to see a demo.
      </p>
      <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(200px,1fr))', gap:12 }}>
        {DEMOS.map(s => (
          <div key={s.name} onClick={() => onLoad(s.summary, s.name)} style={{
            background:'white', border:'1.5px solid var(--border)', borderRadius:16,
            padding:'18px 16px', cursor:'pointer', transition:'all 0.25s'
          }}
            onMouseEnter={e => { e.currentTarget.style.borderColor='var(--saffron)'; e.currentTarget.style.transform='translateY(-2px)'; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor='var(--border)'; e.currentTarget.style.transform='none'; }}
          >
            <div style={{ fontSize:'2rem', marginBottom:8 }}>{s.emoji}</div>
            <div style={{ fontWeight:700, fontSize:'0.88rem', marginBottom:4 }}>{s.name}</div>
            <div style={{ fontSize:'0.78rem', color:'var(--muted)' }}>{s.desc}</div>
            <span style={{
              marginTop:8, display:'inline-block', padding:'3px 10px',
              background:'var(--saffron-pale)', color:'var(--saffron)',
              borderRadius:10, fontSize:'0.72rem', fontWeight:600
            }}>{s.cat}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
