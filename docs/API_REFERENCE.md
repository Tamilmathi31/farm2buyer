# Farm2Buyer — REST API Reference Manual

**Base URL**: `http://localhost:5000/api`  
**Data Format**: `application/json`  
**Authentication Header**: `Authorization: Bearer <jwt_token>`

---

## 📋 1. Health & System Discovery

### 1.1 System Health Check
- **Endpoint**: `GET /api/health`
- **Access**: Public
- **Response**:
```json
{
  "status": "OK",
  "service": "Farm2Buyer REST API",
  "uptime": 1420,
  "timestamp": "2026-10-25T14:30:00.000Z"
}
```

### 1.2 Categories List
- **Endpoint**: `GET /api/categories`
- **Access**: Public
- **Response**:
```json
{
  "categories": [
    {
      "id": "cat-cow-01",
      "name": "Cow",
      "nameTa": "நாட்டு மாடு / கறவை மாடு",
      "slug": "cow",
      "icon": "🐄",
      "isLivestock": true
    }
  ]
}
```

---

## 🔐 2. Authentication & User Profile

### 2.1 User Login
- **Endpoint**: `POST /api/auth/login`
- **Access**: Public
- **Request Body**:
```json
{
  "emailOrPhone": "muthusamy@farm2buyer.tn",
  "password": "farmer123"
}
```
- **Response**:
```json
{
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "user-uuid-1",
    "name": "Muthusamy Gounder",
    "email": "muthusamy@farm2buyer.tn",
    "phone": "9842100001",
    "role": "FARMER",
    "district": "Erode",
    "village": "Perundurai",
    "isVerified": true
  }
}
```

### 2.2 User Registration
- **Endpoint**: `POST /api/auth/register`
- **Access**: Public
- **Request Body**:
```json
{
  "name": "Kandasamy P",
  "email": "kandasamy@farm2buyer.tn",
  "phone": "9842199999",
  "password": "farmer123",
  "role": "FARMER",
  "district": "Salem",
  "village": "Attur",
  "farmName": "Attur Indigenous Cattle Farm",
  "experienceYears": 8,
  "totalLandAcres": 4.5
}
```

### 2.3 Verify Current Session
- **Endpoint**: `GET /api/auth/me`
- **Headers**: `Authorization: Bearer <token>`
- **Response**: Returns current user object including role and farmer profile.

---

## 🏷️ 3. Livestock & Marketplace Listings

### 3.1 Fetch Listings (with Multi-Filter Query)
- **Endpoint**: `GET /api/listings`
- **Query Parameters**:
  - `category` (string): Slug or category ID (e.g., `cow`, `goat`, `All`)
  - `district` (string): District filter (e.g., `Erode`, `Salem`, `All`)
  - `search` (string): Keyword matching in title or description
  - `isLivestock` (boolean): `true` or `false`
  - `minPrice` / `maxPrice` (number): Price boundary in INR
  - `status` (string): `AVAILABLE`, `RESERVED`, `ALL`
- **Response**:
```json
{
  "listings": [
    {
      "id": "list-uuid-1",
      "title": "Healthy Kangayam Dairy Cow - 2nd Calving",
      "titleTa": "ஆரோக்கியமான காங்கேயம் கறவை மாடு",
      "price": 68000,
      "status": "AVAILABLE",
      "locationDistrict": "Erode",
      "locationTaluk": "Perundurai",
      "images": ["https://images.unsplash.com/..."],
      "views": 48,
      "priceRating": "FAIR",
      "farmer": {
        "id": "user-uuid-1",
        "name": "Muthusamy Gounder",
        "farmerProfile": {
          "isGovtVerified": true,
          "rating": 4.8
        }
      },
      "animal": {
        "animalId": "UL-10901",
        "breed": "Kangayam",
        "milkDailyLiters": 11,
        "trustScore": 92
      }
    }
  ]
}
```

### 3.2 Fetch Listing Detail (includes Trust Score & Price Estimate)
- **Endpoint**: `GET /api/listings/:id`
- **Response**:
```json
{
  "listing": { "id": "list-uuid-1", "title": "..." },
  "trustScore": {
    "score": 92,
    "grade": "A",
    "breakdown": {
      "govtVerification": 25,
      "healthRecords": 25,
      "vaccinationCompliance": 20,
      "farmerRating": 15,
      "profileCompleteness": 7
    },
    "explanation": "High trust rating verified by TANUVAS records."
  },
  "smartPrice": {
    "predictedPrice": 65500,
    "priceRangeMin": 58950,
    "priceRangeMax": 72050,
    "priceRating": "FAIR",
    "buyerStatus": "FAIR MARKET PRICE",
    "sellerInsight": "Your asking price aligns well with current estimated market valuation.",
    "model": "Random Forest Regressor",
    "modelVersion": "RF-v1.0"
  }
}
```

