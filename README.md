# Campus Expense Tracker

A beginner-friendly but scalable full-stack expense tracker for college students. It uses React on the frontend, Node.js + Express on the backend, MongoDB for persistence, and JWT for secure sessions.

## Features

- Email/password signup and login with hashed passwords
- JWT-protected dashboard and APIs
- Expense CRUD with categories: Food, Travel, Shopping, Rent, Others
- Monthly budget with warning states
- Balance, total expense, remaining budget, monthly summary
- Pie and line charts for category spending and monthly trend
- Student-focused splits with friends
- Daily spending limit suggestion
- Low balance alert
- Quick one-click expense buttons
- CSV export
- Mobile responsive UI
- Basic offline read support through local caching

## Folder Structure

```txt
client/   React + Vite frontend
server/   Express API + MongoDB models
```

## Local Setup

1. Install Node.js 18+ and MongoDB.
2. Create `server/.env` from `server/.env.example`.
3. Install dependencies from the project root:

```bash
npm install
```

4. Start MongoDB locally, or use MongoDB Atlas.
5. Run both apps:

```bash
npm run dev
```

Frontend: `http://localhost:5173`

Backend: `http://localhost:5000`

## Deployment

- Frontend: deploy `client` to Vercel. Set `VITE_API_URL` to your backend URL.
- Backend: deploy `server` to Render. Set `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL`, and `PORT`.
- Database: use MongoDB Atlas for production.

## Notes

This project stores financial data per authenticated user. Use a strong `JWT_SECRET`, keep `.env` private, and deploy over HTTPS.
