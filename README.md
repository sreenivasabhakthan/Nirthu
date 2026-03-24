# NIRTHU - Real-Time Digital Intervention System

NIRTHU is a full-stack web app that tracks usage activity through scrolling, manages a point-based daily allowance, and applies real-time interventions.

## Tech Stack

- **Backend:** Node.js + Express
- **Frontend:** React + Vite

## Features

- Real-time usage tracking using scroll activity.
- Daily usage limit of 60 minutes.
- Point deduction: 10 points every 10 minutes (from 60 daily points).
- Intervention at 30 minutes: grayscale + media mute.
- Hard lock at 60 minutes or when points reach 0.
- Daily auto-reset after 24h inactivity.

## Project Structure

```text
.
├── backend
│   ├── src
│   │   ├── app.js
│   │   ├── config.js
│   │   ├── controllers
│   │   ├── routes
│   │   ├── services
│   │   ├── utils
│   │   └── server.js
│   └── package.json
├── frontend
│   ├── src
│   │   ├── components
│   │   ├── hooks
│   │   ├── services
│   │   ├── styles
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── package.json
```

## Getting Started

From the repository root:

```bash
npm install
npm run dev
```

This starts:

- Backend: `http://localhost:4000`
- Frontend: `http://localhost:5173`

## API Endpoints

- `GET /api/status` - returns usage and intervention status
- `POST /api/update-usage` - updates usage by `deltaSeconds`
- `POST /api/reset` - resets daily usage and points

### Example update request

```json
{
  "deltaSeconds": 1
}
```
