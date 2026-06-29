# GraphOne - Full-Stack Production-Ready Clone

GraphOne is an institutional-grade, full-stack intelligence layer for the AI economy, tracking startups, funding rounds, valuations, investors, news headlines, and AI tools in real-time.

This repository contains a 100% pixel-perfect clone matching the visual designs of the GraphOne dashboard screens.

---

## Project Structure

- `frontend/`: Next.js 14+ (App Router) + Tailwind CSS + Zustand state + Framer Motion animations.
- `backend/`: Node.js + Express + TypeScript API server. Supports both live PostgreSQL database connection and automatic memory mock database fallback.
- `scrapers/`: Python data collection crawlers (BeautifulSoup + Requests + Pandas).
- `docker-compose.yml`: Local orchestrator for database, backend API, and web server.

---

## Tech Stack

### Frontend
- Next.js 14+ (App Router, Turbopack)
- React 18+ & TypeScript
- Tailwind CSS (v4)
- Framer Motion (micro-animations and transitions)
- Recharts (Interactive Portfolio Concentration Pie charts)
- Zustand (Global Auth, Bookmarks, and Search states)
- Lucide React (Sleek modern icon library)

### Backend
- Node.js & Express.js
- TypeScript
- REST APIs & Zod validation schemas
- JWT Authentication & BCrypt password hashing
- PG (PostgreSQL client pool)
- Fail-safe dual-mode database engine (Live Postgres vs Mock In-Memory fallbacks)

### Database
- PostgreSQL (or Supabase integration ready)
- Normalized schema with constraints, indexes, triggers, and relations.

### Data collection
- Python 3.10+
- Beautiful Soup 4 & Requests (web crawlers)
- Pandas (data manipulation and extraction)

---

## Local Development Setup

### 1. Configure Environment Variables

Create a `.env` file in the `backend/` folder:
```env
PORT=5000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/graphone
JWT_SECRET=graphone-super-secret-key
```

### 2. Start the Database (Docker Option)

If you have Docker running, launch PostgreSQL:
```bash
docker-compose up -d db
```
This boots up a live PostgreSQL database on port 5432. The Express backend will automatically detect it on launch, run `schema.sql` migrations, and seed the data.

### 3. Run the Backend API

```bash
cd backend
npm install
npm run dev
```
If a live database connection is not established, the server prints a console notice:
`[DB] App is falling back to in-memory MOCK DATABASE MODE.`
The API will run fully using the in-memory mock engine (including auth, login, signup, bookmark additions, search queries, and analytics).

### 4. Run the Next.js Frontend

```bash
cd ../frontend
npm install
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Docker Compose Quick Start (Multi-Container Network)

Launch the entire full stack (PostgreSQL, Backend API, Frontend Web Server) with a single command:
```bash
docker-compose up --build
```
- Frontend: [http://localhost:3000](http://localhost:3000)
- Backend API: [http://localhost:5000/api](http://localhost:5000/api)
- PostgreSQL Database: `localhost:5432`

---

## Running Data Scrapers (Python)

### 1. Set Up Environment
```bash
cd scrapers
pip install requests beautifulsoup4 pandas
```

### 2. Run Show HN Company Discovery
```bash
python discover_companies.py
```
This discovers active AI companies listing on hacker news and stores them in a local JSON cache `discovered_companies.json`.

### 3. Run Techcrunch Funding News Scraper
```bash
python funding_news_scraper.py
```
Extracts recent VC investments, funding rounds, and acquirers from live channels, exporting a cleaned dataset to `funding_news.csv`.
