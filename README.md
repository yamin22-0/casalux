# CasaLux — Luxury Real Estate Platform

A premium, production-level real estate SaaS platform built with React + JSON Server.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm 9+

### Installation

```bash
# 1. Install dependencies
npm install

# 2. Start JSON Server (fake REST API) in one terminal
npm run server

# 3. Start React dev server in another terminal
npm run dev

# OR run both simultaneously
npm run start
```

App runs at: **http://localhost:5173**  
API runs at: **http://localhost:3001**

---

## 🔑 Demo Credentials

| Role  | Email                  | Password    |
|-------|------------------------|-------------|
| User  | alex@example.com       | password123 |
| Admin | admin@casalux.com      | admin123    |

---

## 🏗️ Tech Stack

| Layer      | Technology                              |
|------------|-----------------------------------------|
| Framework  | React 18 + Vite                         |
| Routing    | React Router v6                         |
| UI         | Material UI (MUI) v5                    |
| Database   | JSON Server (fake REST API)             |
| HTTP       | Axios                                   |
| Charts     | Recharts                                |
| Icons      | Lucide React                            |
| Toasts     | React Hot Toast                         |
| Fonts      | Cormorant Garamond + DM Sans            |

---

## 📁 Project Structure

```
src/
├── components/       # Shared UI components
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── HouseCard.jsx
│   ├── ServiceCard.jsx
│   ├── BookingForm.jsx
│   ├── StatusBadge.jsx
│   ├── LoadingSkeleton.jsx
│   └── ThemeToggle.jsx
│
├── pages/            # Public-facing pages
│   ├── LandingPage.jsx
│   ├── HousesPage.jsx
│   ├── HouseDetailPage.jsx
│   ├── ServicesPage.jsx
│   ├── Login.jsx
│   └── Signup.jsx
│
├── user/             # Authenticated user portal
│   ├── UserDashboard.jsx
│   ├── UserHouses.jsx
│   ├── BookingStatus.jsx
│   └── IssueReport.jsx
│
├── admin/            # Admin portal
│   ├── AdminLogin.jsx
│   ├── AdminDashboard.jsx
│   ├── Analytics.jsx
│   ├── Appointments.jsx
│   ├── ManageHouses.jsx
│   └── IssueManagement.jsx
│
├── context/          # React context providers
│   ├── AuthContext.jsx
│   ├── HouseContext.jsx
│   ├── BookingContext.jsx
│   └── ThemeContext.jsx
│
├── services/
│   └── api.js        # Axios API layer
│
├── routes/
│   └── AppRoutes.jsx # Route definitions
│
├── data/
│   └── db.json       # JSON Server database
│
└── utils/
    └── dateHelpers.js
```

---

## ✨ Features

### Public
- Cinematic hero section with luxury imagery
- Property search & filtering
- Detailed property pages with image sliders
- Services overview
- Testimonials & statistics

### User Portal (`/dashboard`)
- Browse all properties
- Book available properties (max 1-month stay)
- Track booking status (Pending / Confirmed / Rejected / Completed)
- Report maintenance issues

### Admin Portal (`/admin/dashboard`)
- **Analytics**: Bar chart (monthly bookings), Pie chart (occupancy), stat cards
- **Appointments**: Confirm / reject bookings, process checkouts
- **Properties**: Full CRUD — add, edit, delete properties
- **Issues**: Track and resolve maintenance reports

### UX
- 🌙 Dark / ☀️ Light mode toggle
- Skeleton loaders
- Toast notifications
- Responsive design (mobile → desktop)
- Protected routes for user & admin

---

## 🎨 Design Language

- **Fonts**: Cormorant Garamond (display) + DM Sans (body)
- **Palette**: Deep charcoal, muted gold (`#C9A96E`), copper (`#B87333`)
- **Style**: Luxury / refined minimal — inspired by Airbnb and high-end real estate platforms

---

## 📡 API Endpoints (JSON Server)

| Method | Endpoint          | Description           |
|--------|-------------------|-----------------------|
| GET    | /houses           | List all properties   |
| GET    | /houses/:id       | Get single property   |
| POST   | /houses           | Create property       |
| PUT    | /houses/:id       | Update property       |
| DELETE | /houses/:id       | Delete property       |
| GET    | /bookings         | List bookings         |
| POST   | /bookings         | Create booking        |
| PUT    | /bookings/:id     | Update booking status |
| GET    | /issues           | List issues           |
| POST   | /issues           | Create issue          |
| PUT    | /issues/:id       | Update issue status   |
| GET    | /users            | List users            |
| POST   | /users            | Register user         |
| GET    | /admins           | List admins           |

---

*CasaLux Platform — Excellence in Real Estate*
