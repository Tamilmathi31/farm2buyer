# Farm2Buyer — Live Review & Viva Demonstration Guide
### Step-by-Step Code Walkthrough & Safe Live Modification Recipes

This guide is designed for your individual SOP project review. If your guide asks you to open a file, modify a feature live, or explain how a module functions, follow these exact scripts.

---

## ⚡ Quick Start for Live Demo

Open PowerShell in the project root (`c:\Users\tamil988\Documents\SOP PROJECT`) and run:
```powershell
npm run dev
```
- **Frontend Live URL**: `http://localhost:5173`
- **Backend API URL**: `http://localhost:5000`
- **API Health Check**: `http://localhost:5000/api/health`

---

## 🎬 Demonstration A: Change Frontend Heading & Demonstrate Vite Hot Reload

- **Objective**: Prove that the frontend is a modern React 18 single-page app with instant Hot Module Replacement (HMR).
- **File to Open**: `frontend/src/pages/Home.tsx`
- **Search for**: `<h1 className="text-4xl md:text-5xl font-extrabold`
- **What Small Change to Make**:
  Change:
  ```tsx
  {t.heroTitle}
  ```
  to:
  ```tsx
  "Farm2Buyer: Live SOP Project Review Demo"
  ```
- **How to Test**: Save the file (`Ctrl + S`) while having `http://localhost:5173` open in your browser.
- **Expected Result**: Without refreshing the browser window, the main hero heading instantly updates on the screen in less than 200 milliseconds.
- **How to Undo**: Change back to `{t.heroTitle}` and save.

---

## 🎬 Demonstration B: Change Listing Validation Rule & Test Error Handling

- **Objective**: Demonstrate that input validation is strictly enforced on the backend.
- **File to Open**: `backend/src/validators/listing.validator.ts`
- **Search for**: `Rule 1: Title is required`
- **What Small Change to Make**:
  Increase minimum required title characters from 3 to 10:
  ```typescript
  // Before:
  if (!body.title || typeof body.title !== 'string' || body.title.trim().length < 3) {

  // Change to:
  if (!body.title || typeof body.title !== 'string' || body.title.trim().length < 10) {
    errors.push('Listing title must be at least 10 characters for SOP review.');
  }
  ```
- **How to Test**:
  1. Login as Farmer (`muthusamy@farm2buyer.tn` / `farmer123`).
  2. Navigate to `http://localhost:5173/add-listing`.
  3. Enter a short title like `"Cow"` and click Submit.
- **Expected Result**: The backend rejects the request with HTTP 400 and returns: `"Listing title must be at least 10 characters for SOP review."`
- **How to Undo**: Restore `< 3` and default error message.

---

## 🎬 Demonstration C: Change Marketplace Filter & Show Result

- **Objective**: Show how dynamic Prisma queries are assembled based on frontend filters.
- **File to Open**: `backend/src/controllers/listing.controller.ts`
- **Search for**: `export const getListings`
- **What Small Change to Make**:
  Locate line ~35:
  ```typescript
  // Force default search to prioritize Kangayam breed:
  if (district && district !== "All") {
    where.locationDistrict = district as string;
  }
  ```
  Add a temporary custom filter override:
  ```typescript
  // SOP DEMO: Only show listings under ₹70,000
  where.price = { lte: 70000 };
  ```
- **How to Test**: Save file, open `http://localhost:5173/marketplace`.
- **Expected Result**: Expensive listings (like horses or high-yield buffaloes > ₹70,000) disappear from the marketplace list, leaving only affordable livestock under ₹70,000.
- **How to Undo**: Remove the `where.price = { lte: 70000 };` line and save.

---

## 🎬 Demonstration D: Change Booking Status Logic & Test Lifecycle

- **Objective**: Demonstrate the transaction state machine and access control.
- **File to Open**: `backend/src/controllers/listing.controller.ts`
- **Search for**: `export const acceptBookingRequest`
- **Trace the Logic**:
  Explain to the guide:
  1. A buyer clicks "Request Visit" on `ProductDetail.tsx`.
  2. The server creates a `BookingRequest` entity with status `PENDING` and sets `Listing.status = "BOOKING_REQUESTED"`.
  3. When the farmer clicks "Accept", `acceptBookingRequest` executes an atomic transaction:
     - Updates `BookingRequest.status` to `"ACCEPTED"`.
     - Updates `Listing.status` to `"RESERVED"`.
     - Sets `Listing.reservedById = buyerId`.
  4. Now, other buyers will see the badge `"RESERVED"` and cannot request a visit.
  5. When the farmer confirms the physical transaction, they click "Mark as Sold" which sets `Listing.status = "SOLD"`.

