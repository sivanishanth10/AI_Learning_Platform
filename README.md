# Academia AI — LMS Platform

A Coursera-style Learning Management System with integrated AI chatbot, role-based authentication, and analytics dashboard.

## 🚀 Quick Start

### 1. Install dependencies
```bash
npm install
```

### 2. Run the development server
```bash
npm run dev
```

### 3. Open in browser
Visit **http://localhost:5173**

---

## 🔐 How to Use

1. On the landing screen, choose **Student Portal** or **Staff / Admin**
2. Enter any email and password (no real auth — just for demo)
3. Click **Sign In**

---

## 📁 Project Structure

```
my-lms/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx       ← React entry point
    ├── App.jsx        ← All LMS components
    └── index.css      ← Tailwind CSS
```

## 🛠 Tech Stack

- **React 18** — UI framework
- **Vite** — Fast dev server & build tool
- **Tailwind CSS** — Utility-first styling
- **DM Sans + JetBrains Mono** — Google Fonts (loaded via CSS)

## ✨ Features

- Role-based login (Student / Staff)
- Student dashboard with course cards & progress tracking
- Course viewer with module sidebar & video player
- AI chatbot panel (Aria) with code blocks & citations
- Staff analytics dashboard with heatmap & at-risk alerts
- Dark mode toggle
- Fully responsive layout
