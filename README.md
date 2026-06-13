# 🚗 GarageHub Pro

**Premium vehicle ownership management SaaS platform.**  
Track service history, fuel efficiency, expenses, insurance, reminders, and documents across your entire garage.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🏎️ Multi-Vehicle Garage | Unlimited vehicles with health scores, cover photos, and favorite flagging |
| 🔧 Service Timeline | Interactive timeline of all service records with cost tracking |
| ⛽ Fuel Analytics | Per-fill logs with automatic km/L efficiency calculations and trend charts |
| 💰 Expense Tracker | Categorized expenses with PieChart breakdown by category |
| 🔔 Smart Reminders | Date and mileage-based reminders with priority levels |
| 🛡️ Insurance Manager | Policy tracking with expiry alerts and renewal countdown |
| 📁 Document Vault | Cloudinary-backed file storage for registrations, warranties, invoices |
| 📊 Analytics | 12-month trend charts, cost distribution, efficiency metrics |
| 👑 Admin Panel | User management, platform stats, role control, reports |
| 🌙 Dark Mode | Full dark/light mode with persisted preference |

---

## 🛠️ Tech Stack

### Frontend
- **React 18** + Vite 5 + React Router DOM v6
- **Redux Toolkit** + redux-persist (selective hydration)
- **Tailwind CSS v4** (CSS-first @theme, no config file)
- **Framer Motion** — page transitions, micro-animations
- **Recharts** — AreaChart, BarChart, PieChart dashboards
- **React Hook Form** + Zod — schema validation
- **React Dropzone** — drag-and-drop image/document uploads
- **React Hot Toast** — notifications

### Backend
- **Node.js** + Express.js
- **MongoDB** + Mongoose (with virtual fields, pre-save hooks)
- **JWT** (access + refresh token rotation with silent refresh)
- **Cloudinary** — image and document storage
- **Multer** + multer-storage-cloudinary
- **Nodemailer** — password reset and welcome emails
- **Helmet** + CORS + express-rate-limit — security

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)
- Cloudinary account (free tier works)

### 1. Clone & install

```bash
git clone https://github.com/yourname/garagehub-pro.git
cd garagehub-pro

# Install backend deps
cd backend && npm install

# Install frontend deps
cd ../frontend && npm install
```

### 2. Configure environment

```bash
# Backend
cp backend/.env.example backend/.env
# Fill in: MONGODB_URI, JWT_SECRET, CLOUDINARY_*, EMAIL_*

# Frontend (optional)
cp frontend/.env.example frontend/.env
```

### 3. Seed the database

```bash
cd backend
npm run seed
```

This creates:
- **Admin**: `admin@garagehubpro.com` / `Admin@123456`
- **Demo**: `demo@garagehubpro.com` / `Demo@123456`

### 4. Start development servers

```bash
# Terminal 1 - Backend (port 5000)
cd backend && npm run dev

# Terminal 2 - Frontend (port 5173)
cd frontend && npm run dev
```

Open `http://localhost:5173`

### 5. Docker (alternative)

```bash
cp backend/.env.example backend/.env
# Fill in required env vars
docker-compose up -d
```

---

## 📁 Project Structure

```
garagehub-pro/
├── backend/
│   ├── config/          # DB + Cloudinary setup
│   ├── controllers/     # Route handlers
│   ├── middleware/      # Auth, error handler, rate limiter
│   ├── models/          # Mongoose schemas
│   ├── routes/          # Express routers
│   ├── services/        # Health score, notifications, email
│   ├── utils/           # Token generation, pagination, seed
│   └── server.js        # Entry point
│
├── frontend/
│   └── src/
│       ├── components/  # Reusable UI components
│       │   └── navigation/
│       ├── layouts/     # AppLayout, PublicLayout
│       ├── pages/
│       │   ├── admin/   # AdminDashboard, AdminUsers, AdminReports
│       │   ├── app/     # All authenticated app pages
│       │   ├── auth/    # Login, Register, ForgotPassword, ResetPassword
│       │   └── public/  # Home, Features, Pricing, About, etc.
│       ├── redux/
│       │   ├── store.js
│       │   └── slices/  # 10 Redux slices
│       └── services/    # Axios service layer
│
└── docker-compose.yml
```

---

## 🔌 API Endpoints

### Auth
| Method | Route | Description |
|---|---|---|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| POST | `/api/auth/refresh-token` | Silent token refresh |
| POST | `/api/auth/forgot-password` | Send reset email |
| POST | `/api/auth/reset-password/:token` | Reset password |
| PUT | `/api/auth/change-password` | Change password (auth) |
| GET | `/api/auth/me` | Get current user |

### Vehicles
| Method | Route | Description |
|---|---|---|
| GET | `/api/vehicles` | List vehicles (search, filter, paginate) |
| POST | `/api/vehicles` | Add vehicle (with cover image) |
| GET | `/api/vehicles/:id` | Get vehicle details |
| PUT | `/api/vehicles/:id` | Update vehicle |
| DELETE | `/api/vehicles/:id` | Delete vehicle + all records |
| PATCH | `/api/vehicles/:id/favorite` | Toggle favorite |
| GET | `/api/vehicles/:id/health` | Get health score |
| GET | `/api/vehicles/:id/timeline` | Get event timeline |

### Nested Vehicle Resources
All nested under `/api/vehicles/:vehicleId/`:
- `services` — CRUD service records
- `fuel` — CRUD fuel logs + analytics
- `expenses` — CRUD expenses
- `reminders` — CRUD + mark complete
- `insurance` — CRUD insurance policies
- `documents` — Upload + delete documents

### Notifications
| Method | Route |
|---|---|
| GET | `/api/notifications` |
| PATCH | `/api/notifications/:id/read` |
| PATCH | `/api/notifications/read-all` |
| DELETE | `/api/notifications/:id` |

### Admin (admin role only)
| Method | Route |
|---|---|
| GET | `/api/admin/stats` |
| GET | `/api/admin/users` |
| PATCH | `/api/admin/users/:id/role` |
| DELETE | `/api/admin/users/:id` |
| GET | `/api/admin/reports` |

---

## 🏥 Vehicle Health Score

Calculated from 4 weighted factors:

| Factor | Weight | Logic |
|---|---|---|
| Service Consistency | 30% | Recent service within 6 months = 100% |
| Insurance Status | 30% | Active policy with 30+ days remaining = 100% |
| Document Completeness | 20% | 5+ documents = 100% |
| Maintenance Frequency | 20% | 10+ total services = 100% |

Score is cached for 24 hours per vehicle.

---

## 🎨 Design System

Brand colors (defined in `index.css` `@theme`):
- **Blue**: `#2563EB` / `#3B82F6`
- **Sky**: `#0EA5E9` / `#38BDF8`
- **Accent**: `#F59E0B`
- **Success**: `#10B981`
- **Danger**: `#F43F5E`

All dynamic color values use inline `style` props.  
Static layout uses Tailwind v4 utility classes.

---

## 🔐 Security

- JWT access tokens (7d) + refresh tokens (30d) with rotation
- HTTP-only cookies for token storage
- Rate limiting: 200/15min general, 10/15min auth
- Helmet security headers
- CORS configured to frontend origin only
- bcryptjs password hashing (salt rounds: 12)
- Input sanitization via express-validator

---

## 📜 License

MIT © 2025 GarageHub Pro
