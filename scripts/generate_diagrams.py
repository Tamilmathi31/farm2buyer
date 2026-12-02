import os
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as patches
from matplotlib.patches import FancyBboxPatch, ArrowStyle, ConnectionPatch
import numpy as np

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "Farm2Buyer_Report_Output")
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Theme Colors
FOREST_GREEN = "#245C3A"
LEAF_GREEN = "#6B9E45"
WARM_CREAM = "#F7F4E8"
GOLDEN_YELLOW = "#E5B84B"
EARTH_BROWN = "#795548"
BG_LIGHT = "#F9FBF9"
CARD_BG = "#FFFFFF"
TEXT_DARK = "#1E293B"
TEXT_MUTED = "#475569"
BORDER_COLOR = "#CBD5E1"
ACCENT_BLUE = "#0284C7"
ACCENT_PURPLE = "#7C3AED"

def draw_badge(ax, x, y, text, bg_color=LEAF_GREEN, text_color="white", fontsize=9):
    ax.text(x, y, f" {text} ", ha="center", va="center", fontsize=fontsize,
            fontweight="bold", color=text_color,
            bbox=dict(boxstyle="round,pad=0.28", facecolor=bg_color, edgecolor="none"))

def draw_card(ax, x, y, w, h, title, items, header_bg=FOREST_GREEN, card_bg=CARD_BG, border_color=BORDER_COLOR, title_color="white"):
    # Main card box
    rect = FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.01,rounding_size=0.02",
                          facecolor=card_bg, edgecolor=border_color, linewidth=1.4, zorder=2)
    ax.add_patch(rect)
    
    # Header box
    header_h = 0.052 * (h / 0.3)
    header_rect = FancyBboxPatch((x, y + h - header_h), w, header_h,
                                 boxstyle="round,pad=0.01,rounding_size=0.02",
                                 facecolor=header_bg, edgecolor="none", zorder=3)
    ax.add_patch(header_rect)
    
    # Title
    ax.text(x + w / 2, y + h - header_h / 2, title, ha="center", va="center",
            fontsize=10.5, fontweight="bold", color=title_color, zorder=4)
    
    # Items
    start_y = y + h - header_h - 0.022
    spacing = (h - header_h - 0.035) / max(len(items), 1)
    for i, it in enumerate(items):
        item_y = start_y - i * spacing
        ax.text(x + 0.018, item_y, f"• {it}", ha="left", va="center",
                fontsize=8.5, color=TEXT_DARK, zorder=4)

