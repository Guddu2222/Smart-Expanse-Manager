# Smart Expense Manager 📊

A full-stack (MERN) financial management tool for small businesses featuring a stunning UI and PDF invoice generation. Built as a portfolio project demonstrating robust engineering and modern design principles.

## 🚀 Features
- **JWT Authentication & RBAC**: Role-based access for Owners and Accountants.
- **Data Visualization**: Real-time Monthly Comparison Charts using `Chart.js`.
- **Expense & Income Tracking**: Complete CRUD operations via Aggregation pipelines.
- **PDF Invoice Generation**: Server-side document rendering utilizing `pdfkit`.
- **Modern UI/UX**: Dark Mode, Tailwind CSS, Heroicons, and entirely Mobile-Responsive.
- **Budget Alerts**: Visual notification if metrics exceed standard budgeting limits.

## 🛠️ Tech Stack
- **Frontend**: React (Vite), Tailwind CSS, React Router v6, Axios, Chart.js / `react-chartjs-2`.
- **Backend**: Node.js, Express.js, MongoDB + Mongoose, JWT + bcryptjs, PDFKit.

## 📦 Local Installation

### 1. Backend Setup
1. Navigate to `server/`: `cd server`
2. Install dependencies: `npm install`
3. Edit the `.env` file (MONGO_URI, JWT_SECRET).
4. Start the server: `npm run dev`

### 2. Frontend Setup
1. Navigate to `client/`: `cd client`
2. Install dependencies: `npm install`
3. Start the Vite development client: `npm run dev`

### 3. Usage
- Go to `http://localhost:5173`.
- Register an `Owner` account.
- Add Income and Expense records.
- View real-time aggregated metrics and Charts on the Dashboard.
- Draft professional Invoices and download them natively as securely formatted PDFs.

---
_A fully featured business utility demonstrating professional mastery over React, MongoDB pipelines, secure Auth, and complex CSS styling._
