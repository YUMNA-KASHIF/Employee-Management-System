[README.md](https://github.com/user-attachments/files/26063382/README.md)
# 🏢 WorkForce — Employee Management System

A full-stack MERN (MongoDB, Express, React, Node.js) employee management system with complete CRUD operations, filtering, sorting, pagination, and a polished dark-themed UI.

---

## 📁 Project Structure

```
employee-management/
├── server/                   # Node.js + Express backend
│   ├── models/
│   │   └── Employee.js       # Mongoose schema & validation
│   ├── routes/
│   │   └── employees.js      # CRUD + stats API routes
│   ├── scripts/
│   │   └── seed.js           # Sample data seeder
│   ├── index.js              # Express app entry point
│   ├── .env.example          # Environment variable template
│   └── package.json
│
├── client/                   # React frontend
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── EmployeeForm.jsx    # Add/Edit modal form
│   │   │   ├── EmployeeTable.jsx   # Sortable data table
│   │   │   ├── FilterBar.jsx       # Search + filters
│   │   │   ├── Pagination.jsx      # Page controls
│   │   │   └── StatsCards.jsx      # Dashboard stats
│   │   ├── hooks/
│   │   │   └── useEmployees.js     # API state management
│   │   ├── utils/
│   │   │   └── api.js              # Axios API calls
│   │   ├── App.js
│   │   ├── App.css
│   │   └── index.js
│   └── package.json
│
├── package.json              # Root scripts (concurrently)
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** v18+
- **MongoDB** (local) or a MongoDB Atlas URI

### 1. Clone & Install

```bash
git clone <your-repo>
cd employee-management

# Install all dependencies (server + client)
npm run install:all

# Also install root dev dependencies
npm install
```

### 2. Configure Environment

```bash
cd server
cp .env.example .env
```

Edit `server/.env`:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/employee_management
```

> For **MongoDB Atlas**, replace the URI with your connection string:
> `MONGO_URI=mongodb+srv://<user>:<password>@cluster0.mongodb.net/employee_management`

### 3. Seed Sample Data (Optional)

```bash
npm run seed
```

This creates 15 sample employees across all departments.

### 4. Run the App

```bash
# Run both server and client concurrently
npm run dev
```

Or run separately:
```bash
# Terminal 1 — Backend (port 5000)
npm run dev:server

# Terminal 2 — Frontend (port 3000)
npm run dev:client
```

Open **http://localhost:3000** in your browser.

---

## 🔌 API Reference

Base URL: `http://localhost:5000/api`

| Method | Endpoint              | Description                        |
|--------|-----------------------|------------------------------------|
| GET    | `/employees`          | List employees (filter/sort/page)  |
| GET    | `/employees/stats`    | Dashboard statistics               |
| GET    | `/employees/:id`      | Get single employee                |
| POST   | `/employees`          | Create employee                    |
| PUT    | `/employees/:id`      | Update employee                    |
| DELETE | `/employees/:id`      | Delete employee                    |
| GET    | `/health`             | Health check                       |

### Query Parameters for `GET /employees`

| Param        | Type   | Description                             |
|--------------|--------|-----------------------------------------|
| `search`     | string | Search name, email, role                |
| `department` | string | Filter by department                    |
| `status`     | string | Filter by status (Active/Inactive/etc.) |
| `sort`       | string | Field to sort by (prefix `-` for desc)  |
| `page`       | number | Page number (default: 1)                |
| `limit`      | number | Items per page (default: 10)            |

---

## 👤 Employee Schema

| Field       | Type   | Required | Notes                              |
|-------------|--------|----------|------------------------------------|
| `name`      | String | ✅       | 2–100 characters                   |
| `email`     | String | ✅       | Unique, valid email format         |
| `role`      | String | ✅       | Job title / position               |
| `department`| String | ✅       | Enum: Engineering, Marketing, etc. |
| `salary`    | Number | ✅       | Must be ≥ 0                        |
| `status`    | String | —        | Active / Inactive / On Leave       |
| `phone`     | String | —        | Valid phone number format          |
| `startDate` | Date   | ✅       | Employment start date              |

---

## ✨ Features

### Backend
- ✅ Full CRUD API with Express
- ✅ Mongoose schema validation
- ✅ Server-side filtering, sorting, pagination
- ✅ Aggregation pipeline for stats (avg salary, payroll, dept counts)
- ✅ Duplicate email detection
- ✅ Text index for fast searching

### Frontend
- ✅ Responsive dark-themed UI (Sora + DM Mono fonts)
- ✅ Dashboard stats cards (total, active, avg salary, payroll)
- ✅ Real-time search with debounce
- ✅ Filter by department and status
- ✅ Sortable table columns
- ✅ Paginated results
- ✅ Add / Edit employee modal with validation
- ✅ Inline delete confirmation
- ✅ Toast notifications for all actions
- ✅ Loading skeletons
- ✅ Department-colored avatars and badges
- ✅ Mobile responsive layout

---

## 🛠 Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, Axios, react-hot-toast  |
| Backend   | Node.js, Express 4                |
| Database  | MongoDB, Mongoose 8               |
| Styling   | Pure CSS with CSS variables       |
| Icons     | Lucide React                      |
| Dev Tools | Nodemon, Concurrently             |