### 3.3 Create New Listing
- **Endpoint**: `POST /api/listings`
- **Headers**: `Authorization: Bearer <token>`
- **Request Body**:
```json
{
  "title": "Purebred Murrah Buffalo",
  "titleTa": "முர்ரா எருமை மாடு",
  "description": "High yield Murrah buffalo, 14 Liters milk daily.",
  "price": 85000,
  "categoryId": "<category-id-for-buffalo>",
  "locationDistrict": "Erode",
  "locationTaluk": "Perundurai",
  "breed": "Murrah",
  "ageYears": 4,
  "gender": "Female",
  "weightKg": 480,
  "milkDailyLiters": 14,
  "vaccinationStatus": "Up to Date",
  "healthStatus": "Healthy",
  "images": ["https://images.unsplash.com/..."]
}
```

---

## 📇 4. Animal Digital Passport (`F2B-XXXXX`)

### 4.1 Get Animal Passport by Passport ID
- **Endpoint**: `GET /api/animals/passport/:animalId` (e.g. `/api/animals/passport/UL-10901`)
- **Access**: Public
- **Response**: Returns complete passport with biological specs, doctor medical history, and vaccination cards.

### 4.2 Append Veterinary Health Record
- **Endpoint**: `POST /api/animals/:id/health`
- **Headers**: `Authorization: Bearer <token>`
- **Request Body**:
```json
{
  "condition": "Quarterly General Checkup",
  "veterinarian": "Dr. R. Senthamil, B.V.Sc",
  "treatment": "Deworming and Vitamin Mineral Feed Supplement",
  "notes": "Animal in optimal lactation phase."
}
```

---

## 📅 5. Booking & Visit Request Lifecycle

| State Transition Action | Endpoint | Performed By | Resulting Status |
|---|---|---|---|
| **Request Visit** | `POST /api/listings/:id/book-request` | Buyer | `BOOKING_REQUESTED` |
| **Accept Request** | `POST /api/listings/:id/accept-booking` | Farmer | `RESERVED` |
| **Reject Request** | `POST /api/listings/:id/reject-booking` | Farmer | `AVAILABLE` |
| **Cancel Reservation** | `POST /api/listings/:id/cancel-reservation` | Either | `AVAILABLE` |
| **Confirm Sale** | `POST /api/listings/:id/mark-sold` | Farmer | `SOLD` |

---

## 🤖 6. AI Price Estimator (Random Forest)

### 6.1 Predict Fair Market Valuation
- **Endpoint**: `POST /api/price-estimator/predict`
- **Request Body**:
```json
{
  "animalType": "Cow",
  "breed": "Kangayam",
  "ageYears": 4,
  "weightKg": 380,
  "milkDailyLiters": 10,
  "askingPrice": 52000,
  "district": "Erode"
}
```
- **Response**:
```json
{
  "success": true,
  "predictedPrice": 92000,
  "recommendedPrice": 92000,
  "priceRangeMin": 74500,
  "priceRangeMax": 109500,
  "priceRating": "GREAT_DEAL",
  "buyerStatus": "GREAT DEAL",
  "sellerInsight": "Your asking price (₹52,000) is below the estimated market range (₹74,500 – ₹109,500).",
  "model": "Random Forest Regressor",
  "modelVersion": "RF-v1.0",
  "metrics": {
    "mae": 1860.91,
    "rmse": 3525.82,
    "r2": 0.9954
  }
}
```

### 6.2 Get Model Evaluation Metrics
- **Endpoint**: `GET /api/price-estimator/metrics`
- **Response**:
```json
{
  "success": true,
  "metrics": {
    "model": "Random Forest Regressor",
    "version": "RF-v1.0",
    "n_estimators": 200,
    "mae": 1860.91,
    "rmse": 3525.82,
    "r2_score": 0.9954,
    "data_source_label": "SAMPLE/REFERENCE HISTORICAL DATA"
  }
}
```

---

## 💬 7. Real-Time Chat & Socket.io Events

### HTTP Endpoints:
- `GET /api/chat/conversations`: Returns user's active discussion threads.
- `GET /api/chat/messages/:partnerId`: Fetches chat history between two users.
- `POST /api/chat/send`: Sends a message via REST (`{ receiverId, text, listingId }`).

### WebSocket Events (via Socket.io):
- `register_user`: Client sends its `userId` on connection.
- `send_private_message`: Client sends `{ senderId, receiverId, text, listingId }`.
- `new_message`: Emitted to receiver socket in real-time.
- `call_user` / `incoming_call`: WebRTC audio calling signaling.
- `answer_call` / `call_accepted`: WebRTC SDP answer exchange.
- `ice_candidate`: WebRTC ICE candidate routing.
- `end_call`: Terminates active voice call.
