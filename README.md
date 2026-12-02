# Farm2Buyer (UzhavanLink) — Tamil Nadu Farmer-First Agricultural Marketplace & Animal Digital Passport

> **An Institutional-Grade Full-Stack & Machine Learning Solution for Livestock Trading Transparency**  
> *Developed for Individual SOP Project Review & Live Academic Demonstration*

---

## 📌 1. Project Title & Objective

**Farm2Buyer** is a production-style, bilingual agricultural marketplace engineered specifically for the rural farming community of Tamil Nadu, India. 

**Core Objective**: Eliminate the 15–20% commission extracted by physical livestock middlemen and eliminate fraud in livestock transactions by providing:
1. **Animal Digital Passport (`F2B-XXXXX` / `UL-XXXXX`)** — an auditable medical identity card for cattle, buffaloes, goats, and poultry.
2. **Animal Trust Score (0–100)** — an algorithmic rating assessing farmer credibility and veterinary compliance.
3. **Smart Price Estimator** — a 200-tree **Random Forest Regressor** Machine Learning model (R² = 0.9954) delivering fair valuation bands.
4. **0% Commission Direct Marketplace** — real-time WebSocket chat and WebRTC audio calling with a finite state machine booking lifecycle.

---

## 🛑 2. Problem Statement & Proposed Solution

### The Problem in Rural Tamil Nadu
- **Middlemen Exploitation**: Brokers at weekly cattle shandies (சந்தை) extract steep commissions from smallholder farmers.
- **Information Asymmetry**: Buyers have no reliable way to verify an animal's true age, health records, or past milk yield. Fake vaccination claims are widespread.
- **Price Manipulation**: Lack of market transparency forces distressed farmers to sell prized indigenous cattle breeds (e.g., Kangayam, Umblachery) at arbitrary, undervalued prices.
- **Digital Exclusion**: English-centric digital platforms alienate rural Tamil farmers.

### Our Solution
- **Direct 0% Commission Trading**: Farmers list livestock and agricultural produce; buyers connect directly via in-app chat or browser WebRTC audio calling.
- **Permanent Digital Passport**: Medical logs, TANUVAS veterinary checkups, vaccination history, and lactation records are digitally signed and immutable.
- **5-Factor Trust Score**: Mathematical scoring (0–100) combining government identity verification, medical checkups, vaccination compliance, seller rating, and profile completeness.
- **Supervised ML Valuation**: Scikit-learn Random Forest Regressor predicts fair price baselines and assigns dynamic status tags (`FAIR MARKET PRICE`, `GREAT DEAL`, or `ABOVE MARKET PRICE`).
- **Bilingual Interface**: Seamless header switch between English and Tamil (தமிழ்).

---

## 🛠️ 3. Technology Stack by Layer

| System Layer | Technology / Tool | Role & Responsibility |
|---|---|---|
| **Page Structure** | **HTML5** | Semantic DOM elements, accessibility, and metadata. |
| **Styling & UI Design** | **Tailwind CSS + Lucide Icons** | Responsive, modern utility styling with green/emerald agricultural theme. |
| **Application Logic** | **TypeScript (Strict Mode)** | End-to-end type safety across both frontend and backend. |
| **Frontend Framework** | **React 18 + Vite** | Single-Page Application (SPA) with hot reload and component modularity. |
| **Backend Runtime** | **Node.js (v18+)** | High-performance asynchronous JavaScript/TypeScript execution environment. |
| **REST API Server** | **Express.js** | RESTful route handling, middleware pipelines, CORS, and static file serving. |
| **Database ORM** | **Prisma ORM** | Type-safe database queries, schema migrations, and relation joins. |
| **Database Engine** | **SQLite (`backend/prisma/dev.db`)** | Embedded, zero-configuration local SQL database (7.4 MB seeded records). |
| **Real-Time Messaging** | **Socket.io** | WebSocket connection for instant chat message broadcasting and WebRTC signaling. |
| **In-App Voice Calling**| **WebRTC (`RTCPeerConnection`)** | Browser-to-browser peer-to-peer audio calls without sharing mobile numbers. |
| **Machine Learning** | **Python 3.12+ & Scikit-Learn** | 200-tree `RandomForestRegressor`, `ColumnTransformer`, `StandardScaler`, `joblib`. |
| **Process Runner** | **Concurrently** | Single-command root execution of both frontend and backend dev servers. |

---

## 📂 4. Project Folder Structure

