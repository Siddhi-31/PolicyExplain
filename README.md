# PolicyExplain
 Government Schemes Made Simple — Powered by Google Gemini 1.5

    > An AI-powered platform that translates complex Indian government policy PDFs into simple, multilingual explanations with voice support and interactive Q&A.

![Tech for Good](https://img.shields.io/badge/Theme-Tech%20for%20Good-orange)
![Gemini](https://img.shields.io/badge/AI-Google%20Gemini%201.5-blue)
![FastAPI](https://img.shields.io/badge/Backend-FastAPI-green)
![React](https://img.shields.io/badge/Frontend-React%2018-61dafb)



## Problem Statement

Millions of eligible Indian citizens miss out on government benefits like PM Kisan, Ayushman Bharat, and MGNREGA because policy documents are written in complex bureaucratic language. A farmer who qualifies for ₹6,000/year simply cannot understand a 14-page English policy document.

**PolicyExplain bridges the gap between government policy and citizen understanding.**



## Features

| Feature | Description |
|---------|-------------|
| 📄 PDF Upload | Upload any government scheme PDF |
| 🤖 AI Summary | Gemini 1.5 explains it in plain language |
| 🌐 10 Languages | Hindi, Tamil, Telugu, Kannada, Bengali, Marathi, Gujarati, Malayalam, Punjabi, English |
| 🔊 Audio Summary | Listen to the summary in your language |
| 💬 Q&A Chat | Ask "Am I eligible?" and get instant answers |
| 🏛️ Demo Mode | Pre-loaded demos for popular schemes |

---

## Quick Start

### Prerequisites
- Python 3.9+
- Node.js 16+
- Google Gemini API Key (free at https://aistudio.google.com/app/apikey)

---

### Step 1: Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/policyexplain.git
cd policyexplain
```

---

### Step 2: Setup Backend

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate — Mac/Linux:
source venv/bin/activate
# Activate — Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
echo "GEMINI_API_KEY=your_api_key_here" > .env

# Start server
python main.py
```

✅ Backend runs at: **http://localhost:8000**

---

### Step 3: Setup Frontend

```bash
# Open new terminal
cd frontend

# Install packages
npm install

# Set backend URL (already set to localhost:8000 in .env)
# Edit .env if your backend is deployed elsewhere

# Start React app
npm start
```

✅ Frontend runs at: **http://localhost:3000**

---

## 📁 Project Structure

```
policyexplain/
├── backend/
│   ├── main.py              ← FastAPI server (all API routes)
│   ├── requirements.txt     ← Python packages
│   └── .env                 ← GEMINI_API_KEY (don't commit!)
│
├── frontend/
│   ├── public/
│   │   └── index.html       ← HTML entry point
│   ├── src/
│   │   ├── App.js           ← Main app + state management
│   │   ├── index.js         ← React entry
│   │   ├── index.css        ← Global styles + CSS variables
│   │   └── components/
│   │       ├── Header.js        ← Top navigation bar
│   │       ├── LanguageBar.js   ← Language selector (10 languages)
│   │       ├── UploadSection.js ← Drag & drop PDF upload
│   │       ├── ActionButtons.js ← Summarize / Audio / Clear
│   │       ├── SummaryBox.js    ← AI summary display
│   │       ├── AudioPlayer.js   ← Audio playback
│   │       ├── ChatSection.js   ← Interactive Q&A chat
│   │       └── SchemeCards.js   ← Demo scheme cards
│   ├── .env                 ← REACT_APP_API_URL
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/` | Health check |
| POST | `/upload` | Upload PDF → returns `session_id` |
| POST | `/summarize` | Get plain-language summary |
| POST | `/chat` | Ask questions about the policy |
| POST | `/audio` | Generate MP3 audio summary |

### Example API calls:

```bash
# Upload PDF
curl -X POST http://localhost:8000/upload \
  -F "file=@pm_kisan.pdf"

# Summarize in Hindi
curl -X POST http://localhost:8000/summarize \
  -H "Content-Type: application/json" \
  -d '{"session_id": "YOUR_SESSION_ID", "language": "Hindi"}'

# Chat
curl -X POST http://localhost:8000/chat \
  -H "Content-Type: application/json" \
  -d '{"session_id": "YOUR_SESSION_ID", "question": "Am I eligible?", "language": "Tamil"}'
```

---

## 🌐 Deployment on GitHub Pages + Render

### Deploy Backend (Render — Free)

1. Push code to GitHub
2. Go to https://render.com → New Web Service
3. Connect your GitHub repo
4. Settings:
   - **Root Directory**: `backend`
   - **Build Command**: `pip install -r requirements.txt`
   - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`
5. Add Environment Variable: `GEMINI_API_KEY = your_key`
6. Copy your Render URL (e.g., `https://policyexplain-api.onrender.com`)

### Deploy Frontend (Netlify — Free)

1. In `frontend/.env`, set:
   ```
   REACT_APP_API_URL=https://your-render-url.onrender.com
   ```
2. Run `npm run build`
3. Go to https://netlify.com → Drag & drop the `build/` folder
4. Done!

---

## 🔑 Environment Variables

### Backend (`backend/.env`)
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### Frontend (`frontend/.env`)
```env
REACT_APP_API_URL=http://localhost:8000
```
Change to your deployed backend URL for production.

---

## 🛠️ Tech Stack

| Layer | Technology | Why |
|-------|-----------|-----|
| AI Model | Google Gemini 1.5 Flash | Long context, multilingual, fast |
| Backend | FastAPI (Python) | Async, fast, easy to deploy |
| PDF Parsing | PyMuPDF | Best text extraction accuracy |
| Text-to-Speech | gTTS | Supports all Indian languages |
| Frontend | React 18 | Component-based, fast |
| HTTP Client | Axios | Simple API calls |
| Styling | Inline CSS + Variables | Zero dependencies, fast load |

---

## 🏆 Hackathon Submission

- **Project Title**: PolicyExplain — Government Schemes Made Simple
- **Theme**: Tech for Good
- **Problem**: Citizens miss government benefits due to complex policy language
- **Solution**: AI-powered multilingual policy explainer using Gemini 1.5
- **Gemini Usage**: PDF ingestion, summarization, multilingual output, conversational Q&A
- **Impact**: Bridges gap between government schemes and 1.4 billion citizens

---

## 💡 How Gemini is Used

1. **PDF Ingestion** — PyMuPDF extracts text, Gemini reads up to 50,000 characters
2. **Summarization** — Structured prompt extracts eligibility, benefits, steps, deadlines
3. **Translation** — Language-specific prompts in Hindi, Tamil, etc. for native output
4. **Conversational Q&A** — Multi-turn chat with conversation history for follow-up questions

---

## 📸 Demo

1. Open the app
2. Click **"PM Kisan Samman Nidhi"** card (no PDF needed)
3. See instant summary in English
4. Switch language to **Hindi** → Click **Explain This Scheme**
5. Click **Listen in My Language** for audio
6. Ask **"Am I eligible if I earn ₹3 lakh/year?"** in chat

---

## 🤝 Contributing

1. Fork the repo
2. Create a branch: `git checkout -b feature/your-feature`
3. Commit: `git commit -m 'Add your feature'`
4. Push: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

MIT License — free to use and modify.
