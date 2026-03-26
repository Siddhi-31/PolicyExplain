const GEMINI_KEY = process.env.REACT_APP_GEMINI_KEY || '';
const GEMINI_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${GEMINI_KEY}`;
export const LANG_PROMPTS = {
  English:   'Respond in simple English.',
  Hindi:     'हिंदी में सरल भाषा में जवाब दें।',
  Tamil:     'எளிய தமிழில் பதிலளிக்கவும்.',
  Telugu:    'సరళమైన తెలుగులో సమాధానం ఇవ్వండి.',
  Kannada:   'ಸರಳ ಕನ್ನಡದಲ್ಲಿ ಉತ್ತರಿಸಿ.',
  Bengali:   'সহজ বাংলায় উত্তর দিন।',
  Marathi:   'सोप्या मराठीत उत्तर द्या.',
  Gujarati:  'સરળ ગુજરાતીમાં જવાબ આપો.',
  Malayalam: 'ലളിതമായ മലയാളത്തിൽ ഉത്തരം പറയൂ.',
  Punjabi:   'ਸਰਲ ਪੰਜਾਬੀ ਵਿੱਚ ਜਵਾਬ ਦਿਓ।',
};

export async function geminiAsk(prompt) {
  const res = await fetch(GEMINI_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }]
    }),
  });
  const data = await res.json();
  if (data.error) throw new Error(data.error.message);
  return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response received.';
}
