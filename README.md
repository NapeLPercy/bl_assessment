# Bag Learning Assessment

## Project Structure

```
.
├── backend/     # FastAPI backend
├── frontend/    # React frontend
├── db/          # Database schema and seed script
│   ├── schema.sql
│   └── seed.py
└── README.md
```

---

## 1. Database Setup (Supabase)

Create a Supabase project.

Open:

```
Supabase Dashboard → SQL Editor → New Query
```

Run the SQL inside:

```
db/schema.sql
```

This will create the required database tables.

---

## 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Create and activate a virtual environment:

Windows:

```bash
python -m venv venv
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create:

```
backend/.env
```

Add your Supabase credentials:

```env
SUPABASE_URL=your_supabase_url
SUPABASE_KEY=your_supabase_key
AUTH_API_KEY= any string (This should be the same value as VITE_AUTH_API_KEY of the frontent's .env)
OPENAI_API_KEY=your_api_key
```

Seed the database.

From the project root:

```bash
python db/seed.py
```

Run the backend:

```bash
cd backend
uvicorn main:app --reload
```

Backend runs on:

```
http://localhost:8000
```

---

## 3. Frontend Setup

Navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create:

```
frontend/.env
```

Add:

```env
VITE_API_URL=http://localhost:8000
VITE_AUTH_API_KEY=any string (This should be the same value as VITE_AUTH_API_KEY of the backend's .env)
```

Run the frontend:

```bash
npm run dev
```

Frontend runs on:

```
http://localhost:5173
```
