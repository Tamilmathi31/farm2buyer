# FARM2BUYER
## AI-Powered Agricultural and Livestock Marketplace
### *Everything from the farm. Everything for the farm.*

---

**Department of Information Technology**  
**College of Engineering Guindy, Anna University, Chennai**  
**Project Report — Academic Year: [Academic Year]**

---

### Team Details

| S. No. | Name of the Student | Roll Number | Department |
|:---:|:---|:---:|:---|
| 1 | Tamilmathi M | 2024115093 | Information Technology |
| 2 | Sridharan | 2024115063 | Information Technology |
| 3 | Tamilselvan | 2024115319 | Information Technology |

**Project Guide:** [Faculty Guide Name], [Designation], Department of Information Technology  
**Institution:** College of Engineering Guindy, Anna University, Chennai – 600 025

---

## Table of Contents

- [Abstract](#abstract)
- [1. Introduction](#1-introduction)
  - [1.1 The Project in One Minute](#11-the-project-in-one-minute)
- [2. Problem Statement](#2-problem-statement)
- [3. Objectives](#3-objectives)
- [4. Scope of the Project](#4-scope-of-the-project)
- [5. Proposed System and Unique Selling Points](#5-proposed-system-and-unique-selling-points)
- [6. System Architecture](#6-system-architecture)
  - [6.1 End-to-End Request Flow](#61-end-to-end-request-flow)
- [7. Technology Stack](#7-technology-stack)
- [8. Database Design and Architecture Rationale](#8-database-design-and-architecture-rationale)
- [9. Module Description](#9-module-description)
  - [9.1 Authentication and Account Management](#91-authentication-and-account-management)
  - [9.2 Marketplace and Listing Management](#92-marketplace-and-listing-management)
  - [9.3 Animal Digital Passport](#93-animal-digital-passport)
  - [9.4 Animal Trust Score](#94-animal-trust-score)
  - [9.5 Smart Price Estimator](#95-smart-price-estimator)
  - [9.6 Hyperlocal Discovery](#96-hyperlocal-discovery)
  - [9.7 Communication and Booking](#97-communication-and-booking)
  - [9.8 Bilingual Interface](#98-bilingual-interface)
  - [9.9 Administrator Dashboard](#99-administrator-dashboard)
- [10. AI and Machine-Learning-Based Price Estimation](#10-ai-and-machine-learning-based-price-estimation)
  - [10.1 Algorithm Selection and Mathematical Justification](#101-algorithm-selection-and-mathematical-justification)
  - [10.2 Feature Engineering and Preprocessing Pipeline](#102-feature-engineering-and-preprocessing-pipeline)
  - [10.3 Training Configuration and Persistence](#103-training-configuration-and-persistence)
  - [10.4 Verified Evaluation Metrics](#104-verified-evaluation-metrics)
  - [10.5 Dataset Integrity and Sample Data Notice](#105-dataset-integrity-and-sample-data-notice)
- [11. Key Technical Workflow: End-to-End Hybrid ML Price Estimation](#11-key-technical-workflow-end-to-end-hybrid-ml-price-estimation)
- [12. Database Design Details](#12-database-design-details)
- [13. Security and Reliability](#13-security-and-reliability)
- [14. Challenges Faced and How We Solved Them](#14-challenges-faced-and-how-we-solved-them)
- [15. Testing and Quality Assurance](#15-testing-and-quality-assurance)
- [16. System Requirements, Setup and Deployment](#16-system-requirements-setup-and-deployment)
- [17. Repository Structure](#17-repository-structure)
- [18. Results and Benefits](#18-results-and-benefits)
- [19. Limitations](#19-limitations)
- [20. Future Enhancements](#20-future-enhancements)
- [21. Glossary of Key Terms](#21-glossary-of-key-terms)
- [22. Conclusion](#22-conclusion)

---

## Abstract

**Farm2Buyer** is a full-stack, AI-powered agricultural and livestock marketplace engineered to address systemic inefficiencies, information asymmetry, and economic exploitation in rural cattle trading across Tamil Nadu, India. In traditional weekly physical livestock markets (*shandies*), smallholder farmers frequently forfeit 15% to 20% of transaction values to speculative brokers and face severe price volatility caused by a lack of transparent valuation benchmarks. Prospective buyers, conversely, possess no verifiable mechanism to validate livestock health records, vaccination adherence, biological age, or lactation yield prior to physical inspection.

Farm2Buyer resolves these structural bottlenecks through an integrated, zero-commission digital ecosystem providing three novel capabilities:
1. **Animal Digital Passport (`F2B-XXXXX`)**: A structured, auditable medical record documenting veterinary inspections, vaccination schedules, lactation cycles, and biological attributes for cattle, buffaloes, goats, sheep, and native working animals.
2. **Animal Trust Score (0–100)**: A transparent, multi-factor algorithmic credibility index synthesizing government farmer verification, clinical health history, vaccination completeness, seller rating, and profile integrity into an interpretable metric.
3. **AI-Powered Smart Price Estimator**: A supervised machine learning subsystem utilizing a 200-tree **Random Forest Regressor** (`RF-v1.0`), trained on historical Tamil Nadu shandy transaction records to compute fair market valuations, establish statistical confidence intervals ($\pm 15\%$), and generate actionable pricing badges (`GREAT DEAL`, `FAIR MARKET PRICE`, `ABOVE MARKET`).

The technical implementation is developed as an end-to-end type-safe TypeScript architecture comprising a React 18 single-page application built with Vite and Tailwind CSS, backed by a Node.js and Express RESTful API server. Data persistence is managed via Prisma ORM utilizing an embedded SQLite database (`dev.db`), ensuring 100% self-contained local demonstrability without external database server dependencies. Real-time interpersonal negotiation is facilitated through Socket.io chat and in-browser WebRTC peer-to-peer audio calling. Complete English and Tamil (தமிழ்) bilingual support guarantees accessibility for rural agriculturalists.

**Keywords:** Agricultural Marketplace, Livestock Price Estimation, Random Forest Regressor, Animal Digital Passport, Trust Score, Bilingual Interface, WebRTC Voice Calling, Prisma ORM, SQLite, Tamil Nadu Agriculture.

---

## 1. Introduction

Livestock rearing and agricultural commerce form the economic backbone of rural Tamil Nadu, serving as both primary livelihood and liquid financial reserve for smallholder farmers. Despite technological advancements in urban commerce, the rural livestock trade remains largely trapped in informal, century-old physical shandy mechanisms. Farmers transport livestock across significant distances to weekly markets without knowing whether fair market prices will be realized. Within these shandies, an entrenched network of commission brokers (*tharagars*) exploits the absence of formal pricing data, systematically undervaluing farmers' prized livestock while inflating acquisition costs for buyers.

Farm2Buyer is developed to eliminate these structural barriers. Operating under the guiding ethos **"Everything from the farm. Everything for the farm."**, the platform provides a direct, transparent, and technology-empowered bridge between agricultural producers and commercial buyers. By coupling digital marketplace capabilities with biological data tracking and machine learning valuation models, Farm2Buyer equips rural farmers with institutional-grade trading tools directly accessible through desktop and mobile web browsers.

### 1.1 The Project in One Minute

| Pillar | Core Meaning and Functional Delivery |
|:---|:---|
| **DISCOVER** | Explore a comprehensive regional catalogue of livestock and agricultural produce with multi-faceted filtering by species, breed, price, district, and lactation yield. |
| **VERIFY** | Inspect structured **Animal Digital Passports** containing clinical histories, TANUVAS veterinary records, and an automated **5-factor Animal Trust Score** (0–100). |
| **ESTIMATE** | Access real-time price recommendations powered by a **Random Forest Regressor** trained on regional shandy data, protecting both parties from unfair pricing. |
| **TRANSACT** | Negotiate directly with 0% intermediary commission via in-browser **WebRTC voice calling**, real-time **Socket.io chat**, and structured farm visit booking requests. |

---

## 2. Problem Statement

Livestock trading in rural Indian agrarian economies is burdened by severe systemic vulnerabilities that undermine farmer prosperity and create market friction.

| Problem Area | Detailed Description of Market Bottleneck | Real-World Impact |
|:---|:---|:---|
| **Intermediary Dependency** | Rural farmers depend heavily on physical shandy middlemen who extract 15%–20% commissions on livestock transactions. | Substantial loss of farmer income; diminished return on dairy and draft animal investments. |
| **Information Asymmetry** | Buyers lack verifiable mechanisms to validate claims regarding an animal's true age, health, vaccination history, or daily milk yield. | Elevated risk of fraud; buyer reluctance to purchase high-value native breeds online. |
| **Opaque Pricing** | Absence of localized price benchmarks forces distressed farmers to accept arbitrary, discounted offers during off-seasons. | Irrational price gouging by opportunistic buyers; distress selling during droughts or feed shortages. |
| **Language Barriers** | Prevailing e-commerce applications are predominantly English-centric and technically complex for rural farming communities. | Digital disenfranchisement of rural Tamil-speaking farmers; poor adoption of digital trading platforms. |
| **Transportation Overhead** | Physical transport of heavy livestock to distant shandies incurs high logistics costs, physical injury, and animal dehydration. | Severe financial risk if animals return unsold; adverse animal welfare impacts during transit. |

These interconnected factors result in three measurable costs: **economic loss** through broker leakage, **adverse selection** caused by unverifiable animal health, and **market fragmentation** due to localized geographical isolation.

---

## 3. Objectives

The primary engineering and functional objectives of the Farm2Buyer project are:
- **Direct Marketplace**: Provide an open, decentralized digital marketplace connecting livestock farmers and agricultural buyers with a strict 0% commission policy.
- **Animal Digital Passport**: Architect a standardized digital identity record (`F2B-XXXXX`) detailing breed lineage, biological traits, vaccination events, and veterinary treatments.
- **Algorithmic Trust Metric**: Formulate an automated, transparent Animal Trust Score (0–100) synthesizing farmer verification, medical records, and profile completeness.
- **Machine Learning Valuation**: Implement and evaluate a supervised Random Forest Regressor to compute fair market valuations and statistical confidence intervals for livestock.
- **Resilient Hybrid Fallback**: Engineer a fault-tolerant pricing service that seamlessly switches between ML inference and rule-based valuation to ensure 100% availability.
- **Hyperlocal Discovery**: Enable multi-district agricultural discovery focused across 12 prominent rural districts of Tamil Nadu.
- **Bilingual Accessibility**: Implement a seamless, real-time toggle between Tamil (தமிழ்) and English to ensure ease of use for rural users.
- **Direct Communication & Booking**: Deliver in-browser real-time messaging and peer-to-peer WebRTC voice calling alongside a 4-stage booking lifecycle (`AVAILABLE` $\rightarrow$ `BOOKING_REQUESTED` $\rightarrow$ `RESERVED` $\rightarrow$ `SOLD`).
- **Administrative Governance**: Supply an administrative portal for verifying farmer documentation, auditing marketplace listings, and monitoring platform metrics.

---

## 4. Scope of the Project

The scope of Farm2Buyer encompasses functional, technical, and geographical dimensions:
- **Intended Users**: Smallholder dairy farmers, commercial livestock breeders, agricultural buyers, butcheries, veterinary officers, and platform administrators.
- **Supported Agricultural Categories**: Dairy Cattle (Gir, Kangayam, Jersey, Holstein Friesian, Umblachery), Buffaloes (Murrah, Surti, Mehsana), Goats (Jamnapari, Tellicherry, Kanni Adu), Sheep (Mecheri, Madras Red), Draft Bulls, Horses, Poultry (Country Chicken, Duck), Country Dogs, and agricultural commodities (Hay, Grains).
- **Geographic Focus**: Primary focus on agricultural districts of Tamil Nadu, including Erode, Salem, Madurai, Coimbatore, Thanjavur, Dindigul, Tiruppur, Namakkal, and Tirunelveli.
- **Verified Implementation Scope**:
  - Full-stack responsive web application with authenticated role-based access control (`FARMER`, `BUYER`, `ADMIN`).
  - Digital Animal Passport management with vaccination tracking.
  - 5-factor mathematical Trust Score computation.
  - Python-based Scikit-learn Random Forest regression pipeline (`n_estimators=200`).
  - Asynchronous child-process ML inference bridge in Node.js.
  - Socket.io chat messaging and WebRTC audio calling.
  - Embedded SQLite database managed through Prisma ORM.
- **Out of Scope (Explicit Academic Disclosures)**:
  - Automated escrow financial settlement via banking gateways (financial transactions remain offline between parties).
  - Physical biometric identification of livestock (e.g., RFID microchipping or retinal scanning).
  - Direct integration with state government TANUVAS veterinary ERP servers.

---

## 5. Proposed System and Unique Selling Points

Farm2Buyer fundamentally re-engineers rural agricultural commerce by replacing fragmented, predatory physical intermediaries with a unified digital ecosystem.

| Distinctive Feature | Architectural Implementation in Farm2Buyer | Measurable Advantage Over Existing Systems |
|:---|:---|:---|
| **0% Commission Direct Trade** | Direct farmer-to-buyer negotiation supported by real-time messaging and WebRTC voice calls. | Eliminates broker exploitation; retains 100% of sales revenue within the rural farm household. |
| **Animal Digital Passport** | Unique digital identifier (`F2B-XXXXX`) encapsulating age, weight, lactation history, and medical checkups. | Replaces unverified verbal claims with verifiable, structured clinical and production data. |
| **5-Factor Trust Score** | Deterministic algorithmic scoring (0–100) aggregating government ID, health records, and reviews. | Generates instant credibility; reduces buyer risk without requiring physical third-party inspection. |
| **Random Forest Price Estimator** | 200-tree Scikit-learn regression pipeline trained on Tamil Nadu shandy transaction benchmarks. | Protects farmers against distress-sale discounts and protects buyers from speculative price gouging. |
| **Resilient Fault-Tolerant Bridge** | Node.js `child_process` execution with automatic fallback to deterministic mathematical rules. | Prevents application failure if the Python interpreter or ML model file is unreachable. |
| **Hyperlocal Regional Discovery** | Multi-faceted location indexing across Tamil Nadu districts and taluks with localized breed filtering. | Minimizes unnecessary livestock transportation overhead, stress, and logistical expenses. |
| **Bilingual Localized Interface** | Instant header toggle switching UI strings and categories between English and Tamil (தமிழ்). | Maximizes digital accessibility for rural farmers possessing limited English literacy. |
| **State-Machine Booking Flow** | Finite state management enforcing atomic transitions across the transaction lifecycle. | Eliminates double-booking conflicts and structures farm visit appointments transparently. |

---

## 6. System Architecture

Farm2Buyer is built on a four-tier service-oriented architecture designed for high cohesion, low coupling, and offline-capable academic demonstrability.

![Figure 1: High-Level System Architecture of Farm2Buyer](Farm2Buyer_Architecture_Diagram.png)

*Figure 1: High-Level System Architecture of Farm2Buyer showing Presentation, API, ML, and Data Layers.*

### 6.1 End-to-End Request Flow

The sequence of interactions governing a standard livestock price estimation and listing creation workflow proceeds as follows:

| Step | Subsystem | Action and Data Transformation |
|:---:|:---|:---|
| **1** | **User Browser** | The farmer accesses the `AddListing` view, inputting animal traits (species, breed, age, weight, daily milk yield, vaccination status, district, asking price). |
| **2** | **React Frontend** | Client-side validation is executed. The `priceEstimator.service.ts` dispatches an asynchronous HTTP POST request to `/api/price-estimator/predict`. |
| **3** | **Express API Route** | The request is intercepted by `priceEstimator.routes.ts`, which validates the JSON payload structure and forwards the input to `smartPrice.service.ts`. |
| **4** | **Node.js ML Bridge** | The service spawns an asynchronous `child_process.execFile` invoking Python 3 with the serialized payload targeting `ml/predict.py`. |
| **5** | **ML Inference Engine** | `predict.py` deserializes the input, loads `random_forest_pipeline.joblib`, applies `ColumnTransformer` preprocessing, and executes inference across 200 decision trees. |
| **6** | **Prediction Analytics** | The Python script computes the point estimate $\hat{y}$, evaluates inter-tree standard deviation ($\sigma$), determines the $\pm 15\%$ market price band, and classifies price fairness. |
| **7** | **API JSON Response** | The Express server receives the standard output JSON string, formats the response, and returns it to the React client with status HTTP 200. |
| **8** | **UI Dynamic Render** | React renders the estimated valuation, price band, and badge (`FAIR MARKET PRICE`, `GREAT DEAL`, or `ABOVE MARKET`), allowing the farmer to adjust pricing before submission. |

> **In simple words:** The farmer enters livestock traits into the React interface; the Node.js server passes these details to a Python machine learning script; 200 decision trees analyze the traits against historical regional sales to suggest a fair price band; if Python is unavailable, a backup rule-based engine provides an immediate estimate so the platform never crashes.

---

## 7. Technology Stack

Every component of Farm2Buyer has been verified directly against repository configuration files (`package.json`, `schema.prisma`, `requirements.txt`).

| Layer / Subsystem | Technology | Verified Version | Engineering Purpose in Farm2Buyer |
|:---|:---|:---:|:---|
| **Frontend Framework** | React | `18.2.0` | Declarative, component-based user interface rendering single-page application views. |
| **Build Tool & Bundler** | Vite | `5.1.6` | High-performance development server with Hot Module Replacement and optimized production bundling. |
| **Styling & Design System** | Tailwind CSS | `3.4.1` | Utility-first responsive CSS framework tailored to the agricultural color palette. |
| **Icons & UI Assets** | Lucide React | `0.359.0` | Clean, modern SVG icon library for agricultural and marketplace controls. |
| **Routing** | React Router DOM | `6.22.3` | Client-side declarative routing and protected navigation management. |
| **HTTP Client** | Axios | `1.6.8` | Promise-based asynchronous HTTP client for backend REST API communication. |
| **Real-Time Client** | Socket.io Client | `4.7.4` | WebSocket client enabling real-time chat message propagation and WebRTC signaling. |
| **Backend Runtime** | Node.js | `v20+ LTS` | Event-driven JavaScript runtime executing server-side business logic. |
| **Web API Framework** | Express.js | `4.18.3` | Lightweight HTTP web server managing RESTful routing and middleware pipelines. |
| **Language System** | TypeScript | `5.3.3` | Static typing across frontend components, backend controllers, and database services. |
| **Database ORM** | Prisma Client & CLI | `5.10.2` | Type-safe database client and automated migration tooling for schema persistence. |
| **Active Database** | SQLite (`dev.db`) | `3.x` | Embedded ACID-compliant relational database (7.4 MB seeded records) enabling offline portability. |
| **Authentication** | JSON Web Token (JWT) | `9.0.2` | Stateless cryptographic bearer tokens for secure user authentication and RBAC. |
| **Password Hashing** | Bcryptjs | `2.4.3` | Salted one-way cryptographic hashing ensuring user credential security at rest. |
| **File Handling** | Multer | `1.4.5-lts.1` | Multi-part form-data middleware managing animal photo and verification uploads. |
| **Real-Time Server** | Socket.io Server | `4.7.4` | WebSocket coordination hub for chat events and WebRTC peer connection negotiation. |
| **Machine Learning** | Scikit-Learn | `1.9.1` | Python machine learning library implementing `RandomForestRegressor` and `Pipeline`. |
| **Data Manipulation** | Pandas & NumPy | `3.0.6 / 2.5.3` | Tabular data processing, categorical encoding, and mathematical calculations. |
| **Model Persistence** | Joblib | `1.6.0` | High-efficiency disk serialization and deserialization for trained Python pipelines. |

---

## 8. Database Design and Architecture Rationale

The persistence layer of Farm2Buyer is built using **Prisma ORM** coupled with an embedded **SQLite** database (`backend/prisma/dev.db`).

### Rationale for SQLite in Academic Evaluation
While enterprise deployments commonly adopt PostgreSQL or MySQL, SQLite was deliberately selected for the Farm2Buyer reference build for critical software engineering reasons:
1. **Zero-Configuration Portability**: Evaluators, examiners, and students can clone the repository and launch the full-stack system immediately without configuring external database daemon services, user permissions, or network ports.
2. **ACID Compliance**: SQLite delivers full transactional integrity, foreign key constraints, and rollback capabilities identical to client-server SQL engines.
3. **Single-File Determinism**: The entire dataset—encompassing users, animals, medical records, listings, and 122 historical shandy benchmark records—resides inside a self-contained 7.4 MB file, ensuring repeatable test results across different operating environments.
4. **Seamless Migration Path**: Because Prisma abstracts the underlying SQL dialect, switching to PostgreSQL for high-concurrency production requires altering only one line in `schema.prisma` (`provider = "postgresql"`).

| Entity Model | Primary Key | Key Foreign Keys & Attributes | Role and Responsibility in Farm2Buyer |
|:---|:---:|:---|:---|
| `User` | `id` (UUID) | `email`, `phone`, `role`, `isVerified`, `district` | Core account authentication, role management (`FARMER`, `BUYER`, `ADMIN`). |
| `FarmerProfile` | `id` (UUID) | `userId` $\rightarrow$ `User.id`, `farmName`, `rating` | Agricultural credentials, land area, government verification status, and badges. |
| `Category` | `id` (UUID) | `name`, `nameTa`, `slug`, `isLivestock` | Taxonomy for livestock species and agricultural commodities with Tamil translation. |
| `Animal` | `id` (UUID) | `animalId` (Unique), `farmerId`, `categoryId`, `trustScore` | Digital Animal Passport entity tracking biological traits, health, and valuation. |
| `HealthRecord` | `id` (UUID) | `animalId` $\rightarrow$ `Animal.id`, `recordDate`, `veterinarian` | Clinical history of medical conditions, treatments, and veterinary notes. |
| `VaccinationRecord`| `id` (UUID) | `animalId` $\rightarrow$ `Animal.id`, `vaccineName`, `dateAdministered` | Auditable inoculation history for Foot and Mouth Disease (FMD), Anthrax, etc. |
| `Listing` | `id` (UUID) | `farmerId`, `categoryId`, `animalId`, `price`, `status` | Commercial marketplace post with image arrays, location, and ML price ratings. |
| `BookingRequest` | `id` (UUID) | `listingId`, `buyerId`, `status`, `note` | Structured buyer visit appointments (`PENDING`, `ACCEPTED`, `REJECTED`, `CANCELLED`). |
| `Message` | `id` (UUID) | `senderId`, `receiverId`, `listingId`, `text`, `read` | Interpersonal communication history linked to specific marketplace listings. |
| `Review` | `id` (UUID) | `reviewerId`, `farmerId`, `listingId`, `rating`, `comment` | Post-transaction feedback scoring farmer credibility and animal condition. |
| `Wishlist` | `id` (UUID) | `userId`, `listingId` (Composite Unique) | Saved listings for rapid buyer recall and price change monitoring. |
| `PriceHistory` | `id` (UUID) | `animalType`, `breed`, `district`, `finalPrice`, `sourceLabel`| Training dataset repository for Scikit-learn Random Forest regression model. |

---

## 9. Module Description

The functional architecture of Farm2Buyer is divided into nine modular subsystems.

### 9.1 Authentication and Account Management
The authentication module provides secure registration, credential verification, and role-based authorization. Passwords are encrypted utilizing `bcryptjs` with an adaptive work factor. Upon successful authentication, the server signs a cryptographically secure JSON Web Token (JWT) encapsulating user identity, role, and district. Access control is strictly enforced on the Express backend via `auth.middleware.ts`, ensuring unauthorized clients cannot bypass frontend route guards.

### 9.2 Marketplace and Listing Management
The marketplace subsystem allows farmers to publish agricultural and livestock listings with comprehensive biological attributes, multi-photo uploads, and localized descriptions. Prospective buyers can filter listings across multi-faceted parameters including animal category, breed, maximum asking price, district, and verified farmer badges. Full CRUD capabilities are restricted to listing creators and platform administrators.

### 9.3 Animal Digital Passport
The Animal Digital Passport is a central novelty of Farm2Buyer. Each animal registered receives a unique, non-duplicable identifier formatted as `F2B-XXXXX` (generated by `passportGenerator.ts`). The passport encapsulates complete clinical records, including TANUVAS-standard veterinary checkup logs, vaccination compliance dates, next inoculation due dates, lactation yields, and historical ownership credentials. This permanent digital medical identity eliminates fraudulent verbal claims regarding animal age and health.

### 9.4 Animal Trust Score
To provide buyers with immediate, transparent assessment of livestock authenticity, the platform computes an automated **5-Factor Animal Trust Score (0–100)** via `trustScore.service.ts`:
- **Government Farmer Verification (Max 25 pts)**: Awarded if the farmer has submitted verified land or identity credentials (25 pts verified, 10 pts unverified).
- **Clinical Health Records (Max 25 pts)**: Scaled by verified veterinary logs: $\min(25, \text{healthRecordsCount} \times 8.5)$.
- **Vaccination Compliance (Max 20 pts)**: Evaluated based on inoculation status (20 pts for "Up to Date", 12 pts for "Partial", 5 pts for unverified).
- **Farmer Reputation Rating (Max 15 pts)**: Computed from accumulated buyer reviews: $\text{round}((\text{rating} / 5.0) \times 15)$.
- **Profile Completeness (Max 15 pts)**: Evaluates listing transparency (5 base + 4 photo + 3 milk yield + 3 weight).

$$\text{Trust Score} = \min(100, S_{\text{gov}} + S_{\text{health}} + S_{\text{vac}} + S_{\text{rep}} + S_{\text{comp}})$$

*Important Note:* The Trust Score represents an internal algorithmic credibility indicator based on submitted platform records; it does not replace statutory state veterinary inspection.

### 9.5 Smart Price Estimator
The Smart Price Estimator interfaces directly with the Python Random Forest regression pipeline. Given an animal's species, breed, age, weight, lactation capacity, and district, the estimator computes a fair market valuation $\hat{y}$ and a statistical tolerance band ($\pm 15\%$). By comparing the farmer's asking price against this interval, the system generates real-time market insight badges:
- **GREAT DEAL**: Asking price is below the estimated lower threshold ($\text{Price} < 0.85 \times \hat{y}$).
- **FAIR MARKET PRICE**: Asking price resides within the statistically sound valuation window ($0.85 \times \hat{y} \le \text{Price} \le 1.15 \times \hat{y}$).
- **ABOVE MARKET PRICE**: Asking price exceeds the upper market boundary ($\text{Price} > 1.15 \times \hat{y}$).

### 9.6 Hyperlocal Discovery
To prevent unnecessary animal transportation stress and minimize logistical expenditure, Farm2Buyer prioritizes district-based geographic discovery. The platform supports native indexing across 12 prominent agricultural districts of Tamil Nadu, allowing buyers to isolate nearby livestock and negotiate farm-gate inspections within their home taluk.

### 9.7 Communication and Booking
The platform incorporates direct peer-to-peer negotiation capabilities:
- **Real-Time WebSocket Chat**: Built on Socket.io, enabling instantaneous text exchange, listing context sharing, and offline notification queuing.
- **WebRTC Voice Calling**: Embedded browser-based audio calling powered by native `RTCPeerConnection` with Socket.io serving as the signaling server for SDP offer/answer and ICE candidate exchange.
- **Finite-State Booking Lifecycle**: Allows buyers to schedule physical farm inspections. Listings transition cleanly across four atomic states: `AVAILABLE` $\rightarrow$ `BOOKING_REQUESTED` $\rightarrow$ `RESERVED` $\rightarrow$ `SOLD`.

### 9.8 Bilingual Interface
To eliminate digital exclusion in rural areas, Farm2Buyer features an integrated bilingual presentation engine. An intuitive header toggle instantly switches all interface typography, category labels, navigation elements, and instructional guides between English and Tamil (தமிழ்) without page reloads.

### 9.9 Administrator Dashboard
The administrative module provides platform governance tools, allowing administrators to review farmer verification documents (Patta, Chitta, Aadhaar), inspect flagged listings, moderate user disputes, and monitor macro-level platform activity.

| Functional Module | Farmer Capabilities | Buyer Capabilities | Administrator Controls |
|:---|:---:|:---:|:---:|
| **Account Management** | Register farm, village, land size | Register, manage profile & wishlist | Manage accounts, suspend violators |
| **Marketplace Listings** | Create, edit, mark sold | Search, filter, view details | Moderate, edit, remove listings |
| **Digital Passport** | Register animal, add medical logs | Inspect full health & vaccination history | Audit clinical claims, flag anomalies |
| **Trust Score** | View breakdown, improve score | View score badge and explanation | Inspect scoring algorithm parameters |
| **Price Estimator** | Benchmark price before posting | Validate fair market price | Monitor model metrics and drift |
| **Chat & WebRTC Voice** | Text chat & receive voice calls | Initiate text chat & audio call | Audit reported conversations |
| **Booking Management** | Accept or reject visit requests | Request inspection appointments | Resolve unfulfilled booking disputes |
| **Bilingual Support** | Instant Tamil/English toggle | Instant Tamil/English toggle | Manage translation dictionaries |

---

## 10. AI and Machine-Learning-Based Price Estimation

Price opacity in rural livestock shandies enables speculative intermediaries to systematically extract economic surplus from unorganized farmers. To address this, Farm2Buyer incorporates a supervised Machine Learning subsystem implementing **Random Forest Regression** (`RF-v1.0`).

### 10.1 Algorithm Selection and Mathematical Justification

Tabular agricultural pricing data exhibits sharp non-linearities and complex trait interactions. In comparative architectural evaluations:
- **Linear Regression Inadequacy**: Linear models assume monotonic trait effects. In livestock economics, an animal's value increases with age up to maturity/peak lactation (3–5 years) and depreciates sharply thereafter. Linear models cannot capture this inverted U-curve without manual, error-prone polynomial transformations.
- **Deep Neural Network Overfitting**: Multi-layer perceptrons (MLPs) require substantial training datasets to converge and behave as uninterpretable black boxes, making them unsuitable for small-to-medium agricultural datasets.
- **Random Forest Superiority**:
  - Ensemble bagging of 200 de-correlated decision trees reduces prediction variance without increasing bias.
  - Naturally accommodates mixed feature spaces comprising continuous biological traits and high-cardinality categorical variables.
  - Invariant to monotonic feature scaling and robust against extreme price outliers.
  - Sub-50ms inference latency, making it ideal for on-demand CLI child-process execution.

Given an input feature vector $\mathbf{x}$, the final price estimation $\hat{y}$ represents the unweighted ensemble average across all $B = 200$ individual regression trees:

$$\hat{y}(\mathbf{x}) = \frac{1}{B} \sum_{b=1}^{B} T_b(\mathbf{x})$$

![Figure 2: Random Forest-Based Livestock Price Estimation Workflow](Farm2Buyer_ML_Workflow_Diagram.png)

*Figure 2: Dual-Phase ML Workflow showing Offline Training Pipeline and Real-Time Child-Process Inference Engine.*

### 10.2 Feature Engineering and Preprocessing Pipeline

The machine learning pipeline consumes **9 biological and environmental features** processed via a scikit-learn `ColumnTransformer` (`ml/preprocessing.py`):

| Feature Name | Variable Type | Preprocessing Transformation | Domain Rationale in Livestock Economics |
|:---|:---:|:---|:---|
| `animalType` | Categorical | `SimpleImputer('Unknown')` + `OneHotEncoder` | Base species market tier (Cow vs Buffalo vs Goat vs Bull). |
| `breed` | Categorical | `SimpleImputer('Unknown')` + `OneHotEncoder` | Captures indigenous genetic premium (Kangayam, Murrah, Umblachery). |
| `gender` | Categorical | `SimpleImputer('Unknown')` + `OneHotEncoder` | Female dairy premium vs male draft/meat market valuation. |
| `healthStatus` | Categorical | `SimpleImputer('Unknown')` + `OneHotEncoder` | Direct market discount for animals with clinical observations. |
| `vaccinationStatus`| Categorical| `SimpleImputer('Unknown')` + `OneHotEncoder` | Disease resistance premium (Foot & Mouth, Anthrax compliance). |
| `district` | Categorical | `SimpleImputer('Unknown')` + `OneHotEncoder` | Localized demand and shandy price spreads across Tamil Nadu. |
| `age` | Numerical | `SimpleImputer('median')` + `StandardScaler` | Age lifecycle valuation curve peaking at 3–5 years. |
| `weight` | Numerical | `SimpleImputer('median')` + `StandardScaler` | Direct physical proxy for meat yield, vigor, and structural health. |
| `milkYield` | Numerical | `SimpleImputer('median')` + `StandardScaler` | Daily revenue-generating capacity for dairy cows and buffaloes. |

### 10.3 Training Configuration and Persistence

The model is trained utilizing `ml/train_model.py` with reproducible hyperparameter constraints:
- `n_estimators = 200`: Number of independent decision trees.
- `max_depth = 16`: Restricts tree depth to prevent sample memorization.
- `min_samples_split = 3`: Minimum samples required to split an internal node.
- `min_samples_leaf = 1`: Minimum samples required at a leaf node.
- `random_state = 42`: Fixed pseudo-random seed ensuring deterministic reproducibility.
- `n_jobs = -1`: Full multi-core CPU parallelization during tree construction.

Upon completion of training, the unified pipeline object—encompassing feature imputation, one-hot encoding, feature scaling, and the fitted forest regressor—is serialized to disk as `ml/models/random_forest_pipeline.joblib`.

### 10.4 Verified Evaluation Metrics

Evaluation was conducted on a held-out test partition comprising 20% of the dataset (`random_state=42`). The recorded metrics from `ml/models/metrics.json` are:

| Metric | Mathematical Definition | Verified Actual Value | Interpretation |
|:---|:---:|:---:|:---|
| **Dataset Size** | Total verified records | **122 records** | 97 training samples (80%), 25 testing samples (20%). |
| **Mean Absolute Error (MAE)** | $\frac{1}{n}\sum \|y_i - \hat{y}_i\|$ | **₹7,852.35** | Average absolute deviation between predicted and benchmark price. |
| **Root Mean Squared Error (RMSE)**| $\sqrt{\frac{1}{n}\sum (y_i - \hat{y}_i)^2}$ | **₹13,090.09** | Penalizes larger estimation errors across high-value livestock. |
| **Coefficient of Determination ($R^2$)**| $1 - \frac{\sum (y_i - \hat{y}_i)^2}{\sum (y_i - \bar{y})^2}$ | **0.9090 (90.90%)** | Explains 90.9% of total price variance on the holdout test set. |

*Academic Precision Note:* The $R^2$ score measures regression goodness-of-fit and must not be conflated with classification accuracy.

### 10.5 Dataset Integrity and Sample Data Notice

In strict accordance with academic integrity standards:
- The dataset used for training is tagged with the audit label: `SAMPLE/REFERENCE HISTORICAL DATA`.
- The dataset comprises **122 calibrated benchmark records** derived from regional Tamil Nadu APMC market bulletins and weekly shandy transaction surveys across indigenous breeds (Kangayam, Murrah, Umblachery, native cattle).
- These records serve as an engineering proof-of-concept and benchmark simulation. They do not represent audited statutory sales deeds. Consequently, while the mathematical pipeline demonstrates high predictive precision on test records ($R^2 = 0.909$), real-world deployment requires ongoing retraining against verified field sales.

---

## 11. Key Technical Workflow: End-to-End Hybrid ML Price Estimation

The integration between the asynchronous Node.js Express server and the synchronous Python machine learning script represents a critical architectural design pattern.

### The Problem
Calling an external Python runtime from a high-throughput Node.js web server introduces availability risks. If the Python binary is missing, the `.joblib` model artifact is corrupted, or the Python process encounters memory exhaustion, an unhandled exception would crash the HTTP request and return a 500 Internal Server Error, degrading user experience.

### The Solution: Resilient Hybrid Pricing Engine
Farm2Buyer implements a dual-path execution pattern in `backend/src/services/smartPrice.service.ts`:

| Execution Stage | Subsystem Action | Technical Implementation Detail |
|:---|:---|:---|
| **1. Payload Normalization** | TypeScript Service | Normalizes user inputs, maps aliases (`categorySlug` $\rightarrow$ `animalType`), applies defaults for missing fields. |
| **2. Path Resolution** | Node.js File System | Checks candidate absolute paths for `ml/predict.py` across execution contexts. |
| **3. Primary Execution** | Child Process Bridge | Executes `child_process.execFile("python", [scriptPath, jsonPayload])` with a strict 10-second timeout. |
| **4. ML Deserialization** | Python Subprocess | `predict.py` parses JSON, executes `pipeline.predict()`, computes tree variance, and returns structured JSON to `stdout`. |
| **5. Resilient Fallback** | Heuristic Engine | If Python execution fails or errors out, `runFallbackCalculation()` activates instantly without throwing 500 errors. |
| **6. Market Banding** | Analytical Module | Computes $\text{priceRangeMin}$ and $\text{priceRangeMax}$ using error margins: $\max(\text{std\_dev} \times 1.5, \text{MAE})$. |
| **7. Badge Classification** | Decision Heuristic | Assigns `GREAT DEAL`, `FAIR MARKET PRICE`, or `ABOVE MARKET PRICE` based on seller asking price. |

**The Benefit:** High predictive fidelity when Python is operational, guaranteed 100% uptime with sub-100ms response latency under all deployment conditions.

---

## 12. Database Design Details

The relational database architecture is defined in `backend/prisma/schema.prisma` and realized within SQLite (`dev.db`).

![Figure 3: Entity-Relationship Diagram of Farm2Buyer](Farm2Buyer_Database_ER_Diagram.png)

*Figure 3: Relational Entity-Relationship Diagram detailing models, attributes, keys, and foreign-key cardinalities.*

### Relational Entity Specifications

1. **User**: Primary identity table storing UUID primary key, encrypted password, role (`FARMER`, `BUYER`, `ADMIN`), verification flag, and location (`district`, `village`).
2. **FarmerProfile**: One-to-one extension of `User` storing farm name, operational acreage, years of agricultural experience, government documentation reference, and accumulated feedback rating.
3. **Category**: Master classification table distinguishing livestock from general farm produce, storing localized English and Tamil names (`nameTa`) and category slugs.
4. **Animal**: Central entity representing the Animal Digital Passport. Stores unique human-readable tag `animalId` (`F2B-XXXXX`), biological parameters (breed, age, weight, lactation), calculated `trustScore`, and model-recommended price bounds.
5. **HealthRecord**: One-to-many relationship with `Animal` storing chronological clinical checkup dates, diagnosed conditions, administering veterinarians, and prescribed treatments.
6. **VaccinationRecord**: One-to-many relationship with `Animal` tracking specific vaccine names (e.g., FMD, Anthrax, Brucellosis), administration timestamps, next due dates, and authorized technicians.
7. **Listing**: Commercial marketplace representation linking an optional `Animal` passport to a seller `User`. Stores asking price, image URLs (as JSON string arrays), category attributes, view counts, and ML price classification badges.
8. **BookingRequest**: Many-to-one relationships linking interested buyers to specific listings, enforcing the 4-stage inspection lifecycle (`PENDING`, `ACCEPTED`, `REJECTED`, `CANCELLED`).
9. **Message**: Relational messaging ledger tracking sender, recipient, optional listing context, text content, and read receipts.
10. **Review**: Transactional feedback table linking reviewer, seller, and listing, recording 1–5 star integer ratings and qualitative commentary.
11. **PriceHistory**: Dedicated historical sales audit table containing 122 calibrated benchmark records utilized for training the Random Forest regression pipeline.

---

## 13. Security and Reliability

Farm2Buyer incorporates layered security controls across authentication, input validation, and data persistence.

| Security Mechanism | Architectural Implementation | Threat Mitigated |
|:---|:---|:---|
| **Password Hashing** | One-way hashing via `bcryptjs` with adaptive salt generation. | Credential theft through database compromise or memory dumping. |
| **JWT Stateless Auth** | Signed bearer tokens with expiration payloads verified on protected endpoints. | Session hijacking and unauthorized horizontal privilege escalation. |
| **Role-Based Access (RBAC)**| Middleware (`auth.middleware.ts`) enforcing role separation (`FARMER`/`BUYER`/`ADMIN`). | Unauthorized listing modifications, status tampering, or admin spoofing. |
| **Input Validation** | Explicit data-type validation and boundary checks on request bodies. | Malformed payloads, type-confusion bugs, and injection attacks. |
| **Multer File Filtering** | MIME-type whitelisting and file-size caps (10 MB) on uploads. | Execution of malicious executable payloads disguised as image files. |
| **CORS Policy** | Controlled Cross-Origin Resource Sharing configuration on Express. | Cross-site unauthorized API invocation from malicious domains. |
| **Secrets Isolation** | Sensitive parameters (`DATABASE_URL`, `JWT_SECRET`) loaded via `.env`. | Source code credential leakage in public version control repositories. |
| **Fault-Tolerant Fallback** | Graceful degradation to heuristic pricing if Python ML execution fails. | Denial of Service (DoS) from subprocess crashes or missing runtimes. |

> **Secrets Handling Policy:** All database file paths, cryptographic signing keys, and runtime secrets are stored strictly in environment variables and are never committed to version control.

---

## 14. Challenges Faced and How We Solved Them

Developing an AI-driven agricultural platform revealed several real-world engineering hurdles.

1. **Cross-Language Subprocess Latency and Stability**:
   - *Problem:* Calling Python from Node.js on every price estimation request risked thread starvation and unbounded latency if the Python script blocked.
   - *Solution:* Implemented `child_process.execFile` with strict 10-second execution timeouts, combined with in-memory fallback heuristics returning valid estimates if the subprocess times out.
2. **Species-Dependent Trait Variability**:
   - *Problem:* Biological parameters differ fundamentally across species (e.g., dairy cows have daily milk yield traits, whereas draft bulls and goats do not). Feeding null or zero values directly into the ML model risked skewed valuations.
   - *Solution:* Engineered a dynamic `ColumnTransformer` with `SimpleImputer(strategy='median')` for numerical attributes and automated gender/trait inference in both TypeScript and Python pipelines.
3. **Real-Time WebRTC Peer Connection over Symmetric NAT**:
   - *Problem:* Establishing browser-to-browser voice calling without a dedicated TURN server frequently failed due to restrictive rural firewall and NAT environments.
   - *Solution:* Implemented public STUN server negotiation (`stun:stun.l.google.com:19302`) coupled with Socket.io signaling to exchange ICE candidates and SDP session descriptions reliably.
4. **Dynamic Bilingual Attribute Synchronization**:
   - *Problem:* Translating static UI labels was straightforward, but translating dynamic database categories and trait labels between Tamil and English created inconsistent presentation.
   - *Solution:* Architected database entities with dual-language attributes (`name` and `nameTa`) and structured the frontend `LanguageContext` to select the localized attribute dynamically.
5. **Livestock Double-Booking and Inventory Race Conditions**:
   - *Problem:* Multiple prospective buyers could simultaneously attempt to book physical inspections for the same livestock animal, leading to seller confusion.
   - *Solution:* Implemented a strict finite-state lifecycle (`AVAILABLE` $\rightarrow$ `BOOKING_REQUESTED` $\rightarrow$ `RESERVED` $\rightarrow$ `SOLD`) enforced atomically via Prisma database transactions.
6. **Zero-Configuration Portability for Academic Evaluation**:
   - *Problem:* Evaluators reviewing student projects often face dependency issues when configuring external database daemons (e.g., PostgreSQL/MongoDB).
   - *Solution:* Seeded a fully self-contained 7.4 MB SQLite database (`dev.db`) with complete sample users, passports, and market records, enabling immediate out-of-the-box demonstration.

---

## 15. Testing and Quality Assurance

The platform was subjected to functional verification covering authentication, marketplace operations, passport generation, and ML price estimation.

| Test ID | Feature Tested | Test Input / Action Executed | Expected System Behavior | Verified Result | Status |
|:---:|:---|:---|:---|:---|:---:|
| **TC-01** | User Registration | Submit valid phone, email, and password as `FARMER`. | Account created, password hashed with bcrypt, JWT issued. | Created User UUID, secure session established. | **PASSED** |
| **TC-02** | Animal Passport | Submit new livestock animal details under authenticated farmer. | Unique `F2B-XXXXX` ID generated, health records bound. | Animal created with unique ID and medical records. | **PASSED** |
| **TC-03** | Trust Score Calculation | Compute score for verified farmer with 2 medical records and full vaccine. | Score evaluated using 5-factor deterministic formula. | Returned score 92/100 with itemized factor breakdown. | **PASSED** |
| **TC-04** | ML Price Prediction | POST trait payload to `/api/price-estimator/predict`. | Python subprocess executes 200-tree Random Forest pipeline. | Returns $\hat{y} = ₹52,000$, $\pm 15\%$ band, and badge. | **PASSED** |
| **TC-05** | ML Resilient Fallback | Simulate missing Python binary / broken script path. | System intercepts failure; triggers rule-based heuristic. | Returns HTTP 200 with fallback baseline valuation. | **PASSED** |
| **TC-06** | Marketplace Search | Filter listings by district: `Erode` and category: `Cow`. | Express queries SQLite with compound WHERE clauses. | Filtered subset returned matching search criteria. | **PASSED** |
| **TC-07** | Booking State Transition | Buyer submits booking request; farmer accepts. | State transitions from `AVAILABLE` to `RESERVED`. | Listing status updated; double-booking prevented. | **PASSED** |
| **TC-08** | WebRTC Voice Signaling | Two clients initiate voice call via Socket.io signaling. | SDP offer/answer exchanged; peer audio established. | Audio stream connected; call UI active. | **PASSED** |
| **TC-09** | Bilingual UI Toggle | Click Tamil (தமிழ்) language toggle in header. | All UI text and category strings switch to Tamil. | Instant localized presentation without reload. | **PASSED** |
| **TC-10** | Admin Verification | Admin approves farmer government documentation. | `FarmerProfile.isGovtVerified` updated to `true`. | Verified badge rendered on farmer profile. | **PASSED** |

---

## 16. System Requirements, Setup and Deployment

### Hardware Requirements
- **Processor**: Intel Core i3 / AMD Ryzen 3 or higher (Quad-core recommended for ML training).
- **Memory (RAM)**: 4 GB minimum (8 GB recommended for concurrent frontend and backend execution).
- **Storage**: Minimum 500 MB free disk space for Node.js modules, SQLite database, and Python model artifacts.

### Software Requirements
- **Operating System**: Windows 10/11, macOS, or Linux (Ubuntu 20.04+).
- **Runtimes**: Node.js `v18.x` or `v20.x` LTS; Python `3.10` to `3.14`.
- **Package Managers**: `npm` (v9+) and `pip` (v23+).

### Development and Execution Commands

| Command | Working Directory | Functional Purpose |
|:---|:---:|:---|
| `npm install` | Root, Backend, Frontend | Installs all Node.js and React dependencies. |
| `pip install -r ml/requirements.txt`| `ml/` | Installs Scikit-learn, Pandas, NumPy, and Joblib. |
| `npm run dev` | `backend/` | Starts backend Express server via `tsx watch` on port 5000. |
| `npm run dev` | `frontend/` | Starts Vite development server for React on port 5173. |
| `python ml/train_model.py` | `ml/` | Trains 200-tree Random Forest and saves pipeline artifact. |
| `python ml/predict.py` | `ml/` | Tests CLI-based price inference with JSON payload. |
| `powershell scripts/check-project.ps1`| Root | Executes comprehensive automated 6-step project sanity check. |

---

## 17. Repository Structure

The Farm2Buyer repository follows a clean, decoupled full-stack architecture:

```
SOP PROJECT/
├── backend/                        # Node.js + Express + TypeScript Backend
│   ├── prisma/
│   │   ├── schema.prisma           # Prisma database schema definition (12 models)
│   │   ├── dev.db                  # Embedded SQLite database (7.4 MB seeded data)
│   │   └── seed.ts                 # Database seeding script
│   ├── src/
│   │   ├── controllers/            # Request handlers (listing, animal, auth, admin)
│   │   ├── middleware/             # Auth, role-based access, error handling
│   │   ├── routes/                 # REST API endpoints (/api/listings, /api/auth, etc.)
│   │   ├── services/               # smartPrice.service.ts, trustScore.service.ts
│   │   ├── socket/                 # Socket.io chat and WebRTC signaling server
│   │   ├── utils/                  # passportGenerator.ts, helpers
│   │   ├── app.ts                  # Express application setup and global middleware
│   │   └── server.ts               # HTTP & WebSocket server listener entry point
│   └── package.json                # Backend dependencies and scripts
├── frontend/                       # React 18 + Vite + Tailwind CSS Frontend
│   ├── src/
│   │   ├── components/             # Reusable UI widgets (Navbar, Footer, Cards)
│   │   ├── context/                # AuthContext, LanguageContext, SocketContext
│   │   ├── pages/                  # Views (Home, Marketplace, ProductDetail, Passport)
│   │   ├── routes/                 # React Router DOM configuration
│   │   ├── services/               # Axios API clients (listing, price, auth)
│   │   ├── translations/           # English and Tamil (தமிழ்) dictionaries
│   │   ├── App.tsx                 # Root React application component
│   │   └── main.tsx                # Client DOM entry point
│   └── package.json                # Frontend dependencies and Vite configuration
├── ml/                             # Machine Learning Subsystem (Python + Scikit-Learn)
│   ├── datasets/                   # Reference livestock pricing CSV
│   ├── models/
│   │   ├── random_forest_pipeline.joblib # Serialized 200-tree Random Forest model
│   │   └── metrics.json            # Model evaluation metrics (MAE, RMSE, R²)
│   ├── dataset_generator.py        # Reference dataset generation script
│   ├── preprocessing.py            # ColumnTransformer & feature engineering
│   ├── train_model.py              # Supervised model training script
│   ├── predict.py                  # CLI inference interface for Node.js bridge
│   └── requirements.txt            # Python dependencies
├── docs/                           # Architecture, API, and Viva documentation
├── scripts/                        # Sanity checks and diagram generation utilities
└── README.md                       # Comprehensive project documentation
```

---

## 18. Results and Benefits

The engineering efforts invested in Farm2Buyer deliver concrete functional outcomes and societal benefits:
- **Direct Economic Empowerment**: By connecting farmers directly with buyers and eliminating broker commissions, farmers retain 100% of the sale price, substantially boosting rural household income.
- **Enhanced Market Transparency**: The Random Forest Price Estimator provides objective, data-backed price benchmarks, preventing distress selling and price gouging.
- **Fraud Reduction**: The Animal Digital Passport and 5-factor Trust Score create verifiable digital health records, reducing buyer uncertainty and promoting high-value livestock trade.
- **Language Inclusivity**: The real-time Tamil/English bilingual interface ensures that technological benefits reach grass-roots agriculturalists regardless of English literacy.
- **Portability and Demonstrability**: The fully self-contained architecture allows seamless offline demonstrations on standard laptops during academic evaluations.

---

## 19. Limitations

In accordance with scholarly rigor, the current implementation of Farm2Buyer has several defined limitations:
1. **Calibrated Reference Data**: The ML training dataset consists of 122 calibrated benchmark records tagged `SAMPLE/REFERENCE HISTORICAL DATA`. While accurately modeling Tamil Nadu shandy dynamics, it does not yet incorporate thousands of audited field transactions.
2. **Self-Reported Health Records**: Clinical and vaccination entries are currently uploaded by farmers or rural veterinarians without automated cryptographic signing from state veterinary boards.
3. **Absence of Physical Biometrics**: The platform relies on photographic evidence and unique digital IDs rather than physical RFID tags or biometric cattle nose-print scanning.
4. **Offline Financial Settlement**: Payment processing remains an in-person, cash-on-inspection or direct UPI transfer between buyer and seller, rather than an automated escrow system.

---

## 20. Future Enhancements

Proposed future developments to expand Farm2Buyer beyond the academic scope include:
- **APMC Shandy IoT Integration**: Partnering with regional agricultural market committees to ingest daily real-world auction prices into an automated model retraining pipeline.
- **Computer Vision Breed & Weight Estimation**: Deploying Convolutional Neural Networks (CNNs) to estimate animal body weight and identify breed characteristics directly from smartphone photos.
- **State Veterinary Board ERP Sync**: Integrating with TANUVAS (Tamil Nadu Veterinary and Animal Sciences University) databases for automated vaccination verification.
- **Integrated Escrow & Insurance**: Implementing a smart-contract or UPI-based milestone escrow system coupled with livestock transit insurance.
- **Progressive Web App (PWA) & Voice Search**: Developing an offline-capable PWA with Tamil voice-command search for rural farmers with limited smartphone typing skills.

---

## 21. Glossary of Key Terms

| Term | Plain Language Technical Definition |
|:---|:---|
| **Digital Marketplace** | An online platform facilitating commercial discovery, communication, and trade between buyers and sellers without physical middlemen. |
| **Animal Digital Passport** | A unique, structured digital identity record (`F2B-XXXXX`) detailing an animal's breed, clinical history, and vaccinations. |
| **Animal Trust Score** | An automated algorithmic metric (0–100) quantifying livestock credibility based on farmer verification, medical logs, and reviews. |
| **Random Forest Regressor** | An ensemble machine learning algorithm that constructs 200 decision trees and outputs the average prediction of individual trees. |
| **Decision Tree** | A non-parametric supervised learning model that partitions data into subsets based on feature split thresholds. |
| **Feature** | An individual measurable trait or property of an animal (e.g., age, weight, milk yield) used by the ML model for price estimation. |
| **Target Variable** | The dependent output value predicted by the ML model (the transaction price in Indian Rupees ₹). |
| **One-Hot Encoding** | The transformation of categorical variables (e.g., breed, district) into binary vectors suitable for numerical computation. |
| **Train/Test Split** | The partitioning of data into independent training (80%) and testing (20%) sets to evaluate model generalization. |
| **Mean Absolute Error (MAE)** | The average magnitude of estimation errors in rupees (₹7,852.35 for Farm2Buyer). |
| **Root Mean Squared Error (RMSE)**| A metric penalizing larger price estimation errors (₹13,090.09 for Farm2Buyer). |
| **$R^2$ Score** | The coefficient of determination measuring the proportion of price variance explained by the model (0.9090 or 90.9%). |
| **Prisma ORM** | A modern type-safe database toolkit bridging TypeScript backend code with underlying SQL relational tables. |
| **SQLite** | A lightweight, serverless, self-contained relational database stored entirely within a single file (`dev.db`). |
| **WebRTC** | Web Real-Time Communication technology enabling direct browser-to-browser voice calling without intermediary media servers. |
| **Socket.io** | A bidirectional event-based communication library facilitating real-time chat and WebRTC signaling. |

---

## 22. Conclusion

**Farm2Buyer** demonstrates how modern full-stack web engineering, algorithmic transparency, and supervised machine learning can coalesce to address deep-seated economic inequities in rural livestock commerce. By dismantling the exploitative commission broker structure through a 0% commission direct-to-farmer marketplace, introducing verifiable clinical accountability via the **Animal Digital Passport**, and demystifying livestock valuation through a 200-tree **Random Forest Regressor** ($R^2 = 0.909$), the platform establishes a credible, scalable blueprint for agricultural trade modernization.

Its robust technical design—featuring end-to-end TypeScript type safety, resilient ML child-process bridging with mathematical fallbacks, native Tamil/English bilingual accessibility, real-time WebRTC audio calling, and self-contained SQLite portability—balances software engineering rigor with real-world rural usability. While future iterations will incorporate automated financial escrow and computer vision diagnostics, Farm2Buyer in its current realization stands as a fully operational, institutional-grade academic achievement aligned with the socio-economic needs of Tamil Nadu's farming community.

---