```
Farm2Buyer/
│
├── README.md                   # Main beginner-friendly documentation (this file)
├── package.json                # Root package runner with concurrently scripts
├── .gitignore                  # Git ignore rules for node_modules, builds, and logs
├── .env.example                # Global environment variables reference template
│
├── frontend/                   # React 18 + Vite + Tailwind Client
│   ├── package.json
│   ├── index.html
│   ├── vite.config.ts
│   ├── tsconfig.json
│   ├── public/                 # Static illustrations and logo assets
│   └── src/
│       ├── main.tsx            # Vite root entry
│       ├── App.tsx             # Master layout, router provider, and auth wraps
│       ├── assets/             # Rural TN agricultural photography assets
│       ├── components/         # Modular UI components
│       │   ├── common/         # BackButton, Shared elements
│       │   ├── layout/         # Navbar, Sidebar, Footer
│       │   └── marketplace/    # ListingCard, DigitalPassportCard, TrustScoreCard, SmartPriceBadge
│       ├── pages/              # 18 Full feature pages (Home, Marketplace, ProductDetail, etc.)
│       ├── context/            # AuthContext (JWT) and LanguageContext (EN/TA)
│       ├── services/           # Axios API modules (listing, booking, auth, chat, priceEstimator)
│       ├── routes/             # AppRoutes central router configuration
│       ├── types/              # Comprehensive TypeScript interfaces
│       ├── translations/       # English and Tamil localized strings dictionary
│       └── utils/              # Category definitions and helper functions
│
├── backend/                    # Express + TypeScript + Prisma Server
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env                    # Active backend environment variables (PORT, DB, JWT)
│   ├── prisma/
│   │   ├── schema.prisma       # 14 Prisma entity models and relations
│   │   ├── dev.db              # 7.4 MB pre-seeded SQLite database
│   │   └── seed.ts             # Seeding script for demo accounts and listings
│   └── src/
│       ├── server.ts           # HTTP server and Socket.io listener bootstrap
│       ├── app.ts              # Express configuration, middleware, and route mounting
│       ├── config/             # Config loader and singleton Prisma client (db.ts)
│       ├── routes/             # REST endpoints (auth, listing, animal, chat, admin, priceEstimator)
│       ├── controllers/        # Request/response controllers
│       ├── services/           # SmartPrice service (invokes Python ML) and TrustScore service
│       ├── middleware/         # JWT authentication and role authorization middleware
│       ├── validators/         # Input validators (listing.validator, auth.validator)
│       ├── socket/             # Socket.io chat handlers and WebRTC audio signaling
│       ├── utils/              # Distance calculator (Haversine) and Passport ID generator
│       └── types/              # Backend type definitions
│
├── ml/                         # Scikit-Learn Machine Learning Subsystem
│   ├── README.md               # ML architecture and training guide
│   ├── requirements.txt        # Python ML libraries (scikit-learn, pandas, numpy, joblib)
│   ├── train_model.py          # Trains the 200-tree Random Forest Regressor
│   ├── predict.py              # CLI inference engine called by Express backend
│   ├── preprocessing.py        # ColumnTransformer, Imputer, and StandardScaler pipeline
│   ├── evaluate_model.py       # Evaluation script computing MAE, RMSE, and R²
│   ├── dataset_generator.py    # Generates synthetic historical market data
│   ├── datasets/               # Schema documentation for PriceHistory table
│   └── models/
│       ├── random_forest_pipeline.joblib  # Serialized scikit-learn model artifact
│       └── metrics.json        # Evaluation metrics JSON (R² = 0.9954)
│
├── docs/                       # Complete Academic Documentation Suite
│   ├── PROJECT_OVERVIEW.md     # Abstract, problem statement, and system architecture
│   ├── MODULE_GUIDE.md         # Master viva lookup table mapping 17 modules to code
│   ├── DATABASE_SCHEMA.md      # ERD, 14 table schemas, constraints, and seed data
│   ├── API_REFERENCE.md        # Comprehensive REST API manual with sample payloads
│   ├── ML_MODEL_GUIDE.md       # ML mathematical theory, features, and Q&A
│   └── LIVE_DEMO_GUIDE.md      # Step-by-step viva demonstrations and live code edits
│
└── scripts/                    # Automation & Startup Scripts
    ├── dev.ps1                 # Single-click PowerShell startup script
    └── check-project.ps1       # Automated 6-point project sanity verification script
```

---

## ⚙️ 5. Prerequisites

Before running the project, ensure you have installed:
1. **Node.js**: `v18.0.0` or higher (Recommended: `v20.x` or `v22.x`)
2. **npm**: `v9.x` or higher (comes bundled with Node.js)
3. **Python**: `v3.10` or higher (with `pip`)
4. **Operating System**: Windows 10/11, macOS, or Linux

