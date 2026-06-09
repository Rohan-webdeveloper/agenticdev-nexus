# AgenticDev Nexus

A high-performance monorepo for autonomous agent software engineering, combining LangGraph developer nodes, a minimalist dashboard studio, Model Context Protocol registry, and secure authentication gates.

## 🚀 Project Overview

AgenticDev Nexus is an enterprise-ready workspace designed to run and inspect self-correcting multi-agent developer workflows.

* **Backend Engine (`/backend`)**: Built with FastAPI and LangGraph, implementing a self-healing compiler loop that refactors code based on validation errors.
* **Frontend Studio (`/frontend`)**: A Vite + React application styled with a Stripe/shadcn-inspired minimalist theme. Includes real-time budget tracking, Graph-of-Thought flex layout maps, and tab-controlled sandboxes.
* **Authentication Gateway (`/custom-auth`)**: A Next.js project managing secure cryptographic cookie sessions with secure HttpOnly JWT tokens and database-backed tenant profiles.
* **Mobile Companion (`/mobile`)**: An Expo + React Native application mirroring the orchestration pipeline.

---

## 📁 Monorepo Structure

```text
agenticdev-nexus/
├── backend/       # FastAPI LangGraph state machine orchestrator
├── frontend/      # Vite React minimalist dashboard workspace
├── custom-auth/   # Next.js cryptographic session gate
└── mobile/        # Expo React Native cross-platform mobile companion
```

---

## 🛠️ Setup & Running Locally

### 1. Backend Orchestrator
```bash
cd backend
pip install -r requirements.txt
python -m uvicorn app.main:app --host 127.0.0.1 --port 8000
```

### 2. Frontend Studio Workspace
```bash
cd frontend
npm install
npm run dev
```

### 3. Next.js Auth Gateway
```bash
cd custom-auth
npm install
npm run dev
```

### 4. Mobile Companion App
```bash
cd mobile
npm install
npx expo start --web
```

---

## 🔐 Key Features
- **Strict Prompt Contracts**: Developer nodes enforce strict interface preservation (names, arguments, async concurrency) preventing LLM context drift.
- **Minimalist Design System**: Clean labels outside input boxes, rounded primary actions with hover transitions, and a premium high-contrast GitHub Light syntax view.
- **Model Context Protocol (MCP)**: Interactive tool registry supporting active connection maps.
- **Graph-of-Thought Visualization**: Standalone structured node cards and responsive connection lines representing loop iterations.
