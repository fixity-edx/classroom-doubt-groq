# Classroom Doubt Management System (Groq AI + JWT + RBAC) ✅

A final-year BTech full-stack mini project.

✅ Frontend: React (Vite) + TailwindCSS (Glassmorphism / Liquid Glass UI)  
✅ Backend: Node.js + Express.js  
✅ MongoDB Atlas (free tier)  
✅ AI: Groq API → auto suggested hints for doubts  
✅ Security: JWT, bcrypt, RBAC, validation, sanitization, Helmet, rate limit, optional CSRF  

---

## Folder Structure
```
classroom-doubt-groq-rbac/
  frontend/
  backend/
  README.md
```

---

# Features

## Student
- Post doubts (anonymous or named)
- View doubts + status
- AI hint shown automatically when doubt posted

## Teacher
- View all doubts
- Mark doubts as answered
- Delete resolved doubts
- Teacher analytics (open vs answered)

## Advanced
- Search + filter doubts
- Optional email notify student when answered (Resend free tier)

---

# 1) Backend Setup
```bash
cd backend
npm install
cp .env.example .env
npm start
```

Backend: `http://localhost:5000`

Fill `.env`:
- `MONGODB_URI`
- `JWT_SECRET`
- `GROQ_API_KEY`

---

# 2) Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Frontend: `http://localhost:5173`

---

# 3) RBAC - Make Teacher
All signups are created as `role=student`.

To create teacher:
1. Signup with email in UI
2. MongoDB Atlas → `users` collection
3. Change:
```json
"role": "teacher"
```

Login again → teacher dashboard enabled.

---

# 4) Groq AI Setup
Get API key from console.groq.com

Backend `.env`:
```
GROQ_API_KEY=...
GROQ_MODEL=llama-3.1-8b-instant
```

---

# Optional Email (Resend)
Add to backend `.env`:
```
RESEND_API_KEY=...
```
Now students get email when doubt answered.

---

# Deployment (Free Tier)

## Backend → Render
- Root: `backend`
- Build: `npm install`
- Start: `npm start`
- Add env vars

## Frontend → Vercel
- Root: `frontend`
- Add env:
```
VITE_API_BASE_URL=https://<render-backend-url>
```

---

# Security Notes (Viva)
- bcrypt password hashing
- JWT auth + expiry
- logout invalidation via blacklist (MongoDB TTL)
- Helmet headers
- rate limiting
- sanitization + validation
- optional CSRF (`ENABLE_CSRF=1`)
- HTTPS ready

---

## Author
Final Year BTech Mini Project - Classroom Doubt Management
