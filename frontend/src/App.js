import React, { useState } from 'react';
import axios from 'axios';
import { geminiAsk, LANG_PROMPTS } from './api';
import Header from './components/Header';
import LanguageBar from './components/LanguageBar';
import UploadSection from './components/UploadSection';
import ActionButtons from './components/ActionButtons';
import SummaryBox from './components/SummaryBox';
import AudioPlayer from './components/AudioPlayer';
import ChatSection from './components/ChatSection';
import SchemeCards from './components/SchemeCards';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export default function App() {
  const [lang, setLang]           = useState('English');
  const [sessionId, setSessionId] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [demoContext, setDemoContext] = useState('');
  const [fileName, setFileName]   = useState('');
  const [fileStatus, setFileStatus] = useState('');
  const [summary, setSummary]     = useState('');
  const [audioUrl, setAudioUrl]   = useState('');
  const [loading, setLoading]     = useState(false);
  const [showChat, setShowChat]   = useState(false);
  const [toast, setToast]         = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3200);
  };

  // ── Upload real PDF ──────────────────────────────────
  const handleUpload = async (file) => {
    setFileName(file.name);
    setFileStatus('Uploading...');
    setSummary(''); setAudioUrl(''); setShowChat(false);
    setIsDemoMode(false);

    const form = new FormData();
    form.append('file', file);
    try {
      const { data } = await axios.post(`${API}/upload`, form);
      setSessionId(data.session_id);
      setFileStatus(`✅ Ready — ${data.characters.toLocaleString()} characters extracted`);
      showToast('PDF uploaded! Click "Explain This Scheme"');
    } catch (e) {
      setFileStatus('❌ Upload failed — ' + (e.response?.data?.detail || e.message));
      showToast('Upload failed!');
    }
  };

  // ── Summarize ────────────────────────────────────────
  const handleSummarize = async () => {
    if (!sessionId && !isDemoMode) return;
    setLoading(true);
    setSummary(''); setAudioUrl('');

    try {
      if (isDemoMode) {
        // Call Gemini directly for demo
        const langInstr = LANG_PROMPTS[lang] || LANG_PROMPTS.English;
        const result = await geminiAsk(
          `${langInstr}\n\nYou are PolicyExplain. Explain this government scheme clearly with emojis and simple language:\n\n${demoContext}\n\nInclude: Overview, Eligibility, Benefits, How to Apply, Helpline, Common Mistakes.`
        );
        setSummary(result);
      } else {
        // Call backend with real PDF session
        const { data } = await axios.post(`${API}/summarize`, {
          session_id: sessionId,
          language: lang,
        });
        setSummary(data.summary);
      }
      setShowChat(true);
      showToast('Summary ready! ✅');
    } catch (e) {
      showToast('Error: ' + (e.response?.data?.detail || e.message));
    }
    setLoading(false);
  };

  // ── Audio ────────────────────────────────────────────
  const handleAudio = async () => {
    if (!summary) return;
    setLoading(true);
    try {
      const resp = await axios.post(
        `${API}/audio`,
        { text: summary, language: lang },
        { responseType: 'blob' }
      );
      const url = URL.createObjectURL(resp.data);
      setAudioUrl(url);
      showToast('Audio ready! 🔊');
    } catch (e) {
      showToast('Audio error: ' + e.message);
    }
    setLoading(false);
  };

  // ── Load demo scheme ─────────────────────────────────
  const handleDemoLoad = (context, name) => {
    setFileName(name + ' (Demo)');
    setFileStatus('✅ Demo mode — upload a real PDF for full AI analysis');
    setSessionId('demo_' + name);
    setIsDemoMode(true);
    setDemoContext(context);
    setSummary('');
    setAudioUrl('');
    setShowChat(false);
    showToast(`${name} loaded! Click "Explain This Scheme"`);
  };

  // ── Reset ────────────────────────────────────────────
  const handleReset = () => {
    setSessionId(null); setIsDemoMode(false); setDemoContext('');
    setFileName(''); setFileStatus(''); setSummary('');
    setAudioUrl(''); setShowChat(false);
  };

  const hasSession = !!sessionId || isDemoMode;

  return (
    <div>
      <Header />

      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '32px 20px 60px' }}>

        <LanguageBar selected={lang} onChange={setLang} />

        <UploadSection
          fileName={fileName}
          fileStatus={fileStatus}
          hasFile={hasSession}
          onUpload={handleUpload}
          onReset={handleReset}
        />

        {hasSession && (
          <ActionButtons
            loading={loading}
            hasSummary={!!summary}
            onSummarize={handleSummarize}
            onAudio={handleAudio}
            onClear={() => { setSummary(''); setAudioUrl(''); setShowChat(false); }}
          />
        )}

        {loading && (
          <div style={{ display:'flex', alignItems:'center', gap:12, padding:32, color:'var(--muted)' }}>
            <div style={{
              width:24, height:24, border:'3px solid var(--border)',
              borderTopColor:'var(--saffron)', borderRadius:'50%',
              animation:'spin 0.8s linear infinite'
            }} />
            <span>Gemini is thinking...</span>
          </div>
        )}

        {summary && <SummaryBox summary={summary} language={lang} />}

        {audioUrl && <AudioPlayer url={audioUrl} />}

        {showChat && (
          <ChatSection
            sessionId={sessionId}
            isDemoMode={isDemoMode}
            demoContext={demoContext}
            language={lang}
            apiBase={API}
          />
        )}

        {!hasSession && <SchemeCards onLoad={handleDemoLoad} />}

      </div>

      {toast && (
        <div style={{
          position:'fixed', bottom:24, right:24,
          background:'var(--dark)', color:'white',
          padding:'12px 20px', borderRadius:12,
          fontSize:'0.88rem', fontWeight:500,
          zIndex:1000, boxShadow:'0 8px 32px rgba(0,0,0,0.25)',
          animation:'fadeUp 0.3s ease',
        }}>{toast}</div>
      )}
    </div>
  );
}