# ==========================================
# 1. High-Level System Architecture Diagram
# ==========================================
def generate_architecture_diagram():
    fig, ax = plt.subplots(figsize=(13.5, 9.2), dpi=300)
    ax.set_facecolor(BG_LIGHT)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis("off")

    # Title & Subtitle banner
    title_rect = FancyBboxPatch((0.03, 0.91), 0.94, 0.075, boxstyle="round,pad=0.01,rounding_size=0.015",
                                facecolor=FOREST_GREEN, edgecolor="none", zorder=2)
    ax.add_patch(title_rect)
    ax.text(0.5, 0.955, "FARM2BUYER — HIGH-LEVEL SYSTEM ARCHITECTURE",
            ha="center", va="center", fontsize=15, fontweight="bold", color="white", zorder=3)
    ax.text(0.5, 0.925, "Layered Architecture: React SPA Frontend -> Express/Node.js API -> ML Inference Subsystem -> Prisma SQLite Persistence",
            ha="center", va="center", fontsize=9.5, color="#E2E8F0", zorder=3)

    # Actor Badges (Top Row)
    actors = [
        ("Farmer (Producer / Seller)", "Listings, Passport, Verification", 0.16, FOREST_GREEN),
        ("Buyer (Purchaser / Trader)", "Marketplace, Trust Score, Audio Call", 0.50, ACCENT_BLUE),
        ("Administrator (Platform Ops)", "Verification, Audit, Analytics", 0.84, EARTH_BROWN)
    ]
    for name, sub, cx, col in actors:
        box = FancyBboxPatch((cx - 0.13, 0.81), 0.26, 0.065, boxstyle="round,pad=0.01,rounding_size=0.015",
                             facecolor="white", edgecolor=col, linewidth=1.8, zorder=3)
        ax.add_patch(box)
        ax.text(cx, 0.852, name, ha="center", va="center", fontsize=10, fontweight="bold", color=col, zorder=4)
        ax.text(cx, 0.828, sub, ha="center", va="center", fontsize=7.8, color=TEXT_MUTED, zorder=4)
        # Flow down arrow
        ax.annotate('', xy=(cx, 0.745), xytext=(cx, 0.81),
                    arrowprops=dict(arrowstyle="-|>", color=col, lw=1.6), zorder=5)

    # Layer 1: Frontend Client Layer (React 18 + Vite)
    bg1 = FancyBboxPatch((0.03, 0.53), 0.94, 0.21, boxstyle="round,pad=0.01,rounding_size=0.015",
                         facecolor="#F0FDF4", edgecolor=LEAF_GREEN, linewidth=1.2, linestyle="--", zorder=1)
    ax.add_patch(bg1)
    ax.text(0.045, 0.72, "CLIENT PRESENTATION LAYER (React 18 + Vite + Tailwind CSS + TypeScript)",
            fontsize=9.5, fontweight="bold", color=FOREST_GREEN, zorder=2)

    draw_card(ax, 0.05, 0.545, 0.21, 0.16, "Pages & Views",
              ["Home / Marketplace (Search)", "ProductDetail & AI Rating", "Animal Digital Passport", "Farmer/Buyer/Admin Dashboards", "Chat & Call Interface"],
              header_bg=FOREST_GREEN)

    draw_card(ax, 0.28, 0.545, 0.21, 0.16, "State & Contexts",
              ["AuthContext (JWT & Role)", "LanguageContext (Tamil/EN)", "SocketContext (Real-time)", "Wishlist & Booking State", "Responsive Navigation"],
              header_bg="#2D6A4F")

    draw_card(ax, 0.51, 0.545, 0.21, 0.16, "API Client & Services",
              ["Axios HTTP Client Service", "listing.service.ts", "passport.service.ts", "priceEstimator.service.ts", "auth.service.ts"],
              header_bg="#386641")

    draw_card(ax, 0.74, 0.545, 0.21, 0.16, "Real-Time / Media",
              ["Socket.io Client (Chat events)", "WebRTC RTCPeerConnection", "In-Browser Voice Calling", "STUN Peer Negotiation", "Real-time Notification Bell"],
              header_bg="#40531B")

    # Flow arrows between Frontend and Backend
    ax.annotate('', xy=(0.30, 0.44), xytext=(0.30, 0.53),
                arrowprops=dict(arrowstyle="<|-|>", color=FOREST_GREEN, lw=2), zorder=5)
    ax.text(0.31, 0.485, "REST API (HTTP/JSON)", fontsize=8, fontweight="bold", color=FOREST_GREEN)

    ax.annotate('', xy=(0.75, 0.44), xytext=(0.75, 0.53),
                arrowprops=dict(arrowstyle="<|-|>", color=ACCENT_PURPLE, lw=2), zorder=5)
    ax.text(0.76, 0.485, "WebSocket (Socket.io Signaling)", fontsize=8, fontweight="bold", color=ACCENT_PURPLE)

    # Layer 2: Backend Application Layer (Node.js + Express)
    bg2 = FancyBboxPatch((0.03, 0.245), 0.94, 0.19, boxstyle="round,pad=0.01,rounding_size=0.015",
                         facecolor="#F8FAFC", edgecolor="#94A3B8", linewidth=1.2, linestyle="--", zorder=1)
    ax.add_patch(bg2)
    ax.text(0.045, 0.418, "BACKEND SERVICES LAYER (Node.js + Express.js + TypeScript REST Engine)",
            fontsize=9.5, fontweight="bold", color="#1E293B", zorder=2)

    draw_card(ax, 0.05, 0.26, 0.21, 0.145, "REST Endpoints",
              ["/api/auth (Login, Register)", "/api/listings (CRUD, Search)", "/api/animals & /passport", "/api/price-estimator", "/api/chat & /api/admin"],
              header_bg="#334155")

    draw_card(ax, 0.28, 0.26, 0.21, 0.145, "Business Services",
              ["smartPrice.service.ts", "trustScore.service.ts", "passportGenerator.ts (F2B-XX)", "bookingLifecycle.service", "imageUpload (Multer)"],
              header_bg="#475569")

    draw_card(ax, 0.51, 0.26, 0.21, 0.145, "Security & Auth",
              ["JWT Verification Middleware", "Role-Based Access (RBAC)", "Bcrypt Password Hashing", "CORS & Request Sanitization", "Static Upload Protection"],
              header_bg="#64748B")

    draw_card(ax, 0.74, 0.26, 0.21, 0.145, "Socket.io Engine",
              ["Chat Event Dispatcher", "WebRTC SDP Offer/Answer", "ICE Candidate Exchange", "Online Farmer Heartbeat", "Real-time Message Push"],
              header_bg=ACCENT_PURPLE)

    # Layer 3: Persistence and Machine Learning (Bottom Split)
    # ML Bridge Arrow
    ax.annotate('', xy=(0.28, 0.155), xytext=(0.28, 0.245),
                arrowprops=dict(arrowstyle="<|-|>", color="#D97706", lw=2), zorder=5)
    ax.text(0.12, 0.198, "child_process.execFile('python', [predict.py, JSON])", fontsize=7.6, fontweight="bold", color="#B45309")

    # DB Bridge Arrow
    ax.annotate('', xy=(0.74, 0.155), xytext=(0.74, 0.245),
                arrowprops=dict(arrowstyle="<|-|>", color=FOREST_GREEN, lw=2), zorder=5)
    ax.text(0.75, 0.198, "Prisma ORM Queries (SQL/Transactions)", fontsize=7.6, fontweight="bold", color=FOREST_GREEN)

    # ML Box
    bg_ml = FancyBboxPatch((0.03, 0.02), 0.45, 0.135, boxstyle="round,pad=0.01,rounding_size=0.015",
                           facecolor="#FFFBEB", edgecolor=GOLDEN_YELLOW, linewidth=1.5, zorder=2)
    ax.add_patch(bg_ml)
    ax.text(0.255, 0.132, "MACHINE LEARNING SUBSYSTEM (Python + Scikit-Learn)", ha="center", fontsize=9.5, fontweight="bold", color="#92400E", zorder=3)
    ax.text(0.05, 0.098, "• Model: 200-Tree RandomForestRegressor (RF-v1.0) | R² = 0.909 | MAE = ₹7,852", fontsize=8.2, color=TEXT_DARK, zorder=3)
    ax.text(0.05, 0.070, "• Preprocessing: ColumnTransformer (6 Categorical OneHot + 3 Numeric Scaled)", fontsize=8.2, color=TEXT_DARK, zorder=3)
    ax.text(0.05, 0.042, "• Pipeline Artifact: random_forest_pipeline.joblib | CLI: predict.py & train_model.py", fontsize=8.2, color=TEXT_DARK, zorder=3)
    ax.text(0.05, 0.024, "• Safe Fallback: Mathematical rule-based baseline triggered if Python/Model offline", fontsize=7.8, color="#B45309", fontstyle="italic", zorder=3)

    # DB Box
    bg_db = FancyBboxPatch((0.52, 0.02), 0.45, 0.135, boxstyle="round,pad=0.01,rounding_size=0.015",
                           facecolor="#F0FDF4", edgecolor=LEAF_GREEN, linewidth=1.5, zorder=2)
    ax.add_patch(bg_db)
    ax.text(0.745, 0.132, "DATA PERSISTENCE LAYER (Prisma ORM + SQLite dev.db)", ha="center", fontsize=9.5, fontweight="bold", color=FOREST_GREEN, zorder=3)
    ax.text(0.54, 0.098, "• Active Database: Embedded SQLite (backend/prisma/dev.db - 7.4 MB seeded)", fontsize=8.2, color=TEXT_DARK, zorder=3)
    ax.text(0.54, 0.070, "• Core Entities: User, FarmerProfile, Category, Animal, HealthRecord, Vaccination", fontsize=8.2, color=TEXT_DARK, zorder=3)
    ax.text(0.54, 0.042, "• Market Entities: Listing, BookingRequest, Message, Review, Wishlist, Notification", fontsize=8.2, color=TEXT_DARK, zorder=3)
    ax.text(0.54, 0.024, "• ML Historical Audit Table: PriceHistory (122 Reference Shandy Benchmark Records)", fontsize=7.8, color=FOREST_GREEN, fontweight="semibold", zorder=3)

    plt.tight_layout()
    out_file = os.path.join(OUTPUT_DIR, "Farm2Buyer_Architecture_Diagram.png")
    plt.savefig(out_file, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"Generated Architecture Diagram: {out_file}")

