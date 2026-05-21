# 🎵 Melodia — Full Stack Music Player

## Project Structure
```
melodia/
├── backend/        ← Django REST API
└── frontend/       ← React + Vite
```

---

## 🚀 Backend Setup

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
pip install -r requirements.txt
python manage.py makemigrations
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```
Backend runs at: http://127.0.0.1:8000

---

## ⚛️ Frontend Setup

```bash
cd frontend
npm install
npm run dev
```
Frontend runs at: http://localhost:5173

---

## ✅ Features
- JWT Auth (Register / Login)
- Upload MP3 songs with cover art
- Browse & search music library
- Full player bar (play, pause, skip, seek, volume)
- Live audio visualizer (Web Audio API)
- Create & manage playlists
- Add songs to playlists
- Shuffle & repeat modes
- Play count tracking
