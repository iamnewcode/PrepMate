# PrepMate — DSA Interview Prep Tracker 🧠

A clean, dark-mode DSA problem tracker built with React. Track your LeetCode progress, identify weak topics, and stay consistent before interviews.

## ✨ Features

- **Add problems** with name, URL, difficulty, topic, status & notes
- **Dashboard** with progress ring, solved stats, and weak topic analysis
- **Filter & Search** problems by topic, difficulty, or status
- **Change status** inline (Solved / Revisit / Unsolved)
- **Notes panel** — expand any problem to see your approach notes
- **Persistent storage** via localStorage — no backend needed
- **Fully offline** — works without internet

## 🛠️ Tech Stack

- React 18 + Vite
- localStorage for data persistence
- lucide-react for icons
- Pure CSS (no UI library)

## 🚀 Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## 📁 Project Structure

```
src/
  App.jsx              # Root component + navigation
  components/
    Dashboard.jsx      # Stats, progress ring, weak topics
    ProblemList.jsx    # Filterable problem table
    AddProblemModal.jsx # Add/edit problem form
  utils/
    storage.js         # localStorage CRUD helpers
```

## 💡 How to Use

1. Click **Add Problem** in the sidebar
2. Fill in problem name, URL (LeetCode link), difficulty, topic, and status
3. Add notes about your approach or what you got wrong
4. Use the **Dashboard** to find your weakest topics
5. Filter by topic in Problems view to grind specific areas

## 🌐 Deploy (Free)

```bash
npm run build
# Deploy the dist/ folder to Vercel, Netlify, or GitHub Pages
```
