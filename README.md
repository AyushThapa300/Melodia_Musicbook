# 🎵 Melodia

A full-stack Spotify-like music streaming web application built with **Django REST Framework** (backend) and **React + Vite** (frontend).

---

## 📁 Project Structure

```
MELODIA/
├── backend/
│   ├── music_player/        # Core app (songs, playlists, users)
│   ├── media/
│   │   ├── covers/          # Album/song cover images
│   │   └── songs/           # Audio files
│   ├── playlists/           # Playlist management app
│   ├── songs/               # Songs app
│   ├── users/               # User authentication app
│   ├── venv/                # Python virtual environment
│   ├── db.sqlite3           # SQLite database
│   ├── manage.py
│   └── requirements.txt
│
└── frontend/
    ├── public/
    ├── src/
    │   ├── components/      # Reusable UI components
    │   ├── context/         # React context (global state)
    │   ├── pages/           # Page components
    │   ├── services/        # API calls (axios)
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── package.json
    └── vite.config.js
```

---

## ⚙️ Prerequisites

Make sure you have the following installed:

- [Python 3.10+](https://www.python.org/downloads/)
- [Node.js 18+](https://nodejs.org/)
- [npm](https://www.npmjs.com/)
- [Git](https://git-scm.com/)

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/melodia.git
cd melodia
```

---

### 2. Backend Setup (Django)

```bash
# Navigate to the backend folder
cd backend

# Create a virtual environment
python -m venv venv

# Activate the virtual environment
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Apply database migrations
python manage.py migrate

# (Optional) Create a superuser for admin access
python manage.py createsuperuser

# Start the backend server
python manage.py runserver
```

The backend will be running at: **http://localhost:8000**

---

### 3. Frontend Setup (React + Vite)

Open a **new terminal window**, then:

```bash
# Navigate to the frontend folder
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

The frontend will be running at: **http://localhost:5173**

---

## 🔑 Environment Variables

If the project uses a `.env` file, create one in the `backend/` directory:

```env
SECRET_KEY=your_django_secret_key
DEBUG=True
ALLOWED_HOSTS=localhost,127.0.0.1
```

---

## 📦 Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | React 18, Vite, React Router v6, Axios |
| Backend | Django 4.2, Django REST Framework |
| Authentication | JWT (SimpleJWT) |
| Database | SQLite (default) |
| Media Storage | Local filesystem |
| Styling | CSS (custom) |

---

## 🛠️ Available Scripts

### Backend

| Command | Description |
|---------|-------------|
| `python manage.py runserver` | Start the development server |
| `python manage.py migrate` | Apply database migrations |
| `python manage.py createsuperuser` | Create admin user |
| `python manage.py makemigrations` | Create new migrations |

### Frontend

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |

---

## 🌐 API Endpoints

The Django REST API is available at `http://localhost:8000/api/`

You can explore the API via the Django admin panel at: **http://localhost:8000/admin/**

---

## 📝 Notes

- Both the backend and frontend servers must be running simultaneously for the app to work.
- Media files (songs and covers) are stored in the `backend/media/` directory.
- The default database is SQLite — suitable for development. For production, consider switching to PostgreSQL.

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m 'Add your feature'`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License.
