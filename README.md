# 🏦 Finance Dashboard

A modern, interactive **Finance Dashboard** built with React to help users track income, expenses, and financial trends with clean visualizations and intuitive controls.

![Finance Dashboard Preview](https://via.placeholder.com/800x400/1e3a8a/ffffff?text=Finance+Dashboard+Preview)
<!-- Replace the link above with a real screenshot or GIF of your app (highly recommended for maximum impact) -->

## ✨ Live Demo

Experience the dashboard live:  
**[🔗 View Live Demo](https://finance-dashboard-red-nine.vercel.app/)**

## 🎯 Key Features

### 📊 Dashboard Overview
- **Real-time metrics**: Total Balance, Total Income, and Total Expenses
- **Balance Trend**: Interactive line chart showing financial progress over time
- **Spending Breakdown**: Pie chart for category-wise expense distribution

### 📋 Transactions Management
- Comprehensive transaction list with:
  - Date
  - Amount
  - Category
  - Type (Income / Expense)
- Advanced controls:
  - 🔍 Search by keywords
  - 🔃 Sort by date or amount
  - 🎯 Filter by type (Income/Expense) and category

### 🔐 Role-Based Access Control
- **Viewer Role**: Read-only access (perfect for sharing reports)
- **Admin Role**: Full access to add, edit, and delete transactions
- Easy role switching via UI toggle

### 📈 Insights Section
- Smart highlights including:
  - Highest spending category
  - Monthly income vs expense comparison
  - Actionable financial observations

### 🧠 Additional Highlights
- **State Management** with React Context API (Transactions, Filters, and User Role)
- **Data Persistence** using LocalStorage
- **Smooth Animations** powered by Framer Motion
- Graceful empty states and loading handling

## 🛠️ Tech Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS
- **Charts**: Recharts
- **Animations**: Framer Motion
- **State**: React Context API
- **Storage**: LocalStorage (with mock data)

## 🚀 Installation & Setup

```bash
# Clone the repository
git clone https://github.com/Allanagari-Renuka/Finance-Dashboard.git

# Navigate to the project directory
cd Finance-Dashboard

# Install dependencies
npm install

# Start the development server
npm run dev
