# Jimeng AI Clone (MVP)

This is a clone of the Jimeng AI platform, built as an MVP to demonstrate AI video and image generation capabilities.

## 🚀 Features
- **Image Generation**: Text-to-Image with style and ratio controls.
- **Video Generation**: Text-to-Video and Image-to-Video interfaces.
- **Responsive UI**: Dark mode, modern layout inspired by Jimeng.
- **Backend API**: FastAPI backend with task queue simulation.

## 🛠 Tech Stack
- **Frontend**: Vue 3, Vite, TypeScript, TailwindCSS, Pinia, Axios.
- **Backend**: Python, FastAPI, Uvicorn.

## 📦 Setup & Run

### Prerequisites
- Node.js (v18+)
- Python (v3.8+)

### 1. Backend Setup
```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
The API will be available at `http://localhost:8000`.

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```
The UI will be available at `http://localhost:5173`.

## 🧪 Testing
- Open the frontend in your browser.
- Navigate to "Image Generation".
- Enter a prompt and click "Generate".
- The system will simulate a generation process (calling the backend mock API) and return a result.
