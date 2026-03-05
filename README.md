# CU Access — Chapman University Accessibility Map

A full-stack web application where Chapman University students, faculty, and staff can view, report, and discuss accessibility features and hazards across campus.

## Tech Stack

- **Frontend:** React 18, Mapbox GL JS (`react-map-gl`), Material UI
- **Backend:** Node.js, Express
- **Database:** MySQL (`chapmap` schema)

## Features

- Interactive Mapbox map of Chapman University's campus with street, satellite, and 3D view modes
- Click anywhere within the campus boundary to place a pin and submit an accessibility report
- View all approved markers placed by other users
- Click any existing marker to see its description, upvote/downvote it, and read or post comments

## Project Structure

```
gci_website/
├── src/                  # React frontend
│   ├── components/       # MapComponent, SideTab, Footer
│   ├── pages/            # Home, ReportIssue
│   └── App.js
├── server/               # Express backend
│   ├── config/db.js      # MySQL connection
│   ├── controllers/      # Business logic
│   ├── models/           # Raw SQL queries
│   ├── routes/           # API route definitions
│   └── server.js
└── sql/
    └── setup.sql         # Full MySQL schema and seed data
```

## Prerequisites

- Node.js
- MySQL (the `chapmap` database must be created and running)

## Setup

### 1. Clone the repository

```bash
git clone <repo-url>
cd gci_website
```

### 2. Set up the database

Start MySQL, then import the schema:

```bash
mysql -u root -p chapmap < sql/setup.sql
```

### 3. Configure environment variables

**`server/.env`** — backend database credentials:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=chapmap
```

**`.env.local`** — frontend Mapbox token:
```
REACT_APP_MAPBOX_TOKEN=your_mapbox_token
```

### 4. Install dependencies

```bash
# Frontend
npm install

# Backend
cd server && npm install
```

### 5. Run the app

From the project root, start both the backend and frontend together:

```bash
npm run dev
```

Or start them separately:

```bash
# Terminal 1 — Express backend (port 5000)
npm run server

# Terminal 2 — React frontend (port 3000)
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/api/markers` | Get all approved markers |
| GET | `/api/markers/:id/reactions` | Get vote counts for a marker |
| GET | `/api/markers/:id/user-vote/:userId` | Get a user's vote on a marker |
| POST | `/api/reports` | Submit a new accessibility report |
| GET | `/api/comments/marker/:id` | Get all comments on a marker |
| POST | `/api/comments` | Post a comment on a marker |
| POST | `/api/reactions` | Upvote or downvote a marker |
| GET | `/api/buildings` | Get list of campus buildings/sites |
| GET | `/test-db-connection` | Health check for the database connection |

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm start` | Start the React development server on port 3000 |
| `npm run server` | Start the Express backend on port 5000 |
| `npm run dev` | Start both servers concurrently |
| `npm run build` | Build the React app for production |
| `npm test` | Run the test suite |