# ==========================================
# 2. ML Workflow Diagram
# ==========================================
def generate_ml_workflow_diagram():
    fig, ax = plt.subplots(figsize=(13.5, 9.0), dpi=300)
    ax.set_facecolor(BG_LIGHT)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis("off")

    # Banner
    title_rect = FancyBboxPatch((0.03, 0.91), 0.94, 0.075, boxstyle="round,pad=0.01,rounding_size=0.015",
                                facecolor=FOREST_GREEN, edgecolor="none", zorder=2)
    ax.add_patch(title_rect)
    ax.text(0.5, 0.955, "FARM2BUYER — RANDOM FOREST PRICE ESTIMATION ML WORKFLOW",
            ha="center", va="center", fontsize=15, fontweight="heavy", color="white", zorder=3)
    ax.text(0.5, 0.925, "Dual Lifecycle Pipeline: Supervised Model Training & Evaluation ➔ Runtime Child-Process Inference Engine",
            ha="center", va="center", fontsize=9.5, color="#E2E8F0", zorder=3)

    # Section A: Training & Offline Evaluation (Top Half)
    ax.text(0.04, 0.865, "PHASE 1: OFFLINE DATASET PIPELINE & MODEL TRAINING (train_model.py)",
            fontsize=11, fontweight="bold", color=FOREST_GREEN)

    train_steps = [
        ("1. Data Ingestion", ["PriceHistory Table / CSV", "122 Livestock Records", "Audit: SAMPLE/REFERENCE", "APMC Market Calibration"], 0.05, 0.17),
        ("2. Trait Separation", ["3 Numerical Features:", "  age, weight, milkYield", "6 Categorical Features:", "  type, breed, gender, etc."], 0.24, 0.17),
        ("3. Preprocessing", ["ColumnTransformer:", "• Num: SimpleImputer", "  + StandardScaler", "• Cat: OneHotEncoder"], 0.43, 0.17),
        ("4. Split & Fit", ["80/20 Train/Test Split", "Train: 97 | Test: 25", "RandomForestRegressor", "200 Trees, max_depth=16"], 0.62, 0.17),
        ("5. Metrics & Artifact", ["MAE = ₹7,852.35", "RMSE = ₹13,090.09", "R² Score = 0.909 (90.9%)", "random_forest_pipeline.joblib"], 0.81, 0.17)
    ]

    for title, lines, x, w in train_steps:
        card = FancyBboxPatch((x, 0.60), w, 0.245, boxstyle="round,pad=0.01,rounding_size=0.015",
                              facecolor="white", edgecolor=FOREST_GREEN, linewidth=1.3, zorder=2)
        ax.add_patch(card)
        # Header strip
        strip = FancyBboxPatch((x, 0.805), w, 0.04, boxstyle="round,pad=0.01,rounding_size=0.015",
                               facecolor=FOREST_GREEN, edgecolor="none", zorder=3)
        ax.add_patch(strip)
        ax.text(x + w/2, 0.825, title, ha="center", va="center", fontsize=9, fontweight="bold", color="white", zorder=4)
        for idx, line in enumerate(lines):
            ax.text(x + 0.012, 0.77 - idx * 0.038, line, fontsize=8, color=TEXT_DARK, zorder=4)

    # Arrows between training steps
    for i in range(4):
        ax.annotate('', xy=(train_steps[i+1][2] - 0.005, 0.72), xytext=(train_steps[i][2] + train_steps[i][3] + 0.005, 0.72),
                    arrowprops=dict(arrowstyle="-|>", color=LEAF_GREEN, lw=2), zorder=5)

    # Section B: Runtime Inference Flow (Bottom Half)
    ax.text(0.04, 0.535, "PHASE 2: REAL-TIME INFERENCE & SMART PRICE RATING (predict.py & smartPrice.service.ts)",
            fontsize=11, fontweight="bold", color="#B45309")

    inf_steps = [
        ("Listing Submission", ["Farmer inputs traits:", "• Species, Breed, Age", "• Weight, Milk Yield", "• Asking Price & District"], 0.05, 0.17, "#D97706"),
        ("Backend Dispatch", ["smartPrice.service.ts", "execFile('python')", "Serializes JSON payload", "Resilient Fallback Guard"], 0.24, 0.17, "#D97706"),
        ("Model Execution", ["predict.py loads:", "joblib pipeline (200 trees)", "Applies ColumnTransformer", "Predicts Point Estimate ŷ"], 0.43, 0.17, "#D97706"),
        ("Spread & Banding", ["Estimator variance std_dev", "Error margin = max(MAE, std)", "Band: [ŷ - margin, ŷ + margin]", "Step Rounding (₹500 / ₹50)"], 0.62, 0.17, "#D97706"),
        ("Market Insights", ["Buyer / Seller Badges:", "• GREAT_DEAL (< Min)", "• FAIR MARKET (Within)", "• ABOVE_MARKET (> Max)"], 0.81, 0.17, "#D97706")
    ]

    for title, lines, x, w, col in inf_steps:
        card = FancyBboxPatch((x, 0.27), w, 0.245, boxstyle="round,pad=0.01,rounding_size=0.015",
                              facecolor="#FFFBEB", edgecolor=col, linewidth=1.3, zorder=2)
        ax.add_patch(card)
        # Header strip
        strip = FancyBboxPatch((x, 0.475), w, 0.04, boxstyle="round,pad=0.01,rounding_size=0.015",
                               facecolor=col, edgecolor="none", zorder=3)
        ax.add_patch(strip)
        ax.text(x + w/2, 0.495, title, ha="center", va="center", fontsize=9, fontweight="bold", color="white", zorder=4)
        for idx, line in enumerate(lines):
            ax.text(x + 0.012, 0.44 - idx * 0.038, line, fontsize=8, color=TEXT_DARK, zorder=4)

    # Arrows between inference steps
    for i in range(4):
        ax.annotate('', xy=(inf_steps[i+1][2] - 0.005, 0.39), xytext=(inf_steps[i][2] + inf_steps[i][3] + 0.005, 0.39),
                    arrowprops=dict(arrowstyle="-|>", color="#D97706", lw=2), zorder=5)

    # Connection arrow from Training Model Artifact to Runtime Model Execution
    ax.annotate('', xy=(0.515, 0.515), xytext=(0.895, 0.60),
                arrowprops=dict(arrowstyle="-|>", color=FOREST_GREEN, lw=2, linestyle=":"), zorder=5)
    ax.text(0.72, 0.555, "Loads Saved Pipeline Artifact (.joblib)", fontsize=8, fontweight="bold", color=FOREST_GREEN)

    # Bottom Note Box
    note_box = FancyBboxPatch((0.03, 0.04), 0.94, 0.18, boxstyle="round,pad=0.01,rounding_size=0.015",
                              facecolor="#F1F5F9", edgecolor="#64748B", linewidth=1.2, zorder=2)
    ax.add_patch(note_box)
    ax.text(0.045, 0.185, "DATASET INTEGRITY & ACADEMIC AUDIT CONSTRAINTS:", fontsize=9.5, fontweight="bold", color="#0F172A", zorder=3)
    ax.text(0.045, 0.150, "1. Synthetic Benchmark Disclaimer: The dataset contains 122 calibrated sample records (tagged SAMPLE/REFERENCE HISTORICAL DATA).", fontsize=8.2, color=TEXT_DARK, zorder=3)
    ax.text(0.045, 0.122, "2. Ground-Truth Realism: These records model realistic Tamil Nadu APMC / weekly livestock shandy price spreads across Kangayam, Murrah, and native breeds.", fontsize=8.2, color=TEXT_DARK, zorder=3)
    ax.text(0.045, 0.094, "3. Evaluation Interpretation: R² = 0.909 represents regression goodness-of-fit on the 20% holdout test partition, not classification accuracy.", fontsize=8.2, color=TEXT_DARK, zorder=3)
    ax.text(0.045, 0.066, "4. Fault Tolerance: If Python 3 or joblib encounters runtime failure, runFallbackCalculation() provides a baseline valuation without API downtime.", fontsize=8.2, color="#B45309", fontweight="semibold", zorder=3)

    plt.tight_layout()
    out_file = os.path.join(OUTPUT_DIR, "Farm2Buyer_ML_Workflow_Diagram.png")
    plt.savefig(out_file, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"Generated ML Workflow Diagram: {out_file}")

