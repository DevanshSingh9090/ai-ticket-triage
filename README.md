# AI-Powered Support Ticket Triage (MERN)

A full-stack application that analyzes support tickets using **local heuristic / NLP-style logic** (no external AI APIs), stores them in MongoDB, and displays results in a React UI.

## Features
- Analyze support tickets via `POST /tickets/analyze`
- Persist analyzed tickets to MongoDB
- View recent tickets via `GET /tickets`
- Classification into:
  - Billing
  - Technical
  - Account
  - Feature Request
  - Other
- Priority assignment:
  - P0 (critical)
  - P1 (high)
  - P2 (medium)
  - P3 (low)
- Urgency keyword detection
- Relevant keyword extraction
- Confidence score
- Custom rule: **Security override**
- Input validation and error handling
- Unit tests for analyzer logic
- Dockerized backend + frontend + MongoDB

---

## Tech Stack
- **Frontend:** React + Vite + CSS
- **Backend:** Node.js + Express
- **Database:** MongoDB + Mongoose
- **Testing:** Jest

---

## Folder Structure
```bash
backend/
frontend/
docker-compose.yml
README.md
```

---

## Run Locally (without Docker)

### 1) Start MongoDB
```bash
mongod
```

### 2) Backend
```bash
cd backend
npm install
npm run dev
```

Backend runs on: `http://localhost:5000`

### 3) Frontend
```bash
cd frontend
npm install
npm run dev
```

Frontend runs on: `http://localhost:5173`

---

## Run with Docker
```bash
docker-compose up --build
```

---

## API

### POST `/tickets/analyze`
Request:
```json
{
  "message": "My payment failed and this is urgent"
}
```

Response:
```json
{
  "success": true,
  "data": {
    "message": "My payment failed and this is urgent",
    "category": "Billing",
    "priority": "P1",
    "urgency": true,
    "signals": ["urgent", "payment", "failed"],
    "keywords": ["payment", "failed"],
    "confidence": 0.78,
    "customRuleApplied": false
  }
}
```

### GET `/tickets`
Returns recent analyzed tickets (latest first).

---

## Design Decisions
- **MongoDB** was chosen because ticket data is semi-structured and easy to evolve.
- **Config-driven rules** were used so classification can be updated without changing core logic.
- **Analyzer service** is separated from controller logic for testability and clean architecture.

---

## Customization Twist (Required)
### Custom Rule: Security Override
If a ticket contains words such as:
- `hack`
- `breach`
- `unauthorized`
- `compromised`
- `fraud`

Then:
- priority is elevated to **P0**
- category becomes **Account** (or remains if already strongly matched)
- `customRuleApplied = true`

### Rationale
Security-related issues can have high user and business impact, so they should be prioritized immediately even if the message is short or ambiguous.

---

## Trade-offs / Limitations
- This is **rule-based**, not a true ML/LLM model.
- Confidence score is heuristic, not statistically trained.
- Keyword-based NLP may miss nuanced or misspelled phrasing.

---

## Improvements with More Time
- Add stemming / fuzzy matching
- Add admin dashboard filters
- Add pagination and search for tickets
- Add authentication and roles
- Add charts for category / priority trends

---

## Tests
```bash
cd backend
npm test
```

Covers:
- category classification
- priority logic
- urgency detection
- custom rule behavior
- confidence scoring
