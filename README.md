# BillSmart — Medical Bill Analyzer

Fight back against overpriced and erroneous medical bills.

## Stack
- **Frontend:** Vite + React (port 5173)
- **Backend:** Node.js + Express (port 3001)

## Project Structure
```
billsmart/
├── client/          # Vite React frontend
│   ├── src/
│   │   └── App.jsx
│   └── vite.config.js  # proxies /api → localhost:3001
├── server/          # Express backend
│   └── index.js
├── package.json     # root — run both with one command
└── README.md
```

## Getting Started

### 1. Install dependencies
```bash
# From root
npm install

# Frontend
cd client && npm install

# Backend
cd server && npm install
```

### 2. Set up your Anthropic API key
```bash
cd server
cp .env.example .env
# Edit .env and paste your key from https://console.anthropic.com
```

### 3. Run locally
```bash
# From root — starts both frontend and backend
npm run dev
```

Or run separately:
```bash
npm run client   # Vite on :5173
npm run server   # Express on :3001
```

### Verify connection
Open http://localhost:5173 — you should see:
> API: BillSmart API is running ✅

## Build Steps
- [x] Step 1 — Scaffold (Vite + Express, connected)
- [x] Step 2 — File upload UI
- [x] Step 3 — PDF text extraction
- [x] Step 4 — Claude API integration with streaming
- [ ] Step 5 — Results display (parse 5-step output into section cards)
- [ ] Step 6 — Stripe payment gate
- [ ] Step 7 — Supabase integration
- [ ] Step 8 — Dispute letter PDF download
- [ ] Step 9 — Shareable savings card
- [ ] Step 10 — Landing page
