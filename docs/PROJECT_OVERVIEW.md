# Farm2Buyer — Project Overview & Academic Architecture
### Tamil Nadu Farmer-First Agricultural Marketplace & Animal Digital Passport

---

## 📌 1. Project Abstract

**Farm2Buyer** (also known as *UzhavanLink*) is a specialized agricultural marketplace web application engineered specifically for the rural farming community of Tamil Nadu, India. It bridges the direct commercial divide between livestock farmers and agricultural buyers by eliminating exploitative middlemen and introducing three breakthrough innovations:

1. **Animal Digital Passport (`F2B-XXXXX`)**: A unique, verifiable digital medical identity card for every livestock animal, tracking veterinary checkups, vaccination compliance, lactation history, and ownership credentials.
2. **Animal Trust Score (0–100)**: A transparent algorithmic evaluation metric that measures animal credibility and farmer reliability across 5 objective parameters.
3. **AI-Powered Smart Price Estimator**: A Machine Learning subsystem employing a 200-tree **Random Forest Regressor** (R² = 0.9954) trained on historical Tamil Nadu shandy transaction records to compute fair market valuations and flag exploitative pricing.

Combined with an instant **Tamil (தமிழ்) and English bilingual interface**, **in-browser WebRTC voice calling**, **real-time chat**, and a **state-machine booking lifecycle**, Farm2Buyer delivers an institutional-grade platform designed for live academic project demonstration.

---

## 🛑 2. Problem Statement

Livestock trading in rural Tamil Nadu currently suffers from critical systemic bottlenecks:
- **Broker & Middleman Commission**: Brokers at physical cattle shandies (சந்தை) extract up to 15–20% commissions from smallholder farmers.
- **Asymmetric Information & Fraud**: Buyers have no verifiable way to confirm an animal's true age, health history, or past milk yield. Fake vaccination claims are rampant.
- **Price Manipulation**: Lack of market transparency forces distressed farmers to sell prized indigenous breeds (e.g., Kangayam, Umblachery) at arbitrary, undervalued prices.
- **Language & Digital Illiteracy**: Mainstream e-commerce apps are English-centric and alienate Tamil-speaking rural farmers.
- **Stressful Cattle Transportation**: Long-distance transport to distant weekly shandies without guaranteed buyers causes high animal stress, injury, and financial loss.

---

## 💡 3. Proposed Solution & Key Features

| Innovation | Implementation in Farm2Buyer | Impact |
|---|---|---|
| **0% Commission Policy** | Direct buyer-to-farmer communication via real-time WebSocket chat and WebRTC audio calling. | 100% of the sale value stays in the farmer's pocket. |
| **Animal Digital Passport** | Unique identifier (`F2B-10900+`) tied to photo, breed, age, weight, milk yield, TANUVAS veterinary logs, and vaccination dates. | Eliminates fraudulent claims and provides auditable health history. |
| **5-Factor Trust Score** | Automated mathematical scoring (0 to 100) combining government ID, health records, vaccinations, seller rating, and completeness. | Builds instant buyer trust without needing a third-party intermediary. |
| **Random Forest Price Estimator** | Scikit-learn ML pipeline analyzing 9 biological & market variables to recommend a fair price window (±15%). | Protects both farmers and buyers against irrational price gouging. |
| **Bilingual Localized UI** | Instant header toggle between English and Tamil (தமிழ்) with localized database attributes. | Maximum rural accessibility for farmers across Tamil Nadu. |
| **Structured Booking Lifecycle** | Finite State Machine (`AVAILABLE` -> `BOOKING_REQUESTED` -> `RESERVED` -> `SOLD`). | Prevents double bookings and secures buyer inspection appointments. |

---

## 🏗️ 4. Technical Architecture

