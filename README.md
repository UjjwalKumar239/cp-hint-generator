# ⚡ CP Hint Generator

An AI-powered competitive programming hint tool that helps you think — without giving away the solution.

---

## 🗂 Project Structure

```
cp-hint-generator/
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .env.example
└── frontend/
    ├── index.html
    ├── vite.config.js
    ├── package.json
    └── src/
        ├── main.jsx
        └── App.jsx
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js (v18 or above) → https://nodejs.org
- An Anthropic API key → https://console.anthropic.com

---

### Step 1 — Get your Anthropic API Key
1. Go to https://console.anthropic.com
2. Sign up / Log in
3. Click "API Keys" → "Create Key"
4. Copy the key (starts with `sk-ant-...`)

---

### Step 2 — Setup Backend

```bash
cd cp-hint-generator/backend
npm install
```

Create a `.env` file:
```bash
cp .env.example .env
```

Open `.env` and paste your API key:
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
PORT=5000
```

Start the backend:
```bash
npm run dev
```

You should see: `Server running on port 5000`

---

### Step 3 — Setup Frontend

Open a new terminal:
```bash
cd cp-hint-generator/frontend
npm install
npm run dev
```

You should see: `Local: http://localhost:5173`

---

### Step 4 — Open the App

Go to → **http://localhost:5173**

---

## 🚀 How to Use

1. Paste any CP problem statement
2. Select difficulty
3. Optionally describe what you've tried
4. Click **Get Hint →**
5. Think. Don't peek at solutions!

---

## 📌 Resume Description

> Built a full-stack AI-powered Competitive Programming Hint Generator using React, Node.js, and the Claude API. The tool applies prompt engineering to deliver Socratic hints that guide problem-solving without revealing solutions, helping users build intuition for algorithmic thinking.

---

## 🌐 Deploy (Optional)

- **Frontend:** Deploy to Vercel (drag & drop the frontend folder)
- **Backend:** Deploy to Render.com (free tier works fine)
- Update the API URL in `App.jsx` from `localhost:5000` to your deployed backend URL