Verify in your terminal:
```bash
node -v
npm -v
python --version
```

---

## 🚀 6. Installation & Setup Instructions

### Step 1: Install Dependencies
From the project root directory (`Farm2Buyer`):
```bash
npm run install:all
```
This automatically installs node dependencies for both `backend` and `frontend`.

### Step 2: Install Python ML Libraries
```bash
pip install -r ml/requirements.txt
```

### Step 3: Verify Environment Files
The project comes pre-configured with active development settings:
- Backend: `backend/.env` (configured for port `5000` and SQLite `file:./dev.db`)
- Reference template: `.env.example` at root.

### Step 4: Run Automated Sanity Check
Before starting, run our automated 6-point verification tool:
```powershell
powershell -ExecutionPolicy Bypass -File scripts/check-project.ps1
```
You should see: `✅ ALL SYSTEMS OPERATIONAL - READY FOR LIVE DEMONSTRATION!`

---

## ▶️ 7. Starting the Project (One-Command Startup)

### Preferred Method (One Terminal):
In the project root, simply run:
```bash
npm run dev
```
*Alternatively, on Windows PowerShell run*:
```powershell
.\scripts\dev.ps1
```

Both servers start simultaneously:
- 🌐 **Frontend (Vite React)**: `http://localhost:5173`
- ⚙️ **Backend API (Express)**: `http://localhost:5000`
- 📡 **Health Check Endpoint**: `http://localhost:5000/api/health`

### Starting Components Separately (If Preferred):
- **Backend Only**: `cd backend && npm run dev`
- **Frontend Only**: `cd frontend && npm run dev`
- **ML Evaluation**: `cd ml && python evaluate_model.py`
- **ML Retraining**: `cd ml && python train_model.py`

---

## 🔑 8. Pre-Seeded Demonstration Accounts (for Viva)

Use these accounts to demonstrate role-based access during your project review:

| Account Role | Email / Username | Password | District | Key Features to Showcase |
|---|---|---|---|---|
| **Farmer (விவசாயி)** | `muthusamy@farm2buyer.tn` | `farmer123` | Erode | Owns Kangayam Cow (Passport `UL-10901`), Trust Score 92, adds listings, manages booking requests. |
| **Buyer (வாங்குபவர்)** | `ramesh@gmail.com` | `farmer123` | Coimbatore | Browses marketplace, saves to Wishlist, sends visit requests, chats with farmer. |
| **Admin (நிர்வாகி)** | `admin@farm2buyer.tn` | `admin123` | Chennai | Verifies government documents, moderates listings, reviews user reports. |

---

## 🔬 9. Live Viva Demonstration Quick-Reference

For detailed step-by-step scripts with exact line numbers, open [docs/LIVE_DEMO_GUIDE.md](file:///c:/Users/tamil988/Documents/SOP%20PROJECT/docs/LIVE_DEMO_GUIDE.md):

- **Demo A**: Change heading in `frontend/src/pages/Home.tsx` to show Vite hot reload.
- **Demo B**: Change title character limit in `backend/src/validators/listing.validator.ts` and test HTTP 400 error.
- **Demo C**: Add price filter `< 70000` in `backend/src/controllers/listing.controller.ts` and inspect marketplace.
- **Demo D**: Trace booking lifecycle (`AVAILABLE` -> `BOOKING_REQUESTED` -> `RESERVED` -> `SOLD`).
- **Demo E**: Modify price badge text in `frontend/src/components/SmartPriceBadge.tsx`.
- **Demo F**: Run `python ml/evaluate_model.py` and explain the 200-tree Random Forest Regressor.
- **Demo G**: Trace an Animal Digital Passport request from UI to Prisma SQLite database.

---

## 🛠️ 10. Troubleshooting Common Issues

### 1. Port 5000 or 5173 Already in Use:
Find and kill the process holding the port:
```powershell
# In PowerShell:
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process -Force
```

### 2. Python Command Not Found:
Ensure Python is added to your Windows system `PATH`. Alternatively, test with `py ml/predict.py`.

### 3. Database Reset / Reseeding:
If you ever want to reset the SQLite database back to original seeded data:
```bash
cd backend
npx prisma db push --force-reset
npm run prisma:seed
```

---

## 📄 License & Academic Integrity

This project is developed as an academic individual SOP Capstone Project. All historical shandy benchmark rates and sample veterinary records are prepared for demonstration and educational purposes.
#   f a r m 2 b u y e r  
 