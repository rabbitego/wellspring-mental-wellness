# Wellspring — MERN Mental Health Support Platform

A calm, editorial full-stack mental health support platform built with React, Redux Toolkit, Tailwind CSS, Framer Motion, Node.js, Express, MongoDB, and the Google Gemini API.

## Directory Structure

```
/client   React + Vite + Redux Toolkit + Axios + Tailwind CSS + Framer Motion + Recharts
/server   Node.js + Express + MongoDB (Mongoose) + JWT + bcryptjs + Google Gemini AI
```

## Core Features

- **Authentication & Security:** Signed **JWT Bearer tokens**, `bcryptjs` password hashing (`select: false`), sanitized user responses, and **Axios request/response interceptors** integrated with Redux Toolkit.
- **Sage AI Support Chatbot:** Conversational support powered by `@google/generative-ai` (`gemini-2.5-flash` configurable via `GEMINI_MODEL`), empathetic system prompting, coping strategy guidance, crisis-keyword detection with 24/7 helpline disclaimers, and **persistent MongoDB chat history** (create, search, rename, revisit, delete).
- **Mood & Journal Tracker:** Daily mood & energy logging with context tags, streak calculation, mood distribution bars, 7d/30d/90d Recharts trend charts, and a private searchable journal with guided reflection prompts and pin/unpin.
- **Resource Hub & Audio Sanctuary:** Categorized wellness library (auto-seeded on startup) with interactive animated **Breathing Pacers** (`4-4-4-4`, `4-7-8`, `5-5`) plus 7 curated ambient audio tracks inside a custom animated player.
- **Community Circle:** Supportive peer forum with topic filters, anonymous posting mode, likes, comments, and author delete.
- **Render.com Ready:** Includes `render.yaml`, `/api/health`, dynamic CORS via `CLIENT_URL`, and SPA static serving of `client/dist`.

## Local Setup

1. Copy `.env.example` to `server/.env` and fill in your credentials:
   - `MONGODB_URI`
   - `JWT_SECRET`
   - `GEMINI_API_KEY` (optional for local preview — app falls back gracefully until provided)
2. Install dependencies:
   ```bash
   npm run install:all
   ```
3. Run backend & frontend in two terminals:
   ```bash
   npm run dev:server
   npm run dev:client
   ```
4. Open `http://localhost:5173`.

> **Optional manual resource re-sync:** `npm run seed` (resources auto-seed on startup whenever the `resources` collection is empty).

## REST API Summary

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| `GET` | `/api/health` | Public | Server, DB & Gemini status |
| `POST` | `/api/auth/register` | Public | Signup & return JWT |
| `POST` | `/api/auth/login` | Public | Login & return JWT |
| `GET/PUT` | `/api/auth/me` | JWT | Fetch or update profile |
| `GET` | `/api/dashboard/summary` | JWT | Overview metrics & recents |
| `GET/POST/PUT/DELETE` | `/api/moods` | JWT | Mood entries & `/trends` |
| `GET/POST/PUT/DELETE` | `/api/journals` | JWT | Private journal CRUD |
| `GET/POST/PATCH/DELETE` | `/api/chat/sessions` | JWT | Persistent AI chat history |
| `POST` | `/api/chat/sessions/:id/messages` | JWT | Send turn to Gemini & save |
| `GET` | `/api/resources` | Public | Categorized wellness library |
| `GET/POST/DELETE` | `/api/posts` | JWT | Community posts, likes & comments |
