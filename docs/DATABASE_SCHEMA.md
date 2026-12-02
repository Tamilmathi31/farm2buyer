# Farm2Buyer — Database Schema Documentation
### SQLite + Prisma ORM (`backend/prisma/schema.prisma`)

This document provides complete documentation of the database schema used in Farm2Buyer, including the Entity Relationship Diagram (ERD), tables, fields, constraints, relations, and pre-seeded demonstration data.

---

## 📊 1. Entity-Relationship Diagram (ERD)

```mermaid
erDiagram
    User ||--o| FarmerProfile : "has"
    User ||--o{ Animal : "owns"
    User ||--o{ Listing : "publishes"
    User ||--o{ BookingRequest : "requests"
    User ||--o{ Message : "sends/receives"
    User ||--o{ Review : "writes/receives"
    User ||--o{ Wishlist : "saves"
    User ||--o{ Report : "files"
    User ||--o{ Notification : "receives"

    Category ||--o{ Listing : "categorizes"
    Category ||--o{ Animal : "classifies"

    Animal ||--o| Listing : "featured_in"
    Animal ||--o{ HealthRecord : "has"
    Animal ||--o{ VaccinationRecord : "has"

    Listing ||--o{ BookingRequest : "receives"
    Listing ||--o{ Message : "referenced_in"
    Listing ||--o{ Wishlist : "bookmarked_by"
    Listing ||--o{ Review : "reviewed_in"
    Listing ||--o{ Report : "reported_in"

    PriceHistory {
        string id PK
        string animalType
        string breed
        int age
        float weight
        float milkYield
        string healthStatus
        string vaccinationStatus
        string district
        float finalPrice
        datetime saleDate
    }
```

---

## 🗄️ 2. Detailed Table Specifications

### 2.1 `User`
Stores credentials and base profile for all platform participants.
- `id` (String, PK, UUID): Unique user ID.
- `email` (String, Unique): Login email address.
- `password` (String): BCrypt hashed password (cost factor 10).
- `name` (String): Full name of the user.
- `phone` (String, Unique): Contact telephone number.
- `role` (String, Default: `"BUYER"`): Allowed roles: `FARMER`, `BUYER`, `ADMIN`.
- `isVerified` (Boolean, Default: `false`): Government documentation verification flag.
- `district` (String, Default: `"Erode"`): Home district in Tamil Nadu.
- `village` (String, Default: `"Perundurai"`): Home village / taluk.
- `avatar` (String?, Nullable): Profile picture URL.
- `bio` (String?, Nullable): Short biography.
- `createdAt` / `updatedAt` (DateTime): Timestamps.

### 2.2 `FarmerProfile`
Extension entity for users with role `FARMER`.
- `id` (String, PK, UUID): Profile identifier.
- `userId` (String, FK -> User.id, Unique, Cascade): Associated user account.
- `farmName` (String): Operational name of the farm.
- `experienceYears` (Int, Default: `5`): Agricultural experience.
- `totalLandAcres` (Float, Default: `2.5`): Total farm land holding.
- `verificationDocument` (String?, Nullable): URL/path to Patta / Chitta document.
- `isGovtVerified` (Boolean, Default: `true`): Government verification status.
- `verifiedBadge` (Boolean, Default: `true`): Displays green badge on UI.
- `rating` (Float, Default: `4.8`): Average buyer review rating (0.0 to 5.0).
- `totalReviews` (Int, Default: `12`): Number of reviews received.

### 2.3 `Category`
Product categories dividing livestock and non-livestock goods.
- `id` (String, PK, UUID): Category ID.
- `name` (String, Unique): English category name (e.g., "Cow", "Goat", "Poultry").
- `nameTa` (String): Tamil localized category name (e.g., "பசு", "ஆடு", "கோழி").
- `slug` (String, Unique): URL slug (e.g., "cow", "goat", "equipment").
- `icon` (String, Default: `"🐄"`): Display emoji or icon identifier.
- `isLivestock` (Boolean, Default: `true`): Identifies whether items under this category have Animal Digital Passports.

### 2.4 `Animal`
The core entity representing the **Animal Digital Passport (`F2B-XXXXX` / `UL-XXXXX`)**.
- `id` (String, PK, UUID): Internal primary key.
- `animalId` (String, Unique): Public Passport ID format (e.g., `UL-10901`, `F2B-10901`).
- `farmerId` (String, FK -> User.id, Cascade): Registered owner farmer.
- `categoryId` (String, FK -> Category.id): Animal species classification.
- `name` (String): Animal nickname or label.
- `breed` (String): Breed name (Kangayam, Murrah, Jamnapari, Umblachery, etc.).
- `ageYears` (Int): Age in whole years.
- `ageMonths` (Int, Default: `0`): Additional age in months.
- `gender` (String, Default: `"Female"`): Biological sex.
- `weightKg` (Float): Body mass in kilograms.
- `milkDailyLiters` (Float, Default: `0`): Daily lactation yield in Liters.
- `vaccinationStatus` (String, Default: `"Up to Date"`): Vaccination assessment.
- `healthStatus` (String, Default: `"Healthy"`): Clinical evaluation.
- `isVerified` (Boolean, Default: `true`): TANUVAS veterinary seal.
- `photoUrl` (String): Primary photograph URL.
- `description` (String): Descriptive notes.
- `locationDistrict` (String, Default: `"Erode"`): Stationed district.
- `locationTaluk` (String, Default: `"Perundurai"`): Stationed taluk.
- `trustScore` (Int, Default: `92`): Calculated 0–100 Trust Score.
- `trustScoreReason` (String?, Nullable): Breakdown explanation.
- `recommendedPrice` (Float): Fair market price baseline from ML.
- `priceRangeMin` (Float): -10% to -15% lower valuation bound.
- `priceRangeMax` (Float): +10% to +15% upper valuation bound.
- `status` (String, Default: `"AVAILABLE"`): Availability status.

