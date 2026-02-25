# 📋 JobTrack Pro

A clean, modern **Job Application Tracker** built with React + Vite. Track every application from first click to final offer — all saved locally in your browser.

![React](https://img.shields.io/badge/React-19-61dafb?style=flat&logo=react)
![Vite](https://img.shields.io/badge/Vite-7-646cff?style=flat&logo=vite)
![React Router](https://img.shields.io/badge/React_Router-7-ca4245?style=flat&logo=reactrouter)
![License](https://img.shields.io/badge/License-MIT-green?style=flat)

---

## ✨ Features

- **Dashboard** — View all job applications at a glance with live stats (Total, Applied, Interviewing, Offer, Rejected)
- **Add Job** — Log a new application with company name, job title, status, date, and notes
- **Job Details** — Open any job card to view full details and delete the entry
- **Search & Filter** — Instantly search by company name and filter by application status
- **Export JSON** — Download all your application data as a `.json` file
- **Dark Mode** — One-click toggle with fully themed UI
- **Persistent Storage** — All data is saved in `localStorage` — no backend needed
- **Responsive Design** — Works on desktop and mobile

---

## 🖥️ Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| [React](https://react.dev) | 19 | UI framework |
| [Vite](https://vite.dev) | 7 | Build tool & dev server |
| [React Router DOM](https://reactrouter.com) | 7 | Client-side routing |
| [Inter (Google Fonts)](https://fonts.google.com/specimen/Inter) | — | Typography |
| localStorage | — | Data persistence |

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org) v18 or higher
- npm

### Installation

```bash
# Clone the repository
git clone https://github.com/ImanAyaz10/jobtrack-pro.git

# Navigate into the project
cd jobtrack-pro

# Install dependencies
npm install

# Start the dev server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

---

## 📌 Available Scripts

| Script | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

---

## 🎨 Design Highlights

- **Gradient navbar** — Indigo to cyan with sticky positioning
- **Stat cards** — Large bold numbers with color-coded top border
- **Status badges** — Color-coded pills (Applied, Interviewing, Offer, Rejected)
- **Dark mode** — Full dark theme toggled via `body.dark` class
- **Hover animations** — Cards lift on hover with smooth transitions

---