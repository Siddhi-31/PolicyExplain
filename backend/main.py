from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
from pydantic import BaseModel
from google import genai
import pypdf
import io
import os, uuid, re, tempfile
from gtts import gTTS
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="PolicyExplain API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

client = genai.Client(api_key=os.getenv("GEMINI_API_KEY", ""))

pdf_store = {}

LANG_CODES = {
    "English": "en", "Hindi": "hi", "Tamil": "ta", "Telugu": "te",
    "Kannada": "kn", "Bengali": "bn", "Marathi": "mr",
    "Gujarati": "gu", "Malayalam": "ml", "Punjabi": "pa",
}

LANG_PROMPTS = {
    "English":   "Respond in simple English.",
    "Hindi":     "हिंदी में सरल भाषा में जवाब दें।",
    "Tamil":     "எளிய தமிழில் பதிலளிக்கவும்.",
    "Telugu":    "సరళమైన తెలుగులో సమాధానం ఇవ్వండి.",
    "Kannada":   "ಸರಳ ಕನ್ನಡದಲ್ಲಿ ಉತ್ತರಿಸಿ.",
    "Bengali":   "সহজ বাংলায় উত্তর দিন।",
    "Marathi":   "सोप्या मराठीत उत्तर द्या.",
    "Gujarati":  "સરળ ગુજરાતીમાં જવાબ આપો.",
    "Malayalam": "ലളിതമായ മലയാളത്തിൽ ഉത്തരം പറയൂ.",
    "Punjabi":   "ਸਰਲ ਪੰਜਾਬੀ ਵਿੱਚ ਜਵਾਬ ਦਿਓ।",
}


class ChatRequest(BaseModel):
    session_id: str
    question: str
    language: str = "English"


class SummarizeRequest(BaseModel):
    session_id: str
    language: str = "English"


class AudioRequest(BaseModel):
    text: str
    language: str = "English"


def ask_gemini(prompt: str) -> str:
    response = client.models.generate_content(
        model="gemini-2.0-flash",
        contents=prompt,
    )
    return response.text


@app.get("/")
def root():
    return {"status": "PolicyExplain API is running!"}


@app.post("/upload")
async def upload_pdf(file: UploadFile = File(...)):
    if not file.filename.endswith(".pdf"):
        raise HTTPException(400, "Only PDF files are supported.")
    data = await file.read()
    try:
        reader = pypdf.PdfReader(io.BytesIO(data))
        text = ""
        for page in reader.pages:
            extracted = page.extract_text()
            if extracted:
                text += extracted + "\n"
        text = text[:50000]
    except Exception as e:
        raise HTTPException(400, f"Could not read PDF: {str(e)}")

    if not text.strip():
        raise HTTPException(400, "Could not extract text from this PDF.")

    sid = str(uuid.uuid4())
    pdf_store[sid] = {"text": text, "filename": file.filename, "history": []}
    return {"session_id": sid, "filename": file.filename, "characters": len(text)}


@app.post("/summarize")
async def summarize(req: SummarizeRequest):
    if req.session_id not in pdf_store:
        raise HTTPException(404, "Session not found. Please upload a PDF first.")

    policy_text = pdf_store[req.session_id]["text"]
    lang_instruction = LANG_PROMPTS.get(req.language, "Respond in simple English.")

    prompt = f"""You are PolicyExplain — expert at making Indian government schemes simple.

{lang_instruction}

Analyze this policy and provide:
1. 📋 **Scheme Name & Overview** (2-3 simple sentences)
2. ✅ **Who Can Apply** (bullet points in plain language)
3. 💰 **What Benefits You Get** (exact amounts or services)
4. 📝 **How To Apply** (numbered steps)
5. 📅 **Important Dates or Deadlines**
6. 📞 **Where To Get Help** (helplines, websites)
7. ⚠️ **Common Mistakes To Avoid**

Use emojis. Write like explaining to a village elder. Very simple language.

POLICY DOCUMENT:
{policy_text}"""

    try:
        summary = ask_gemini(prompt)
        pdf_store[req.session_id]["summary"] = summary
        return {"summary": summary, "language": req.language}
    except Exception as e:
        raise HTTPException(500, f"Gemini error: {str(e)}")


@app.post("/chat")
async def chat(req: ChatRequest):
    if req.session_id not in pdf_store:
        raise HTTPException(404, "Session not found. Please upload a PDF first.")

    policy_text = pdf_store[req.session_id]["text"]
    history = pdf_store[req.session_id].get("history", [])[-6:]
    lang_instruction = LANG_PROMPTS.get(req.language, "Respond in simple English.")

    history_text = ""
    for h in history:
        history_text += f"User: {h['q']}\nAssistant: {h['a']}\n\n"

    prompt = f"""You are PolicyExplain — helpful assistant explaining Indian government schemes.

{lang_instruction}

Answer based on the policy document below. Use simple language.
If answer is not in document, say so and suggest where to get help.

POLICY:
{policy_text}

HISTORY:
{history_text}

QUESTION: {req.question}"""

    try:
        answer = ask_gemini(prompt)
        pdf_store[req.session_id]["history"].append({"q": req.question, "a": answer})
        return {"answer": answer}
    except Exception as e:
        raise HTTPException(500, f"Gemini error: {str(e)}")


@app.post("/audio")
async def generate_audio(req: AudioRequest):
    lang_code = LANG_CODES.get(req.language, "en")
    clean_text = re.sub(r'[*#_`]', '', req.text)
    clean_text = re.sub(r'\n+', '. ', clean_text)[:3000]
    try:
        tts = gTTS(text=clean_text, lang=lang_code, slow=False)
        tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".mp3")
        tts.save(tmp.name)
        return FileResponse(tmp.name, media_type="audio/mpeg", filename="summary.mp3")
    except Exception as e:
        raise HTTPException(500, f"Audio error: {str(e)}")


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000, reload=False)