### 2.5 `HealthRecord`
Veterinary audit logs attached to an Animal Digital Passport.
- `id` (String, PK, UUID): Record ID.
- `animalId` (String, FK -> Animal.id, Cascade): Target animal.
- `recordDate` (DateTime, Default: `now()`): Date of veterinary examination.
- `condition` (String): Clinical finding (e.g., "Regular Health Examination", "Deworming").
- `veterinarian` (String): Doctor name (e.g., "Dr. S. Karthikeyan, B.V.Sc (TANUVAS)").
- `treatment` (String): Treatment given (e.g., "Albendazole Oral Suspension, Multivitamin").
- `notes` (String?, Nullable): Observations.

### 2.6 `VaccinationRecord`
Vaccine administration history.
- `id` (String, PK, UUID): Record ID.
- `animalId` (String, FK -> Animal.id, Cascade): Target animal.
- `vaccineName` (String): Vaccine administered (e.g., "Foot and Mouth Disease (FMD) Vaccine").
- `dateAdministered` (DateTime): Date of injection.
- `nextDueDate` (DateTime?, Nullable): Recommended booster date.
- `administeredBy` (String): Official clinical veterinarian.

### 2.7 `Listing`
Marketplace advertisement posted by a farmer.
- `id` (String, PK, UUID): Listing ID.
- `title` (String): Advertisement title in English.
- `titleTa` (String?, Nullable): Localized title in Tamil.
- `description` (String): Product description.
- `price` (Float): Asking price in INR (₹).
- `categoryId` (String, FK -> Category.id): Associated category.
- `farmerId` (String, FK -> User.id, Cascade): Seller farmer.
- `animalId` (String?, FK -> Animal.id, SetNull, Nullable): Linked Animal Digital Passport (if livestock).
- `locationDistrict` (String, Default: `"Erode"`): Item location district.
- `locationTaluk` (String, Default: `"Perundurai"`): Item location taluk.
- `imagesJson` (String): JSON serialized string array of image URLs.
- `attributesJson` (String?, Nullable): Dynamic category attributes in JSON format.
- `status` (String, Default: `"AVAILABLE"`): State Machine Status:
  - `AVAILABLE`: Active and searchable by all buyers.
  - `BOOKING_REQUESTED`: Buyer has submitted an inspection request.
  - `RESERVED`: Farmer accepted a booking; locked from other buyers.
  - `SOLD`: Transaction finalized; archived from marketplace.
- `reservedById` (String?, FK -> User.id, SetNull): ID of the buyer holding reservation.
- `isFeatured` (Boolean, Default: `false`): Highlighted on homepage hero carousel.
- `priceRating` (String, Default: `"FAIR"`): ML tag: `FAIR`, `GREAT_DEAL`, `ABOVE_MARKET`.
- `predictedPrice` (Float?, Nullable): Random Forest estimated price.
- `estimatedMin` / `estimatedMax` (Float?, Nullable): Price band bounds.
- `modelVersion` (String?, Nullable): Model identifier (e.g., `"RF-v1.0"`).
- `views` (Int, Default: `0`): Pageview counter.

### 2.8 `BookingRequest`
Manages the inspection visit and purchase reservation lifecycle.
- `id` (String, PK, UUID): Request ID.
- `listingId` (String, FK -> Listing.id, Cascade): Associated listing.
- `buyerId` (String, FK -> User.id, Cascade): Prospective buyer.
- `status` (String, Default: `"PENDING"`): State: `PENDING`, `ACCEPTED`, `REJECTED`, `CANCELLED`.
- `note` (String?, Nullable): Message from the buyer (e.g., "Requesting visit this Sunday at 10 AM").

### 2.9 `Message`
Real-time chat messaging records.
- `id` (String, PK, UUID): Message ID.
- `senderId` (String, FK -> User.id, Cascade): Message originator.
- `receiverId` (String, FK -> User.id, Cascade): Recipient user.
- `listingId` (String?, FK -> Listing.id, SetNull, Nullable): Associated listing context.
- `text` (String): Message text.
- `read` (Boolean, Default: `false`): Read receipt indicator.

### 2.10 `Wishlist`
Saved listings with composite uniqueness constraint `[userId, listingId]`.

### 2.11 `PriceHistory`
Historical livestock shandy transactions used for Random Forest ML training.
- 540 records covering 9 animal species across 12 Tamil Nadu districts.

---

## 🔑 3. Pre-Seeded Demonstration Accounts (for Viva)

The SQLite database (`backend/prisma/dev.db`, 7.4 MB) is fully pre-populated with realistic Tamil Nadu agricultural data:

| Account Role | Email | Password | Location | Demo Highlights |
|---|---|---|---|---|
| **Farmer (Erode)** | `muthusamy@farm2buyer.tn` | `farmer123` | Erode, Perundurai | Has Kangayam Cow with Passport `UL-10901`, 92 Trust Score |
| **Buyer (Coimbatore)**| `ramesh@gmail.com` | `farmer123` | Coimbatore, Pollachi | Wishlisted items, active chat conversation, booking requests |
| **Admin (Chennai)** | `admin@farm2buyer.tn` | `admin123` | Chennai, Guindy | Full admin privileges: verify farmers, approve listings, review reports |