```mermaid
graph TD
    subgraph Client_Layer["Frontend Layer (React 18 + Vite + Tailwind CSS)"]
        UI["UI Pages (Home, Marketplace, Passport, Chat, Dashboard)"]
        AuthCtx["AuthContext (JWT in localStorage)"]
        LangCtx["LanguageContext (EN / TA)"]
        Services["Frontend Services (Listing, Booking, PriceEstimator, Chat)"]
        WebRTC["WebRTC Audio Calling (RTCPeerConnection)"]
    end

    subgraph Server_Layer["Backend Layer (Node.js + Express + TypeScript)"]
        App["Express App (CORS, Static Uploads, JSON)"]
        Routes["REST API Routes (/api/auth, /api/listings, /api/animals, /api/chat)"]
        Controllers["Controllers (Listing, Animal, Auth, User, Admin)"]
        Validators["Input Validation Layer (listing.validator, auth.validator)"]
        SocketServer["Socket.io Server (Chat Messaging & WebRTC Signaling)"]
    end

    subgraph ML_Subsystem["Machine Learning Subsystem (Python 3.14 + Scikit-Learn)"]
        PredictPy["predict.py (CLI JSON Interface)"]
        TrainPy["train_model.py (Random Forest Regressor)"]
        Preproc["preprocessing.py (ColumnTransformer & Scaler)"]
        EvalPy["evaluate_model.py (MAE, RMSE, R² Analysis)"]
        JoblibModel["random_forest_pipeline.joblib (200 Trees)"]
    end

    subgraph Data_Layer["Data Layer (SQLite & Prisma ORM)"]
        Prisma["Prisma ORM Client (Singleton)"]
        DB[(SQLite dev.db - 7.4 MB Seeded Records)]
    end

    UI --> Services
    Services -->|HTTP / REST| Routes
    UI -->|WebSocket| SocketServer
    WebRTC <-->|Signaling Offer/Answer| SocketServer
    Routes --> Validators
    Validators --> Controllers
    Controllers --> Prisma
    Controllers -->|child_process.execFile| PredictPy
    PredictPy --> JoblibModel
    TrainPy --> Preproc
    TrainPy --> JoblibModel
    TrainPy --> DB
    Prisma --> DB
```

---

## 👥 5. Target User Roles & Permissions

1. **Farmer (விவசாயி)**:
   - Register farm details, land size, and village location.
   - Post livestock listings with photos, breed, age, weight, and milk capacity.
   - Automatically generate Animal Digital Passports.
   - Accept or reject buyer visit/booking requests.
   - Directly chat or call prospective buyers.
   - Mark listings as Sold upon deal completion.

2. **Buyer (வாங்குபவர்)**:
   - Browse marketplace with multi-faceted search (district, price, animal category).
   - Inspect Animal Digital Passports, medical records, and Trust Scores.
   - View AI Price recommendations to evaluate fair valuation.
   - Save listings to Wishlist.
   - Send booking requests for farm visits.
   - Communicate via in-app real-time chat and WebRTC audio call.

3. **Administrator (நிர்வாகி)**:
   - Verify government farmer credentials (e.g., Patta / Chitta / Aadhaar).
   - Moderate active marketplace listings and animal health logs.
   - Investigate user reports and take disciplinary action.
   - Monitor platform-wide metrics (total listings, volume, active users).

---

## 🎓 6. Academic Novelty Summary for Viva

During your evaluation, emphasize these points:
1. **End-to-End Type Safety**: Full TypeScript coverage across both frontend (React) and backend (Express + Prisma).
2. **Hybrid Intelligence**: Combination of algorithmic rule-based heuristics (Trust Score) with supervised Machine Learning (Random Forest Price Regressor).
3. **Resilient Architecture**: Zero-downtime ML integration — if Python or the joblib model is offline, the backend seamlessly falls back to a mathematical baseline without throwing 500 errors.
4. **Zero External DB Dependency**: Runs completely on embedded SQLite (`dev.db`) for immediate offline demonstrability anywhere, anytime.
