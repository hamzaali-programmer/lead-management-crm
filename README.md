# Lead Management System

A full-stack Lead Management CRUD application built as a technical assessment. It allows users to create, view, update, delete, filter, and search lead records, with a communication notes section for tracking interactions per lead.

> **Assessment Note:** This project was developed as a technical assessment for evaluation purposes.

---

## Tech Stack

**Frontend**
- React.js (Vite)
- React Router
- Axios
- Plain CSS (custom theme, responsive)

**Backend**
- Node.js
- Express.js
- MySQL (mysql2)
- REST API architecture

---

## Features

- **Leads List** — table view with all lead fields, status/priority badges
- **Filters** — by Lead Status, Stage, Priority, Specialty, Lead Source, Sales Rep, State, Service Type
- **Search** — by Practice Name, Contact Person, Email, or Phone
- **Pagination** — 10 records per page
- **Add Lead** — sectioned form (Client / Practice / Lead Information) with full validation (red borders + inline error messages)
- **Auto-generated Lead ID** — L-0001, L-0002, ... (server-side)
- **View Lead Details** — grouped sections with Edit button
- **Edit Lead** — pre-filled form, updates reflect immediately in the list
- **Delete Lead** — with confirmation modal
- **Communication Notes** — add interaction notes per lead; history table updates instantly
- **Auto Calculations** — Last Activity Date, Next Follow-up Date, Days Since Activity, and Aging Bucket (0-7 / 8-15 / 16-30 / 30+ days)
- **UX** — loading states, success/error toasts, empty states, responsive layout (desktop / tablet / mobile)

---

## Project Structure

```
lead-management/
├── client/          # React frontend (Vite)
│   └── src/
│       ├── components/   # common, leads, communications
│       ├── pages/        # LeadsList, AddLead, EditLead, LeadDetails
│       ├── services/     # api.js (Axios)
│       ├── utils/        # validation, dateHelpers, constants
│       └── styles/       # global.css
├── server/          # Express backend
│   ├── config/           # db.js (MySQL pool)
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middleware/
│   ├── database/         # schema.sql
│   └── app.js
└── README.md
```

---

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- MySQL (XAMPP works fine)
- Git

### 1. Database Setup
1. Start MySQL (e.g. via XAMPP Control Panel).
2. Open phpMyAdmin (`http://localhost/phpmyadmin`) → SQL tab.
3. Run the script in `server/database/schema.sql`. This creates the `lead_management` database with `leads` and `communications` tables.

### 2. Backend Setup
```bash
cd server
npm install
```
Create a `.env` file in the `server` folder:
```
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=lead_management
```
(Set `DB_PASSWORD` if your MySQL root user has a password.)

Run the backend:
```bash
npm run dev        # development (nodemon)
# or
npm start          # production
```
Server runs at `http://localhost:5000`. Health check: `http://localhost:5000/api/health`

### 3. Frontend Setup
```bash
cd client
npm install
npm run dev
```
App runs at `http://localhost:5173`

---

## API Endpoints

### Leads
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads` | Get all leads (with latest activity info) |
| GET | `/api/leads/:id` | Get single lead |
| POST | `/api/leads` | Create lead (auto-generates Lead ID) |
| PUT | `/api/leads/:id` | Update lead |
| DELETE | `/api/leads/:id` | Delete lead (cascades communications) |

### Communications
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/leads/:id/communications` | Get all notes for a lead |
| POST | `/api/leads/:id/communications` | Add a note to a lead |

---

## Notes
- Lead IDs are generated server-side and cannot be entered manually.
- Last Activity Date, Next Follow-up Date, and Follow-up Status are derived from the latest communication record.
- Days Since Activity and Aging Bucket are calculated on the frontend so they are always current.