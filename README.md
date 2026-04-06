🏦 Finance Dashboard

A modern, high-performance financial dashboard built with React, Vite, and Tailwind CSS.
Track income, manage expenses, and visualize financial data with an intuitive UI.

✨ Features
📊 Live Financial Summary
Real-time calculation of Income, Expense, and Balance
📈 Interactive Charts
Monthly Balance Trend
Category-wise Spending Breakdown
📋 Advanced Transactions Table
🔍 Search transactions
🔃 Sort by date or amount
🎯 Filter by type & category
🔐 Role-Based Access
Viewer → Read-only
Admin → Full CRUD operations
💾 Local Storage Persistence
Saves user data locally
📱 Responsive UI
Mobile-first design with smooth animations
📸 Screenshots
🖥️ Dashboard Overview

📊 Charts View

📋 Transactions Table

📌 Add your screenshots inside a /screenshots folder in your project

🛠️ Tech Stack
Frontend: React + Vite
Styling: Tailwind CSS
Charts: Recharts
Icons: Lucide React
Animations: Framer Motion
Utilities: clsx, tailwind-merge
📋 Prerequisites

Make sure you have:

Node.js (v16+)
npm / yarn / pnpm
Modern browser
🚀 Getting Started
1️⃣ Clone the Repository
git clone <your-repo-link>
cd finance-dashboard
2️⃣ Install Dependencies
npm install

# Start the development server
npm run dev

👉 Open: http://localhost:5173

📦 Available Scripts
Command	Description
npm run dev	Start development server
npm run build	Build production app
npm run preview	Preview production build
npm run lint	Check code quality
🏗️ Project Structure
finance-dashboard/
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── hooks/
│   ├── utils/
│   ├── charts/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── tailwind.config.js
├── vite.config.js
🧠 State Management

Uses React Context API (FinanceContext)

Centralized data management
Sync across UI components
Role-based rendering
🎨 Design Highlights
Fintech-style dark theme (slate + accent colors)
Sidebar + Navbar layout
Smooth animations using Framer Motion
🚀 Deployment
Vercel
vercel
Netlify
netlify deploy --prod
🔒 Data Handling
Uses localStorage
No backend required
🤝 Contributing
Fork the repo
Create a branch
Commit changes
Push to GitHub
Open a PR
👤 Author

Renuka

🙏 Acknowledgements

Inspired by modern fintech dashboards and UI systems similar to your earlier project structure

⭐ Support

If you like this project, give it a ⭐ on GitHub!