# PULSE — Game Dev Mechanics & Task Control

<p align="center">
  <img src="docs/images/pulse_wordmark.svg" alt="PULSE" width="320">
</p>

<p align="center">
  <b>PULSE</b> is a Kanban task manager and diagram workspace for game developers, indie creators and small tech teams.<br>
  Track game mechanics, gameplay features and development sprints. Keep your project's pulse in one place.
</p>

---

## ⚡ Key Features

- **🗂️ Multi-Boards**: Separate workspaces for different features and game subsystems, with board sharing in one click.
- **☁️ Online & Offline Boards**: Switch a board between the server and local browser storage at any time.
- **🌐 Google & GitHub OAuth 2.0**: One-click sign-in, isolated personal boards and DB session tokens. Working without an account is also possible.
- **⭐ Mechanic Complexity**: Rate the effort of every feature from 1 to 3 stars.
- **📦 Smart Card Stacks**: Hold a card for 2 seconds while dragging to stack related sub-mechanics together without cluttering columns.
- **🎮 Video & Media Attachments**: Attach `.mp4` and `.webm` videos, GIFs and screenshots to tasks. Videos autoplay right on the card banner.
- **🧩 Diagram Workspace**: Flowcharts, algorithms and architecture diagrams (React Flow) with PNG/PDF export.
- **🤖 Telegram Integration**: Automatic reports to your Telegram channel when tasks are completed or updated, with a customizable HTML template (`telegram_template.txt`).
- **🗑️ Trash & Backups**: Deleted tasks are kept for 30 days; persistent SQLite storage with backups for Railway and local deployment.
- **📱 Mobile Friendly**: Drawer sidebar, touch navigation and one-tap column switching.
- **🎨 GitHub Dark Theme**: UI built on a design system inspired by GitHub's dark interface.

---

## 🛠️ Tech Stack

- **Backend**: Node.js 20 LTS, Express 5, SQLite3, OAuth 2.0 (Google & GitHub), Multer (uploads), Telegraf (Telegram Bot API)
- **Frontend**: React 18 + Vite, React Flow (diagrams), Lucide icons, jsPDF / html-to-image (export)

---

## 🚀 Quickstart & Installation

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/themaximus/pulse.git
cd pulse
npm install
```

### 2. Configure Environment (`.env`)
Copy `.env.example` to `.env` and fill in the values:
```env
PORT=3000

# OAuth 2.0
GITHUB_CLIENT_ID=your_github_client_id
GITHUB_CLIENT_SECRET=your_github_client_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret

# Telegram reports (optional)
BOT_TOKEN=your_telegram_bot_token
CHANNEL_ID=your_channel_id

# Where the database and uploads are stored (optional, defaults to the project root)
# RAILWAY_VOLUME_MOUNT_PATH=/data   # on Railway
# DATA_DIR=./data                   # locally
```

### 3. Run PULSE
```bash
npm run build   # builds the React app into dist/ (also runs on npm install)
npm start       # serves API + dist/ on http://localhost:3000
```

For frontend development run `npm start` and `npm run dev` side by side: Vite serves the UI on
`http://localhost:5173` and proxies `/api` to the backend.

### ☁️ Deploy to Railway
The repo ships with `railway.json`, `nixpacks.toml` and a `Procfile`. Add a volume, set
`RAILWAY_VOLUME_MOUNT_PATH` to its mount path and fill in the OAuth / Telegram variables.

---

## 🗂️ Project Structure

```
server.js                 entrypoint: DB schema init, HTTP server, graceful shutdown
src/
  app.js                  express app (middleware, /api, static frontend, SPA fallback)
  config.js               env + paths (DATA_DIR / RAILWAY_VOLUME_MOUNT_PATH)
  db/                     sqlite connection (promise API, transactions) and schema migrations
  middleware/             session auth, uploads, error handler
  repositories/           SQL per table
  services/               business logic (auth/OAuth, boards & sharing, tasks, settings, maintenance)
  routes/                 HTTP routes, mounted under /api
frontend/src/
  api/                    fetch client + endpoint modules
  hooks/                  app state (auth, navigation, modals, board workspace, drag & drop, diagrams)
  components/, modals/    UI
  services/, utils/       Google Drive, diagram sync, offline storage, helpers
```

---

## 📄 License
ISC License