# ==========================================
# 3. Database Entity-Relationship Diagram
# ==========================================
def generate_database_er_diagram():
    fig, ax = plt.subplots(figsize=(14.0, 9.8), dpi=300)
    ax.set_facecolor(BG_LIGHT)
    ax.set_xlim(0, 1)
    ax.set_ylim(0, 1)
    ax.axis("off")

    # Banner
    title_rect = FancyBboxPatch((0.03, 0.915), 0.94, 0.07, boxstyle="round,pad=0.01,rounding_size=0.015",
                                facecolor=FOREST_GREEN, edgecolor="none", zorder=2)
    ax.add_patch(title_rect)
    ax.text(0.5, 0.958, "FARM2BUYER — DATABASE ENTITY-RELATIONSHIP (ER) DIAGRAM",
            ha="center", va="center", fontsize=15, fontweight="heavy", color="white", zorder=3)
    ax.text(0.5, 0.930, "Relational Data Schema Modeled via Prisma ORM v5.10.2 for Embedded SQLite (dev.db)",
            ha="center", va="center", fontsize=9.5, color="#E2E8F0", zorder=3)

    # Helper for ER Entity Box
    def draw_entity(x, y, w, h, name, fields, header_color=FOREST_GREEN):
        card = FancyBboxPatch((x, y), w, h, boxstyle="round,pad=0.008,rounding_size=0.015",
                              facecolor="white", edgecolor=header_color, linewidth=1.4, zorder=2)
        ax.add_patch(card)
        # Header
        strip_h = 0.036
        strip = FancyBboxPatch((x, y + h - strip_h), w, strip_h, boxstyle="round,pad=0.008,rounding_size=0.015",
                               facecolor=header_color, edgecolor="none", zorder=3)
        ax.add_patch(strip)
        ax.text(x + w/2, y + h - strip_h/2, name, ha="center", va="center",
                fontsize=9.5, fontweight="bold", color="white", zorder=4)
        
        spacing = (h - strip_h - 0.015) / max(len(fields), 1)
        for idx, (f_name, f_type, is_pk, is_fk) in enumerate(fields):
            curr_y = y + h - strip_h - 0.018 - idx * spacing
            prefix = "[PK] " if is_pk else ("[FK] " if is_fk else "  ")
            color = "#B91C1C" if is_pk else ("#2563EB" if is_fk else TEXT_DARK)
            ax.text(x + 0.01, curr_y, f"{prefix}{f_name}", fontsize=7.5, fontweight="bold" if (is_pk or is_fk) else "normal", color=color, zorder=4)
            ax.text(x + w - 0.01, curr_y, f_type, ha="right", fontsize=7.2, color=TEXT_MUTED, zorder=4)

    # Entities Layout
    # 1. User (Core Actor)
    draw_entity(0.04, 0.58, 0.19, 0.30, "User", [
        ("id", "UUID", True, False),
        ("email", "String (Unique)", False, False),
        ("password", "String (Bcrypt)", False, False),
        ("name", "String", False, False),
        ("phone", "String (Unique)", False, False),
        ("role", "String (FARMER/BUYER)", False, False),
        ("isVerified", "Boolean", False, False),
        ("district", "String (Erode)", False, False),
        ("village", "String", False, False),
        ("createdAt", "DateTime", False, False)
    ], header_color=FOREST_GREEN)

    # 2. FarmerProfile (1-to-1 with User)
    draw_entity(0.04, 0.30, 0.19, 0.24, "FarmerProfile", [
        ("id", "UUID", True, False),
        ("userId", "UUID", False, True),
        ("farmName", "String", False, False),
        ("experienceYears", "Int", False, False),
        ("totalLandAcres", "Float", False, False),
        ("isGovtVerified", "Boolean", False, False),
        ("rating", "Float (4.8)", False, False),
        ("totalReviews", "Int", False, False)
    ], header_color="#2D6A4F")

    # 3. Category
    draw_entity(0.28, 0.73, 0.19, 0.15, "Category", [
        ("id", "UUID", True, False),
        ("name", "String (Unique)", False, False),
        ("nameTa", "String (Tamil Name)", False, False),
        ("slug", "String (Unique)", False, False),
        ("isLivestock", "Boolean", False, False)
    ], header_color="#386641")

    # 4. Animal (Digital Passport entity)
    draw_entity(0.28, 0.30, 0.20, 0.38, "Animal (Passport)", [
        ("id", "UUID", True, False),
        ("animalId", "String (F2B-XX)", False, False),
        ("farmerId", "UUID", False, True),
        ("categoryId", "UUID", False, True),
        ("name / breed", "String", False, False),
        ("ageYears / Months", "Int", False, False),
        ("gender", "String", False, False),
        ("weightKg", "Float", False, False),
        ("milkDailyLiters", "Float", False, False),
        ("vaccinationStatus", "String", False, False),
        ("healthStatus", "String", False, False),
        ("trustScore", "Int (0-100)", False, False),
        ("recommendedPrice", "Float (ML)", False, False),
        ("status", "AVAILABLE/SOLD", False, False)
    ], header_color=FOREST_GREEN)

    # 5. HealthRecord
    draw_entity(0.53, 0.65, 0.19, 0.23, "HealthRecord", [
        ("id", "UUID", True, False),
        ("animalId", "UUID", False, True),
        ("recordDate", "DateTime", False, False),
        ("condition", "String", False, False),
        ("veterinarian", "String", False, False),
        ("treatment", "String", False, False),
        ("notes", "String?", False, False)
    ], header_color="#475569")

    # 6. VaccinationRecord
    draw_entity(0.53, 0.37, 0.19, 0.23, "VaccinationRecord", [
        ("id", "UUID", True, False),
        ("animalId", "UUID", False, True),
        ("vaccineName", "String", False, False),
        ("dateAdministered", "DateTime", False, False),
        ("nextDueDate", "DateTime?", False, False),
        ("administeredBy", "String", False, False)
    ], header_color="#475569")

    # 7. Listing (Marketplace Post)
    draw_entity(0.76, 0.44, 0.20, 0.44, "Listing", [
        ("id", "UUID", True, False),
        ("title / titleTa", "String", False, False),
        ("price", "Float", False, False),
        ("categoryId", "UUID", False, True),
        ("farmerId", "UUID", False, True),
        ("animalId", "UUID?", False, True),
        ("locationDistrict", "String", False, False),
        ("imagesJson", "String (JSON)", False, False),
        ("status", "AVAILABLE/SOLD", False, False),
        ("priceRating", "FAIR/HIGH/LOW", False, False),
        ("predictedPrice", "Float? (ML)", False, False),
        ("estimatedMin/Max", "Float? (ML)", False, False),
        ("views", "Int", False, False)
    ], header_color=FOREST_GREEN)

    # 8. BookingRequest
    draw_entity(0.76, 0.19, 0.20, 0.21, "BookingRequest", [
        ("id", "UUID", True, False),
        ("listingId", "UUID", False, True),
        ("buyerId", "UUID", False, True),
        ("status", "PENDING/ACCEPTED", False, False),
        ("note", "String?", False, False),
        ("createdAt", "DateTime", False, False)
    ], header_color=ACCENT_BLUE)

    # 9. Message & Review (Bottom Left)
    draw_entity(0.04, 0.05, 0.21, 0.21, "Message & Review", [
        ("Message.id", "UUID", True, False),
        ("senderId / receiverId", "UUID", False, True),
        ("listingId", "UUID?", False, True),
        ("text / read", "String / Bool", False, False),
        ("Review.id", "UUID", True, False),
        ("reviewerId / farmerId", "UUID", False, True),
        ("rating / comment", "Int / String", False, False)
    ], header_color="#64748B")

    # 10. PriceHistory (ML Reference Table)
    draw_entity(0.28, 0.05, 0.44, 0.21, "PriceHistory (ML Reference Sales Table)", [
        ("id", "UUID", True, False),
        ("animalType, breed, gender, district", "String (Categorical)", False, False),
        ("age, weight, milkYield", "Float / Int (Numerical Traits)", False, False),
        ("healthStatus, vaccinationStatus", "String (Clinical Traits)", False, False),
        ("finalPrice", "Float (Verified Historical Transaction in INR ₹)", False, False),
        ("isVerifiedSale / sourceLabel", "Boolean / 'SAMPLE/REFERENCE HISTORICAL DATA'", False, False)
    ], header_color=GOLDEN_YELLOW)

    # Cardinality Arrows
    def draw_rel(x1, y1, x2, y2, label=""):
        ax.annotate('', xy=(x2, y2), xytext=(x1, y1),
                    arrowprops=dict(arrowstyle="->", color="#334155", lw=1.3, shrinkA=5, shrinkB=5), zorder=5)
        if label:
            mx, my = (x1 + x2)/2, (y1 + y2)/2
            ax.text(mx, my + 0.012, label, fontsize=6.8, fontweight="bold", color=FOREST_GREEN,
                    bbox=dict(boxstyle="round,pad=0.15", facecolor="white", edgecolor="none"))

    # User -> FarmerProfile (1 to 1)
    draw_rel(0.135, 0.58, 0.135, 0.54, "1 : 0..1")
    # User -> Animal (1 to N)
    draw_rel(0.23, 0.65, 0.28, 0.55, "1 : N")
    # Category -> Animal (1 to N)
    draw_rel(0.37, 0.73, 0.37, 0.68, "1 : N")
    # Animal -> HealthRecord (1 to N)
    draw_rel(0.48, 0.58, 0.53, 0.72, "1 : N")
    # Animal -> VaccinationRecord (1 to N)
    draw_rel(0.48, 0.45, 0.53, 0.45, "1 : N")
    # Animal -> Listing (0..1 to 1)
    draw_rel(0.48, 0.50, 0.76, 0.62, "0..1 : 1")
    # Listing -> BookingRequest (1 to N)
    draw_rel(0.86, 0.44, 0.86, 0.40, "1 : N")

    plt.tight_layout()
    out_file = os.path.join(OUTPUT_DIR, "Farm2Buyer_Database_ER_Diagram.png")
    plt.savefig(out_file, dpi=300, bbox_inches='tight')
    plt.close()
    print(f"Generated Database ER Diagram: {out_file}")

if __name__ == "__main__":
    generate_architecture_diagram()
    generate_ml_workflow_diagram()
    generate_database_er_diagram()