---

## 🎬 Demonstration E: Change Price-Estimator Display Label & Show Result

- **Objective**: Show the coupling between ML estimation response and frontend UI badges.
- **File to Open**: `frontend/src/components/SmartPriceBadge.tsx`
- **Search for**: `case 'FAIR':`
- **What Small Change to Make**:
  ```tsx
  // Change:
  text: 'Fair Market Price',

  // To:
  text: '✓ Fair Price Verified by SOP ML Model',
  ```
- **How to Test**: Save and view any cow product detail page (e.g., `http://localhost:5173/product/<id>`).
- **Expected Result**: The green badge immediately re-renders displaying `"✓ Fair Price Verified by SOP ML Model"`.
- **How to Undo**: Change back to `'Fair Market Price'` and save.

---

## 🎬 Demonstration F: Explain Where Random Forest Model is Trained & Where Prediction Occurs

- **Objective**: Explain the Machine Learning architecture to the guide.
- **Step 1 - Training Script**: Open `ml/train_model.py`.
  - Explain lines 30–38: `SELECT animalType, breed, age, weight, milkYield... FROM PriceHistory`.
  - Explain lines 68–84: `ColumnTransformer` with `StandardScaler` for continuous numbers and `OneHotEncoder` for breeds/districts.
  - Explain lines 87–94: `RandomForestRegressor(n_estimators=200, max_depth=16)`.
  - Explain lines 125–127: Serializing the trained pipeline to `ml/models/random_forest_pipeline.joblib`.
- **Step 2 - Evaluation Script**: Open terminal and run:
  ```powershell
  python ml/evaluate_model.py
  ```
  Show the resulting table: R² score = **0.9954**, MAE = **₹1,860.91**, and breakdown across 9 animal categories.
- **Step 3 - Inference Engine**: Open `ml/predict.py`.
  - Explain how `joblib.load()` executes inference in under 50 milliseconds.
- **Step 4 - Backend Bridge**: Open `backend/src/services/smartPrice.service.ts`.
  - Point to `runPythonPredict()`: Node.js runs `child_process.execFile("python", [scriptPath, jsonPayload])` and receives the prediction asynchronously.

---

## 🎬 Demonstration G: Explain a Prisma Model & Trace a Request From Frontend to Database

- **Objective**: Full-stack end-to-end request tracing.
- **Scenario**: A user views a Kangayam Cow (`Animal Digital Passport`).
- **Step 1 (Database)**: Open `backend/prisma/schema.prisma` lines 68–101.
  - Point out `model Animal`: fields `animalId`, `breed`, `milkDailyLiters`, `trustScore`, and relations `healthRecords` and `vaccinations`.
- **Step 2 (Backend Route)**: Open `backend/src/routes/animal.routes.ts`.
  - Route: `router.get("/passport/:animalId", getAnimalPassport)`.
- **Step 3 (Controller & Query)**: Open `backend/src/controllers/animal.controller.ts`.
  - Show Prisma query:
    ```typescript
    const animal = await prisma.animal.findUnique({
      where: { animalId },
      include: {
        farmer: { select: { id: true, name: true, phone: true } },
        healthRecords: { orderBy: { recordDate: "desc" } },
        vaccinations: { orderBy: { dateAdministered: "desc" } }
      }
    });
    ```
- **Step 4 (Frontend Service)**: Open `frontend/src/services/listing.service.ts` or `frontend/src/services/api.ts`.
  - Show Axios request: `api.get('/animals/passport/UL-10901')`.
- **Step 5 (Frontend UI)**: Open `frontend/src/pages/DigitalPassport.tsx`.
  - Show how data renders the **F2B Passport Card**, TANUVAS medical record history, and vaccination compliance badges.

---

## 📋 Viva Review Checklist (Print / Keep Open)

- [ ] Project starts with a single command: `npm run dev`
- [ ] Both frontend (`:5173`) and backend (`:5000`) are running without errors.
- [ ] Database `backend/prisma/dev.db` is loaded (7.4 MB).
- [ ] Demo credentials work: `muthusamy@farm2buyer.tn` (Farmer) and `ramesh@gmail.com` (Buyer).
- [ ] Tamil / English language toggle switches instantly on header.
- [ ] Digital Passport (`UL-10901`) shows photo, medical logs, and vaccination dates.
- [ ] Trust Score displays breakdown: 92/100 (Grade A).
- [ ] AI Price Estimator returns Fair Price with Random Forest metrics.
- [ ] Automated health-check script passes: `powershell -ExecutionPolicy Bypass -File scripts/check-project.ps1`.
