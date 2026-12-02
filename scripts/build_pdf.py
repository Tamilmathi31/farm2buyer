import os
import sys
from reportlab.lib.pagesizes import A4
from reportlab.lib import colors
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.platypus import (
    SimpleDocTemplate, Paragraph, Table, TableStyle, Image as RLImage,
    Spacer, PageBreak, KeepTogether, HRFlowable
)
from reportlab.pdfgen import canvas

OUTPUT_DIR = os.path.join(os.path.dirname(__file__), "..", "Farm2Buyer_Report_Output")
os.makedirs(OUTPUT_DIR, exist_ok=True)

# Theme Palette
C_FOREST = colors.HexColor("#245C3A")
C_LEAF = colors.HexColor("#6B9E45")
C_GOLD = colors.HexColor("#E5B84B")
C_CREAM = colors.HexColor("#F7F4E8")
C_DARK = colors.HexColor("#1E293B")
C_MUTED = colors.HexColor("#64748B")
C_LIGHT_ROW = colors.HexColor("#F9FBF9")
C_BORDER = colors.HexColor("#CBD5E1")

# Custom Canvas for Two-Pass Page Numbering & Running Header/Footer
class NumberedCanvas(canvas.Canvas):
    def __init__(self, *args, **kwargs):
        super(NumberedCanvas, self).__init__(*args, **kwargs)
        self._saved_page_states = []

    def showPage(self):
        self._saved_page_states.append(dict(self.__dict__))
        self._startPage()

    def save(self):
        num_pages = len(self._saved_page_states)
        for state in self._saved_page_states:
            self.__dict__.update(state)
            self.draw_page_decorations(num_pages)
            super(NumberedCanvas, self).showPage()
        super(NumberedCanvas, self).save()

    def draw_page_decorations(self, page_count):
        if self._pageNumber == 1:
            # Front Cover - Top banner strip and accent arc
            self.saveState()
            self.setFillColor(C_FOREST)
            self.rect(0, 810, 595.27, 32, fill=1, stroke=0)
            self.setFillColor(C_LEAF)
            self.rect(0, 804, 595.27, 6, fill=1, stroke=0)
            self.setFillColor(C_GOLD)
            self.rect(0, 800, 595.27, 4, fill=1, stroke=0)
            # Bottom green footer bar
            self.setFillColor(C_FOREST)
            self.rect(0, 0, 595.27, 18, fill=1, stroke=0)
            self.restoreState()
            return

        self.saveState()
        # Running Header (Pages 2+)
        self.setFont("Helvetica-Bold", 8)
        self.setFillColor(C_FOREST)
        self.drawString(36, 816, "FARM2BUYER")
        self.setFont("Helvetica", 8)
        self.setFillColor(C_MUTED)
        self.drawString(98, 816, "Project Report  |  AI-Powered Agricultural & Livestock Marketplace")
        self.setStrokeColor(C_LEAF)
        self.setLineWidth(0.75)
        self.line(36, 808, 595.27 - 36, 808)

        # Running Footer (Pages 2+)
        self.setStrokeColor(C_BORDER)
        self.setLineWidth(0.5)
        self.line(36, 32, 595.27 - 36, 32)
        self.setFont("Helvetica", 7.5)
        self.setFillColor(C_MUTED)
        self.drawString(36, 22, "Department of Information Technology  |  CEG, Anna University, Chennai")
        page_str = f"Page {self._pageNumber}"
        self.drawRightString(595.27 - 36, 22, page_str)
        self.restoreState()

def build_pdf_report():
    pdf_path = os.path.join(OUTPUT_DIR, "Farm2Buyer_Project_Report.pdf")
    doc = SimpleDocTemplate(
        pdf_path,
        pagesize=A4,
        leftMargin=36,
        rightMargin=36,
        topMargin=40,
        bottomMargin=38
    )

    styles = getSampleStyleSheet()

    # Custom Typography Styles
    style_cover_dept = ParagraphStyle(
        'CoverDept',
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=13,
        textColor=C_FOREST,
        alignment=1,
        spaceAfter=3
    )

    style_cover_badge = ParagraphStyle(
        'CoverBadge',
        fontName='Helvetica-Bold',
        fontSize=11,
        leading=14,
        textColor=C_GOLD,
        alignment=1,
        spaceAfter=2
    )

    style_cover_title = ParagraphStyle(
        'CoverTitle',
        fontName='Helvetica-Bold',
        fontSize=26,
        leading=28,
        textColor=C_FOREST,
        alignment=1,
        spaceAfter=3
    )

    style_cover_sub = ParagraphStyle(
        'CoverSub',
        fontName='Helvetica-Bold',
        fontSize=11.5,
        leading=14,
        textColor=colors.HexColor("#2D6A4F"),
        alignment=1,
        spaceAfter=2
    )

    style_cover_tag = ParagraphStyle(
        'CoverTag',
        fontName='Helvetica-Oblique',
        fontSize=9.5,
        leading=12,
        textColor=C_MUTED,
        alignment=1,
        spaceAfter=8
    )

    style_h1 = ParagraphStyle(
        'CustomH1',
        fontName='Helvetica-Bold',
        fontSize=12.5,
        leading=15,
        textColor=C_FOREST,
        spaceBefore=8,
        spaceAfter=2,
        keepWithNext=True
    )

    style_h2 = ParagraphStyle(
        'CustomH2',
        fontName='Helvetica-Bold',
        fontSize=10,
        leading=12.5,
        textColor=colors.HexColor("#2D6A4F"),
        spaceBefore=6,
        spaceAfter=2,
        keepWithNext=True
    )

    style_body = ParagraphStyle(
        'CustomBody',
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.4,
        textColor=C_DARK,
        spaceAfter=4
    )

    style_bullet = ParagraphStyle(
        'CustomBullet',
        fontName='Helvetica',
        fontSize=8.5,
        leading=11.2,
        textColor=C_DARK,
        leftIndent=14,
        firstLineIndent=-9,
        spaceAfter=2.5
    )

    style_th = ParagraphStyle(
        'TableHead',
        fontName='Helvetica-Bold',
        fontSize=8,
        leading=10,
        textColor=colors.white
    )

    style_td = ParagraphStyle(
        'TableCell',
        fontName='Helvetica',
        fontSize=7.8,
        leading=9.8,
        textColor=C_DARK
    )

    style_td_bold = ParagraphStyle(
        'TableCellBold',
        fontName='Helvetica-Bold',
        fontSize=7.8,
        leading=9.8,
        textColor=C_DARK
    )

    style_callout = ParagraphStyle(
        'CalloutText',
        fontName='Helvetica-Oblique',
        fontSize=8.2,
        leading=11,
        textColor=C_DARK
    )

    style_cap = ParagraphStyle(
        'Cap',
        fontName='Helvetica-Oblique',
        fontSize=7.8,
        leading=9.5,
        alignment=1,
        textColor=C_FOREST
    )

    def make_callout(text, bold_prefix="In simple words: "):
        p = Paragraph(f"<b>{bold_prefix}</b>{text}", style_callout)
        t = Table([[p]], colWidths=[7.2*inch])
        t.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, -1), C_CREAM),
            ('LINELEFT', (0, 0), (0, -1), 3, C_FOREST),
            ('BOX', (0, 0), (-1, -1), 0.5, C_BORDER),
            ('TOPPADDING', (0, 0), (-1, -1), 4),
            ('BOTTOMPADDING', (0, 0), (-1, -1), 4),
            ('LEFTPADDING', (0, 0), (-1, -1), 8),
            ('RIGHTPADDING', (0, 0), (-1, -1), 8),
        ]))
        return t

    story = []

    # ==========================================
    # PAGE 1: FRONT COVER PAGE
    # ==========================================
    story.append(Spacer(1, 8))
    story.append(Paragraph("COLLEGE OF ENGINEERING GUINDY, ANNA UNIVERSITY, CHENNAI<br/>DEPARTMENT OF INFORMATION TECHNOLOGY", style_cover_dept))
    story.append(Spacer(1, 4))
    story.append(Paragraph("PROJECT REPORT", style_cover_badge))
    story.append(Paragraph("FARM2BUYER", style_cover_title))
    story.append(Paragraph("AI-Powered Agricultural and Livestock Marketplace", style_cover_sub))
    story.append(Paragraph("“Everything from the farm. Everything for the farm.”", style_cover_tag))

    # Cover Illustration Image
    cover_art_path = os.path.join(OUTPUT_DIR, "farm2buyer_cover_illustration.jpg")
    if os.path.exists(cover_art_path):
        story.append(RLImage(cover_art_path, width=7.2*inch, height=3.6*inch))

    story.append(Spacer(1, 6))

    # Cover Team Details Table
    team_data = [
        [Paragraph("S. No.", style_th), Paragraph("Name of the Student", style_th), Paragraph("Roll Number", style_th), Paragraph("Department", style_th)],
        [Paragraph("1", style_td_bold), Paragraph("Tamilmathi M", style_td_bold), Paragraph("2024115093", style_td), Paragraph("Information Technology", style_td)],
        [Paragraph("2", style_td_bold), Paragraph("Sridharan", style_td_bold), Paragraph("2024115063", style_td), Paragraph("Information Technology", style_td)],
        [Paragraph("3", style_td_bold), Paragraph("Tamilselvan", style_td_bold), Paragraph("2024115319", style_td), Paragraph("Information Technology", style_td)]
    ]
    t_team = Table(team_data, colWidths=[0.6*inch, 2.4*inch, 1.8*inch, 2.4*inch])
    t_team.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 3),
        ('TOPPADDING', (0, 0), (-1, -1), 3),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
    ]))
    story.append(t_team)

    story.append(Spacer(1, 8))
    style_cover_foot = ParagraphStyle('CoverFoot', fontName='Helvetica', fontSize=8, leading=10.5, alignment=1, textColor=C_DARK)
    story.append(Paragraph("Submitted to: [Faculty Guide Name], [Designation]<br/>Department of Information Technology, College of Engineering Guindy, Anna University, Chennai<br/>Academic Year: [Academic Year]", style_cover_foot))

    story.append(PageBreak())

    # ==========================================
    # PAGE 2: TABLE OF CONTENTS
    # ==========================================
    story.append(Paragraph("Table of Contents", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=8))

    toc_items = [
        ("Abstract", "3"),
        ("1. Introduction", "4"),
        ("2. Problem Statement", "4"),
        ("3. Objectives", "4"),
        ("4. Scope of the Project", "5"),
        ("5. Proposed System and Unique Selling Points", "5"),
        ("6. System Architecture", "6"),
        ("7. Technology Stack", "7"),
        ("8. Database Design and Architecture Rationale", "7"),
        ("9. Module Description", "8"),
        ("10. AI and Machine-Learning-Based Price Estimation", "9"),
        ("11. Key Technical Workflow: End-to-End Hybrid ML Price Estimation", "10"),
        ("12. Database Design Details", "10"),
        ("Figure 3: Entity-Relationship Diagram of Farm2Buyer", "11"),
        ("13. Security and Reliability", "12"),
        ("14. Challenges Faced and How We Solved Them", "12"),
        ("15. Testing and Quality Assurance", "13"),
        ("16. System Requirements, Setup and Deployment", "13"),
        ("17. Repository Structure", "14"),
        ("18. Results and Benefits", "14"),
        ("19. Limitations", "14"),
        ("20. Future Enhancements", "15"),
        ("21. Glossary of Key Terms", "15"),
        ("22. Conclusion", "15"),
    ]

    toc_table_data = []
    style_toc_title = ParagraphStyle('TOCTitle', fontName='Helvetica', fontSize=8.5, leading=12, textColor=C_DARK)
    style_toc_page = ParagraphStyle('TOCPage', fontName='Helvetica-Bold', fontSize=8.5, leading=12, alignment=2, textColor=C_FOREST)

    for title, pg in toc_items:
        dots = ". " * int((68 - len(title)) / 2)
        toc_table_data.append([
            Paragraph(f"{title} <font color='#94A3B8'>{dots}</font>", style_toc_title),
            Paragraph(pg, style_toc_page)
        ])

    t_toc = Table(toc_table_data, colWidths=[6.6*inch, 0.6*inch])
    t_toc.setStyle(TableStyle([
        ('VALIGN', (0, 0), (-1, -1), 'MIDDLE'),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 1.5),
        ('TOPPADDING', (0, 0), (-1, -1), 1.5),
    ]))
    story.append(t_toc)

    story.append(PageBreak())

    # ==========================================
    # PAGE 3: ABSTRACT
    # ==========================================
    story.append(Paragraph("Abstract", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=8))
    story.append(Paragraph("<b>Farm2Buyer</b> is a full-stack, AI-powered agricultural and livestock marketplace engineered to address systemic inefficiencies, information asymmetry, and economic exploitation in rural cattle trading across Tamil Nadu, India. In traditional weekly physical livestock markets (<i>shandies</i>), smallholder farmers frequently forfeit 15% to 20% of transaction values to speculative brokers and face severe price volatility caused by a lack of transparent valuation benchmarks. Prospective buyers, conversely, possess no verifiable mechanism to validate livestock health records, vaccination adherence, biological age, or lactation yield prior to physical inspection.", style_body))
    story.append(Paragraph("Farm2Buyer resolves these structural bottlenecks through an integrated, zero-commission digital ecosystem providing three novel capabilities:", style_body))
    story.append(Paragraph("&bull; <b>Animal Digital Passport (F2B-XXXXX):</b> A structured, auditable medical record documenting veterinary inspections, vaccination schedules, lactation cycles, and biological attributes for cattle, buffaloes, goats, sheep, and native working animals.", style_bullet))
    story.append(Paragraph("&bull; <b>Animal Trust Score (0–100):</b> A transparent, multi-factor algorithmic credibility index synthesizing government farmer verification, clinical health history, vaccination completeness, seller rating, and profile integrity into an interpretable metric.", style_bullet))
    story.append(Paragraph("&bull; <b>AI-Powered Smart Price Estimator:</b> A supervised machine learning subsystem utilizing a 200-tree <b>Random Forest Regressor</b> (RF-v1.0), trained on historical Tamil Nadu shandy transaction records to compute fair market valuations, establish statistical confidence intervals (±15%), and generate actionable pricing badges (GREAT DEAL, FAIR MARKET PRICE, ABOVE MARKET).", style_bullet))
    story.append(Paragraph("The technical implementation is developed as an end-to-end type-safe TypeScript architecture comprising a React 18 single-page application built with Vite and Tailwind CSS, backed by a Node.js and Express RESTful API server. Data persistence is managed via Prisma ORM utilizing an embedded SQLite database (<code>dev.db</code>), ensuring 100% self-contained local demonstrability without external database server dependencies. Real-time interpersonal negotiation is facilitated through Socket.io chat and in-browser WebRTC peer-to-peer audio calling. Complete English and Tamil (தமிழ்) bilingual support guarantees accessibility for rural agriculturalists.", style_body))
    story.append(Spacer(1, 4))
    story.append(Paragraph("<b>Keywords:</b> agricultural marketplace, livestock price estimation, Random Forest Regressor, Animal Digital Passport, Trust Score, bilingual UI, WebRTC, Prisma ORM, SQLite, Tamil Nadu agriculture.", style_body))

    story.append(PageBreak())

    # ==========================================
    # PAGE 4: 1. INTRODUCTION, 2. PROBLEM STATEMENT, 3. OBJECTIVES
    # ==========================================
    story.append(Paragraph("1. Introduction", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("Livestock rearing and agricultural commerce form the economic backbone of rural Tamil Nadu, serving as both primary livelihood and liquid financial reserve for smallholder farmers. Despite technological advancements in urban commerce, the rural livestock trade remains largely trapped in informal, century-old physical shandy mechanisms. Farmers transport livestock across significant distances to weekly markets without knowing whether fair market prices will be realized. Within these shandies, an entrenched network of commission brokers (<i>tharagars</i>) exploits the absence of formal pricing data, systematically undervaluing farmers' prized livestock while inflating acquisition costs for buyers.", style_body))
    story.append(Paragraph("Farm2Buyer is developed to eliminate these structural barriers. Operating under the guiding ethos <b>“Everything from the farm. Everything for the farm.”</b>, the platform provides a direct, transparent, and technology-empowered bridge between agricultural producers and commercial buyers. By coupling digital marketplace capabilities with biological data tracking and machine learning valuation models, Farm2Buyer equips rural farmers with institutional-grade trading tools directly accessible through desktop and mobile web browsers.", style_body))

    story.append(Paragraph("1.1 The project in one minute", style_h2))
    pillar_data = [
        [Paragraph("Pillar", style_th), Paragraph("What it means in Farm2Buyer", style_th)],
        [Paragraph("DISCOVER", style_td_bold), Paragraph("Explore a regional catalogue of livestock and produce with multi-faceted filtering by species, breed, price, district, and lactation yield.", style_td)],
        [Paragraph("VERIFY", style_td_bold), Paragraph("Inspect structured Animal Digital Passports containing clinical histories, TANUVAS veterinary records, and an automated 5-factor Trust Score (0–100).", style_td)],
        [Paragraph("ESTIMATE", style_td_bold), Paragraph("Access real-time price recommendations powered by a 200-tree Random Forest Regressor trained on regional shandy data.", style_td)],
        [Paragraph("TRANSACT", style_td_bold), Paragraph("Negotiate directly with 0% intermediary commission via in-browser WebRTC voice calling, Socket.io chat, and structured farm visit booking requests.", style_td)]
    ]
    t_pillar = Table(pillar_data, colWidths=[1.3*inch, 5.9*inch])
    t_pillar.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(t_pillar)
    story.append(Spacer(1, 3))

    story.append(Paragraph("2. Problem Statement", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    prob_data = [
        [Paragraph("Problem Area", style_th), Paragraph("Description of Market Inefficiency", style_th)],
        [Paragraph("Intermediary Dependency", style_td_bold), Paragraph("Rural farmers depend heavily on physical shandy middlemen who extract 15%–20% commissions on livestock transactions.", style_td)],
        [Paragraph("Information Asymmetry", style_td_bold), Paragraph("Buyers lack verifiable mechanisms to validate claims regarding an animal's true age, health, vaccination history, or daily milk yield.", style_td)],
        [Paragraph("Opaque Pricing", style_td_bold), Paragraph("Absence of localized price benchmarks forces distressed farmers to accept arbitrary, discounted offers during off-seasons.", style_td)],
        [Paragraph("Language Barriers", style_td_bold), Paragraph("Prevailing e-commerce applications are predominantly English-centric and technically complex for rural farming communities.", style_td)],
        [Paragraph("Transportation Overhead", style_td_bold), Paragraph("Physical transport of heavy livestock to distant shandies incurs high logistics costs, physical injury, and animal dehydration.", style_td)]
    ]
    t_prob = Table(prob_data, colWidths=[1.8*inch, 5.4*inch])
    t_prob.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(t_prob)
    story.append(Paragraph("These problems create three real economic costs: <b>commission leakage</b> (systematic loss of farmer margins), <b>adverse selection</b> (buyer hesitance caused by unverified health claims), and <b>market fragmentation</b> (geographic isolation of smallholder dairy farmers).", style_body))

    story.append(Paragraph("3. Objectives", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("&bull; Centralize agricultural and livestock discovery through a unified digital marketplace.", style_bullet))
    story.append(Paragraph("&bull; Provide structured Animal Digital Passports (F2B-XXXXX) for health and vaccination tracking.", style_bullet))
    story.append(Paragraph("&bull; Compute an algorithmic 5-Factor Animal Trust Score (0–100) to support buyer decisions.", style_bullet))
    story.append(Paragraph("&bull; Deploy a Scikit-learn Random Forest Regressor (RF-v1.0) to estimate fair market livestock prices.", style_bullet))
    story.append(Paragraph("&bull; Deliver in-browser peer-to-peer WebRTC voice calling, Socket.io chat, and bilingual Tamil/English localization.", style_bullet))

    story.append(PageBreak())

    # ==========================================
    # PAGE 5: 4. SCOPE, 5. PROPOSED SYSTEM & USPS
    # ==========================================
    story.append(Paragraph("4. Scope of the Project", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("The documented scope covers user registration and role-based authentication (FARMER, BUYER, ADMIN), livestock and agricultural produce listing management, animal health record logging, automated Trust Score calculation, Random Forest price estimation, Socket.io chat, WebRTC voice negotiation, Tamil/English bilingual localization, and administrator moderation.", style_body))
    story.append(make_callout("Out of scope for this build: automated escrow payment gateway processing (settlement occurs offline between parties), biometric RFID livestock identification, and real-time synchronization with state government veterinary clinical ERP servers.", bold_prefix="Scope Boundary Notice: "))
    story.append(Spacer(1, 4))

    story.append(Paragraph("5. Proposed System and Unique Selling Points", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("The proposed system replaces fragmented physical middlemen with an integrated digital workflow connecting farmer listing creation, AI price evaluation, digital passport verification, and direct buyer communication into one seamless platform.", style_body))

    usp_data = [
        [Paragraph("Distinctive Feature", style_th), Paragraph("Implementation in Farm2Buyer", style_th)],
        [Paragraph("0% Commission Direct Trade", style_td_bold), Paragraph("Direct farmer-to-buyer negotiation via Socket.io chat and WebRTC audio calling.", style_td)],
        [Paragraph("Animal Digital Passport", style_td_bold), Paragraph("Unique digital ID (F2B-XXXXX) encapsulating clinical history, vaccines, and lactation data.", style_td)],
        [Paragraph("5-Factor Trust Score", style_td_bold), Paragraph("Deterministic mathematical scoring (0–100) evaluating verification, medical logs, and reviews.", style_td)],
        [Paragraph("Random Forest Price Estimator", style_td_bold), Paragraph("200-tree Scikit-learn pipeline establishing statistical fair market price bands (±15%).", style_td)],
        [Paragraph("Resilient Hybrid Bridge", style_td_bold), Paragraph("Node.js child-process execution with automatic fallback to deterministic mathematical rules.", style_td)],
        [Paragraph("Hyperlocal Regional Discovery", style_td_bold), Paragraph("Location indexing across 12 Tamil Nadu districts with localized breed filtering.", style_td)],
        [Paragraph("Bilingual Localized Interface", style_td_bold), Paragraph("Instant header toggle switching UI strings between English and Tamil (தமிழ்).", style_td)],
        [Paragraph("State-Machine Booking Flow", style_td_bold), Paragraph("Atomic lifecycle management (AVAILABLE -> BOOKING_REQUESTED -> RESERVED -> SOLD).", style_td)]
    ]
    t_usp = Table(usp_data, colWidths=[2.2*inch, 5.0*inch])
    t_usp.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2.5),
        ('TOPPADDING', (0, 0), (-1, -1), 2.5),
    ]))
    story.append(t_usp)

    story.append(PageBreak())

    # ==========================================
    # PAGE 6: 6. SYSTEM ARCHITECTURE
    # ==========================================
    story.append(Paragraph("6. System Architecture", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("Farm2Buyer follows a modular, layered service-oriented architecture comprising four core tiers: Client Presentation Layer (React 18 + Vite), Backend Application Layer (Node.js + Express + TypeScript), Machine Learning Subsystem (Python + Scikit-Learn), and Persistence Layer (Prisma ORM + SQLite).", style_body))

    arch_img = os.path.join(OUTPUT_DIR, "Farm2Buyer_Architecture_Diagram.png")
    if os.path.exists(arch_img):
        story.append(RLImage(arch_img, width=7.2*inch, height=4.1*inch))
        story.append(Paragraph("Figure 1: High-Level System Architecture of Farm2Buyer", style_cap))
        story.append(Spacer(1, 4))

    story.append(Paragraph("6.1 End-to-end request flow", style_h2))
    flow_data = [
        [Paragraph("Step", style_th), Paragraph("What happens across the architecture", style_th)],
        [Paragraph("1. User Action", style_td_bold), Paragraph("Farmer fills animal traits and asking price in AddListing view.", style_td)],
        [Paragraph("2. React Page", style_td_bold), Paragraph("React collects form state and invokes listing.service.ts or priceEstimator.service.ts.", style_td)],
        [Paragraph("3. Axios Client", style_td_bold), Paragraph("The client sends an HTTP POST request to /api/price-estimator/predict.", style_td)],
        [Paragraph("4. Express Route", style_td_bold), Paragraph("priceEstimator.routes.ts validates request body and dispatches to smartPrice.service.ts.", style_td)],
        [Paragraph("5. ML Bridge", style_td_bold), Paragraph("Node.js invokes child_process.execFile('python', ['ml/predict.py', jsonPayload]).", style_td)],
        [Paragraph("6. Model Execution", style_td_bold), Paragraph("predict.py loads random_forest_pipeline.joblib, preprocesses features, and computes y_hat.", style_td)],
        [Paragraph("7. JSON Response", style_td_bold), Paragraph("The Python script prints structured JSON; Express returns valuation, price band, and rating.", style_td)],
        [Paragraph("8. UI Update", style_td_bold), Paragraph("React dynamically displays price rating badge (FAIR, GREAT DEAL, ABOVE MARKET).", style_td)]
    ]
    t_flow = Table(flow_data, colWidths=[1.3*inch, 5.9*inch])
    t_flow.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 1.8),
        ('TOPPADDING', (0, 0), (-1, -1), 1.8),
    ]))
    story.append(t_flow)
    story.append(Spacer(1, 3))
    story.append(make_callout("The farmer uses the React website; the Express server receives the request, delegates computation to a Python Random Forest script, and returns fair market price bands; if Python encounters an error, a backup mathematical heuristic activates instantly so the platform never fails."))

    story.append(PageBreak())

    # ==========================================
    # PAGE 7: 7. TECHNOLOGY STACK, 8. DB DESIGN RATIONALE
    # ==========================================
    story.append(Paragraph("7. Technology Stack", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    tech_data = [
        [Paragraph("Layer / Subsystem", style_th), Paragraph("Technology & Version", style_th), Paragraph("Engineering Purpose in Farm2Buyer", style_th)],
        [Paragraph("Frontend Core", style_td_bold), Paragraph("React 18.2.0, Vite 5.1.6", style_td), Paragraph("Component-based single page UI with rapid HMR.", style_td)],
        [Paragraph("Styling & Icons", style_td_bold), Paragraph("Tailwind CSS 3.4.1, Lucide React", style_td), Paragraph("Responsive agricultural design system and UI icons.", style_td)],
        [Paragraph("Client State & Routing", style_td_bold), Paragraph("React Router DOM 6.22, Context API", style_td), Paragraph("Client-side routing, AuthContext, LanguageContext.", style_td)],
        [Paragraph("Backend Runtime", style_td_bold), Paragraph("Node.js (v20+ LTS), Express 4.18.3", style_td), Paragraph("RESTful API engine and middleware coordinator.", style_td)],
        [Paragraph("Type System", style_td_bold), Paragraph("TypeScript 5.3.3", style_td), Paragraph("Full end-to-end static typing across frontend and backend.", style_td)],
        [Paragraph("Database ORM", style_td_bold), Paragraph("Prisma Client & CLI 5.10.2", style_td), Paragraph("Type-safe database client and automated migrations.", style_td)],
        [Paragraph("Active Database", style_td_bold), Paragraph("SQLite (backend/prisma/dev.db)", style_td), Paragraph("Self-contained ACID relational database (7.4 MB seeded).", style_td)],
        [Paragraph("Real-Time Engine", style_td_bold), Paragraph("Socket.io 4.7.4 (Client & Server)", style_td), Paragraph("Real-time chat messaging and WebRTC signaling.", style_td)],
        [Paragraph("Media Negotiation", style_td_bold), Paragraph("WebRTC (RTCPeerConnection)", style_td), Paragraph("Peer-to-peer browser-based voice calling.", style_td)],
        [Paragraph("Machine Learning", style_td_bold), Paragraph("Scikit-Learn 1.9.1, Python 3.14", style_td), Paragraph("Supervised Random Forest regression pipeline.", style_td)],
        [Paragraph("Data Preprocessing", style_td_bold), Paragraph("Pandas 3.0.6, NumPy 2.5.3", style_td), Paragraph("ColumnTransformer, OneHotEncoder, StandardScaler.", style_td)],
        [Paragraph("Security", style_td_bold), Paragraph("Bcryptjs 2.4.3, JWT 9.0.2, Multer", style_td), Paragraph("Password hashing, token authentication, file filtering.", style_td)]
    ]
    t_tech = Table(tech_data, colWidths=[1.6*inch, 2.2*inch, 3.4*inch])
    t_tech.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(t_tech)
    story.append(Spacer(1, 4))

    story.append(Paragraph("8. Database Design and Architecture Rationale", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("The persistence tier of Farm2Buyer is built using Prisma ORM coupled with an embedded SQLite relational database (<code>backend/prisma/dev.db</code>).", style_body))
    story.append(Paragraph("<b>Why SQLite for Academic Evaluation?</b> In enterprise production, PostgreSQL is standard for high concurrent write volumes. However, for an academic capstone evaluation, SQLite was selected deliberately because it requires zero background daemon setup, provides full ACID compliance, and stores the entire 7.4 MB database—including seeded users, medical records, and 122 historical shandy benchmark records—in a single portable file that examiners can run without configuration.", style_body))
    story.append(make_callout("Prisma is the translator that turns TypeScript code into SQL queries. SQLite is the self-contained notebook that holds all user, animal, and transaction records on disk. Switching to PostgreSQL for enterprise scale requires modifying only the provider line in schema.prisma."))

    story.append(PageBreak())

    # ==========================================
    # PAGE 8: 9. MODULE DESCRIPTION
    # ==========================================
    story.append(Paragraph("9. Module Description", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("<b>9.1 Authentication and Account Management:</b> Manages secure user onboarding, credential verification, and role-based permissions (FARMER, BUYER, ADMIN). Passwords are encrypted with salted bcrypt hashing, and authenticated sessions are maintained via signed JSON Web Tokens (JWT).", style_body))
    story.append(Paragraph("<b>9.2 Marketplace and Listing Management:</b> Allows farmers to publish livestock and produce listings with biological traits, image uploads, and pricing. Buyers can search and filter listings across categories, districts, and price ranges.", style_body))
    story.append(Paragraph("<b>9.3 Animal Digital Passport:</b> Generates unique identifiers (<code>F2B-XXXXX</code>) for registered animals. Tracks chronological health records, veterinary checkups, vaccination compliance, lactation history, and ownership lineage.", style_body))
    story.append(Paragraph("<b>9.4 Animal Trust Score:</b> Computes an algorithmic credibility score (0–100) based on government farmer verification (max 25), health checkups (max 25), vaccination status (max 20), seller rating (max 15), and profile completeness (max 15).", style_body))
    story.append(Paragraph("<b>9.5 Smart Price Estimator:</b> Submits animal traits to the Random Forest model to calculate fair market valuation, establish a ±15% price tolerance window, and assign market ratings (FAIR, GREAT DEAL, ABOVE MARKET).", style_body))
    story.append(Paragraph("<b>9.6 Hyperlocal Discovery:</b> Connects buyers and sellers within the same district or taluk across 12 prominent agricultural districts of Tamil Nadu, minimizing animal transit stress and logistics overhead.", style_body))
    story.append(Paragraph("<b>9.7 Communication and Booking:</b> Supports direct buyer-seller negotiation via Socket.io real-time chat and in-browser WebRTC audio calling. Manages a 4-stage booking lifecycle (AVAILABLE -> BOOKING_REQUESTED -> RESERVED -> SOLD).", style_body))
    story.append(Paragraph("<b>9.8 Bilingual Interface:</b> Features a dynamic language toggle switching all UI text and database category attributes between English and Tamil (தமிழ்) without page reload.", style_body))
    story.append(Paragraph("<b>9.9 Administrator Dashboard:</b> Provides administrative oversight to verify farmer identity documents, inspect flagged listings, audit medical records, and review platform analytics.", style_body))

    user_matrix_data = [
        [Paragraph("Feature Area", style_th), Paragraph("Farmer Role", style_th), Paragraph("Buyer Role", style_th), Paragraph("Admin Role", style_th)],
        [Paragraph("Marketplace Listings", style_td_bold), Paragraph("Create, edit, mark sold", style_td), Paragraph("Search, filter, view", style_td), Paragraph("Moderate, edit, remove", style_td)],
        [Paragraph("Digital Passport", style_td_bold), Paragraph("Register animal, add logs", style_td), Paragraph("Inspect clinical history", style_td), Paragraph("Audit claims, flag anomalies", style_td)],
        [Paragraph("Trust Score", style_td_bold), Paragraph("View breakdown, improve", style_td), Paragraph("Inspect score & explanation", style_td), Paragraph("Configure scoring weights", style_td)],
        [Paragraph("Price Estimator", style_td_bold), Paragraph("Benchmark before posting", style_td), Paragraph("Verify fair market value", style_td), Paragraph("Monitor model metrics", style_td)],
        [Paragraph("Chat & WebRTC Voice", style_td_bold), Paragraph("Text chat & receive calls", style_td), Paragraph("Initiate chat & audio calls", style_td), Paragraph("Review flagged chats", style_td)]
    ]
    t_matrix = Table(user_matrix_data, colWidths=[1.8*inch, 1.8*inch, 1.8*inch, 1.8*inch])
    t_matrix.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(t_matrix)

    story.append(PageBreak())

    # ==========================================
    # PAGE 9: 10. AI AND ML PRICE ESTIMATION
    # ==========================================
    story.append(Paragraph("10. AI and Machine-Learning-Based Price Estimation", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("Livestock pricing in rural shandies is heavily non-linear. An animal's value increases with age up to maturity/peak lactation (3–5 years) and depreciates sharply thereafter. Linear models cannot capture this curve without manual polynomial expansion, while deep neural networks risk severe overfitting on small tabular datasets. Farm2Buyer employs a 200-tree <b>Random Forest Regressor</b> (RF-v1.0) because it handles non-linear trait interactions naturally, accommodates mixed continuous and categorical features, resists outlier distortion, and executes with sub-50ms inference latency.", style_body))

    ml_img = os.path.join(OUTPUT_DIR, "Farm2Buyer_ML_Workflow_Diagram.png")
    if os.path.exists(ml_img):
        story.append(RLImage(ml_img, width=7.2*inch, height=4.1*inch))
        story.append(Paragraph("Figure 2: Random Forest-Based Livestock Price Estimation Workflow", style_cap))
        story.append(Spacer(1, 4))

    story.append(Paragraph("10.1 Feature engineering and evaluation metrics", style_h2))
    metric_data = [
        [Paragraph("Evaluation Metric", style_th), Paragraph("Verified Value", style_th), Paragraph("Technical Interpretation", style_th)],
        [Paragraph("Dataset Size", style_td_bold), Paragraph("122 Records", style_td), Paragraph("97 training samples (80%), 25 testing samples (20%).", style_td)],
        [Paragraph("Mean Absolute Error (MAE)", style_td_bold), Paragraph("Rs. 7,852.35", style_td), Paragraph("Average absolute price deviation on test partition.", style_td)],
        [Paragraph("Root Mean Squared Error (RMSE)", style_td_bold), Paragraph("Rs. 13,090.09", style_td), Paragraph("Penalizes large errors across high-value livestock.", style_td)],
        [Paragraph("R² Score (Variance Explained)", style_td_bold), Paragraph("0.9090 (90.90%)", style_td), Paragraph("Goodness-of-fit measuring price variance explained.", style_td)]
    ]
    t_metric = Table(metric_data, colWidths=[2.2*inch, 1.8*inch, 3.2*inch])
    t_metric.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(t_metric)
    story.append(Spacer(1, 3))
    story.append(make_callout("Dataset Integrity Disclosure: The dataset is tagged with audit label SAMPLE/REFERENCE HISTORICAL DATA. It contains 122 calibrated benchmark records reflecting realistic Tamil Nadu shandy price spreads across Kangayam, Murrah, and native breeds. It serves as an engineering proof-of-concept and does not claim statutory market certification.", bold_prefix="Academic Transparency Notice: "))

    story.append(PageBreak())

    # ==========================================
    # PAGE 10: 11. KEY TECHNICAL WORKFLOW & 12. DB DESIGN DETAILS
    # ==========================================
    story.append(Paragraph("11. Key Technical Workflow: End-to-End Hybrid ML Price Estimation", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("<b>The Problem:</b> Invoking an external Python interpreter from an asynchronous Node.js Express server introduces availability risks. If Python 3 is missing, the .joblib artifact is unavailable, or execution exceeds memory thresholds, an unhandled exception would crash the request and degrade user experience.", style_body))
    story.append(Paragraph("<b>The Solution:</b> Farm2Buyer implements a resilient hybrid execution pattern in <code>backend/src/services/smartPrice.service.ts</code>:", style_body))

    wf_data = [
        [Paragraph("Execution Stage", style_th), Paragraph("Implementation and Safety Mechanisms", style_th)],
        [Paragraph("1. Input Normalization", style_td_bold), Paragraph("Normalizes user attributes (category, breed, age, weight, milk yield, district).", style_td)],
        [Paragraph("2. Path Resolution", style_td_bold), Paragraph("Checks multiple candidate file paths to locate ml/predict.py dynamically.", style_td)],
        [Paragraph("3. Subprocess Execution", style_td_bold), Paragraph("Spawns child_process.execFile('python', [path, json]) with a strict 10s timeout.", style_td)],
        [Paragraph("4. ML Pipeline Inference", style_td_bold), Paragraph("predict.py loads 200-tree joblib pipeline, computes point estimate and tree std_dev.", style_td)],
        [Paragraph("5. Resilient Fallback", style_td_bold), Paragraph("If Python fails or times out, runFallbackCalculation() provides a baseline estimate.", style_td)]
    ]
    t_wf = Table(wf_data, colWidths=[1.8*inch, 5.4*inch])
    t_wf.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2.5),
        ('TOPPADDING', (0, 0), (-1, -1), 2.5),
    ]))
    story.append(t_wf)
    story.append(Spacer(1, 4))

    story.append(Paragraph("12. Database Design Details", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("The relational schema is configured in <code>backend/prisma/schema.prisma</code> and realized in SQLite <code>dev.db</code>, containing 12 interconnected models.", style_body))
    story.append(Paragraph("Core entity relationships include User (1-to-1 with FarmerProfile, 1-to-N with Animal and Listing), Animal (1-to-N with HealthRecord and VaccinationRecord), Listing (1-to-N with BookingRequest, Wishlist, and Review), and PriceHistory (standalone audit table for ML model training). The full Entity-Relationship Diagram is detailed on the following page.", style_body))

    story.append(PageBreak())

    # ==========================================
    # PAGE 11: FIGURE 3: DATABASE ER DIAGRAM
    # ==========================================
    story.append(Paragraph("Database Entity-Relationship Architecture", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("The relational diagram below models all entities, primary/foreign keys, and cardinalities implemented in Prisma ORM for SQLite <code>dev.db</code>:", style_body))

    er_img = os.path.join(OUTPUT_DIR, "Farm2Buyer_Database_ER_Diagram.png")
    if os.path.exists(er_img):
        story.append(RLImage(er_img, width=7.2*inch, height=5.0*inch))
        story.append(Paragraph("Figure 3: Entity-Relationship Diagram of Farm2Buyer", style_cap))
        story.append(Spacer(1, 4))

    story.append(Paragraph("<b>Schema Constraints & Integrity:</b> All primary keys use RFC 4122 UUIDs. Foreign key relations enforce cascade deletion where appropriate (e.g. deleting an Animal cascades to its HealthRecord and VaccinationRecord entries). Wishlist enforces a composite unique constraint on <code>(userId, listingId)</code> to prevent duplicate saves.", style_body))

    story.append(PageBreak())

    # ==========================================
    # PAGE 12: 13. SECURITY, 14. CHALLENGES FACED
    # ==========================================
    story.append(Paragraph("13. Security and Reliability", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    sec_data = [
        [Paragraph("Security Mechanism", style_th), Paragraph("Purpose and Implementation in Farm2Buyer", style_th)],
        [Paragraph("Bcrypt Password Hashing", style_td_bold), Paragraph("Passwords salted and hashed with adaptive work factor; never stored in plaintext.", style_td)],
        [Paragraph("JWT Stateless Authentication", style_td_bold), Paragraph("Signed bearer tokens with expiration payloads verified on protected routes.", style_td)],
        [Paragraph("Role-Based Access Control", style_td_bold), Paragraph("Backend middleware enforces role permissions (FARMER, BUYER, ADMIN).", style_td)],
        [Paragraph("Multer File Validation", style_td_bold), Paragraph("Upload file sizes capped at 10 MB and restricted to verified image MIME types.", style_td)],
        [Paragraph("CORS and Sanitization", style_td_bold), Paragraph("Express CORS configuration restricts unauthorized cross-origin API calls.", style_td)],
        [Paragraph("Fault-Tolerant ML Fallback", style_td_bold), Paragraph("Automatic graceful degradation prevents DoS from subprocess exceptions.", style_td)]
    ]
    t_sec = Table(sec_data, colWidths=[2.2*inch, 5.0*inch])
    t_sec.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(t_sec)
    story.append(Spacer(1, 3))
    story.append(make_callout("All database paths, JWT secrets, and runtime environment credentials are maintained in .env files and are never committed to version control repositories.", bold_prefix="Secrets Handling Policy: "))
    story.append(Spacer(1, 4))

    story.append(Paragraph("14. Challenges Faced and How We Solved Them", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("<b>1. Node.js to Python ML Bridge Latency:</b> Spawning Python child processes risked thread starvation under rapid calls. <i>Fix:</i> Implemented asynchronous execFile execution with a 10s timeout and a fast in-memory fallback heuristic.", style_body))
    story.append(Paragraph("<b>2. Trait Disparities Across Species:</b> Cattle possess lactation yield traits whereas draft bulls and goats do not. <i>Fix:</i> Built a scikit-learn ColumnTransformer using SimpleImputer(strategy='median') and automated trait inferral.", style_body))
    story.append(Paragraph("<b>3. Real-Time WebRTC Audio over Restricted NAT:</b> Direct peer-to-peer audio connections failed across rural firewalls. <i>Fix:</i> Configured public Google STUN servers with Socket.io signaling to exchange SDP session offers and ICE candidates.", style_body))
    story.append(Paragraph("<b>4. Bilingual Database Synchronization:</b> Translating dynamic categories caused text mismatches. <i>Fix:</i> Structured database categories with dual-language fields (name and nameTa) bound to a reactive React LanguageContext.", style_body))
    story.append(Paragraph("<b>5. Double-Booking Race Conditions:</b> Multiple buyers could simultaneously request inspection of the same animal. <i>Fix:</i> Implemented an atomic finite-state machine (AVAILABLE -> BOOKING_REQUESTED -> RESERVED -> SOLD) enforced via Prisma.", style_body))
    story.append(Paragraph("<b>6. Zero-Dependency Portability for Academic Review:</b> Setting up client-server database daemons frequently fails on evaluation machines. <i>Fix:</i> Seeded an embedded 7.4 MB SQLite database (dev.db) enabling immediate out-of-the-box demonstration.", style_body))

    story.append(PageBreak())

    # ==========================================
    # PAGE 13: 15. TESTING, 16. SYSTEM REQUIREMENTS
    # ==========================================
    story.append(Paragraph("15. Testing and Quality Assurance", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    test_data = [
        [Paragraph("ID", style_th), Paragraph("Feature", style_th), Paragraph("Test Input / Action", style_th), Paragraph("Expected Result", style_th), Paragraph("Status", style_th)],
        [Paragraph("TC-01", style_td_bold), Paragraph("Registration", style_td), Paragraph("Register new user with valid phone and password.", style_td), Paragraph("User created, password hashed, JWT signed.", style_td), Paragraph("<font color='#16A34A'><b>PASSED</b></font>", style_td)],
        [Paragraph("TC-02", style_td_bold), Paragraph("Passport Gen", style_td), Paragraph("Add animal with medical checkup details.", style_td), Paragraph("Animal created with unique F2B-XXXXX ID.", style_td), Paragraph("<font color='#16A34A'><b>PASSED</b></font>", style_td)],
        [Paragraph("TC-03", style_td_bold), Paragraph("Trust Score", style_td), Paragraph("Compute score for verified farmer with vaccines.", style_td), Paragraph("Score calculated via 5-factor formula (92/100).", style_td), Paragraph("<font color='#16A34A'><b>PASSED</b></font>", style_td)],
        [Paragraph("TC-04", style_td_bold), Paragraph("ML Price Predict", style_td), Paragraph("POST livestock traits to /api/price-estimator/predict.", style_td), Paragraph("Returns estimated price Rs. 52,000, band, and badge.", style_td), Paragraph("<font color='#16A34A'><b>PASSED</b></font>", style_td)],
        [Paragraph("TC-05", style_td_bold), Paragraph("ML Fallback", style_td), Paragraph("Simulate offline Python script execution.", style_td), Paragraph("System catches error and returns fallback estimate.", style_td), Paragraph("<font color='#16A34A'><b>PASSED</b></font>", style_td)],
        [Paragraph("TC-06", style_td_bold), Paragraph("Booking Lifecycle", style_td), Paragraph("Buyer requests booking; farmer accepts.", style_td), Paragraph("Status transitions from AVAILABLE to RESERVED.", style_td), Paragraph("<font color='#16A34A'><b>PASSED</b></font>", style_td)]
    ]
    t_test = Table(test_data, colWidths=[0.6*inch, 1.4*inch, 2.3*inch, 2.1*inch, 0.8*inch])
    t_test.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(t_test)
    story.append(Spacer(1, 4))

    story.append(Paragraph("16. System Requirements, Setup and Deployment", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("<b>Hardware:</b> Intel Core i3 / AMD Ryzen 3+, 4 GB RAM (8 GB recommended), 500 MB free disk space. <b>Software:</b> Windows 10/11, macOS, or Linux; Node.js v20+ LTS; Python 3.10–3.14; npm v9+.", style_body))
    
    cmd_data = [
        [Paragraph("Command", style_th), Paragraph("Directory", style_th), Paragraph("Purpose", style_th)],
        [Paragraph("npm install", style_td_bold), Paragraph("Root / Backend / Frontend", style_td), Paragraph("Installs all Node.js and React dependencies.", style_td)],
        [Paragraph("pip install -r ml/requirements.txt", style_td_bold), Paragraph("ml/", style_td), Paragraph("Installs Scikit-learn, Pandas, NumPy, and Joblib.", style_td)],
        [Paragraph("npm run dev", style_td_bold), Paragraph("backend/", style_td), Paragraph("Starts Express REST API server on port 5000.", style_td)],
        [Paragraph("npm run dev", style_td_bold), Paragraph("frontend/", style_td), Paragraph("Starts Vite development server for React on port 5173.", style_td)],
        [Paragraph("python ml/train_model.py", style_td_bold), Paragraph("ml/", style_td), Paragraph("Trains 200-tree Random Forest and saves pipeline artifact.", style_td)]
    ]
    t_cmd = Table(cmd_data, colWidths=[2.2*inch, 1.6*inch, 3.4*inch])
    t_cmd.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(t_cmd)

    story.append(PageBreak())

    # ==========================================
    # PAGE 14: 17. REPO STRUCTURE, 18. RESULTS, 19. LIMITATIONS
    # ==========================================
    story.append(Paragraph("17. Repository Structure", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    repo_data = [
        [Paragraph("Path", style_th), Paragraph("Architectural Responsibility", style_th)],
        [Paragraph("frontend/src/pages, components, context", style_td_bold), Paragraph("React UI screens, state contexts, translations, API clients.", style_td)],
        [Paragraph("backend/src/controllers, routes, services", style_td_bold), Paragraph("Express endpoints, smartPrice.service.ts, trustScore.service.ts.", style_td)],
        [Paragraph("backend/prisma/schema.prisma, dev.db", style_td_bold), Paragraph("Prisma ORM schema definition and 7.4 MB seeded SQLite database.", style_td)],
        [Paragraph("ml/train_model.py, predict.py, models/", style_td_bold), Paragraph("Random Forest training, inference CLI, and serialized joblib pipeline.", style_td)],
        [Paragraph("docs/ and scripts/", style_td_bold), Paragraph("Architecture documentation, sanity check scripts, diagram generators.", style_td)]
    ]
    t_repo = Table(repo_data, colWidths=[2.5*inch, 4.7*inch])
    t_repo.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(t_repo)
    story.append(Spacer(1, 4))

    story.append(Paragraph("18. Results and Benefits", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("&bull; 0% commission direct trade preserves 100% of sales revenue within rural farm households.", style_bullet))
    story.append(Paragraph("&bull; Random Forest model provides transparent valuation benchmarks, preventing distress selling.", style_bullet))
    story.append(Paragraph("&bull; Animal Digital Passport and Trust Score eliminate information asymmetry and health fraud.", style_bullet))
    story.append(Paragraph("&bull; Tamil/English bilingual interface enables direct adoption by non-English literate farmers.", style_bullet))
    story.append(Spacer(1, 4))

    story.append(Paragraph("19. Limitations", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("&bull; ML model is trained on 122 calibrated benchmark records tagged SAMPLE/REFERENCE HISTORICAL DATA.", style_bullet))
    story.append(Paragraph("&bull; Medical logs are self-reported by farmers without automated state veterinary board API verification.", style_bullet))
    story.append(Paragraph("&bull; Platform does not incorporate physical biometric animal identification (RFID microchips).", style_bullet))

    story.append(PageBreak())

    # ==========================================
    # PAGE 15: 20. FUTURE ENHANCEMENTS, 21. GLOSSARY, 22. CONCLUSION
    # ==========================================
    story.append(Paragraph("20. Future Enhancements", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("&bull; Automated data ingestion from regional APMC cattle shandies for periodic model retraining.", style_bullet))
    story.append(Paragraph("&bull; Computer Vision CNN model to estimate animal body weight and verify breed from mobile photos.", style_bullet))
    story.append(Paragraph("&bull; Integration with state veterinary university (TANUVAS) databases for vaccination certification.", style_bullet))
    story.append(Paragraph("&bull; Implementation of a digital escrow payment system with livestock transit insurance.", style_bullet))
    story.append(Spacer(1, 4))

    story.append(Paragraph("21. Glossary of Key Terms", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    gloss_data = [
        [Paragraph("Term", style_th), Paragraph("Plain Language Academic Definition", style_th)],
        [Paragraph("Digital Marketplace", style_td_bold), Paragraph("Online platform facilitating direct commercial trade without physical middlemen.", style_td)],
        [Paragraph("Animal Digital Passport", style_td_bold), Paragraph("Standardized digital record (F2B-XXXXX) tracking health, vaccines, and traits.", style_td)],
        [Paragraph("Animal Trust Score", style_td_bold), Paragraph("Algorithmic score (0–100) quantifying livestock credibility based on verified data.", style_td)],
        [Paragraph("Random Forest Regressor", style_td_bold), Paragraph("Supervised ML algorithm averaging predictions across 200 independent decision trees.", style_td)],
        [Paragraph("One-Hot Encoding", style_td_bold), Paragraph("Transformation of categorical variables (breed, district) into binary indicator vectors.", style_td)],
        [Paragraph("R² Score", style_td_bold), Paragraph("Statistical coefficient of determination (0.9090) measuring explained price variance.", style_td)]
    ]
    t_gloss = Table(gloss_data, colWidths=[2.2*inch, 5.0*inch])
    t_gloss.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), C_FOREST),
        ('ROWBACKGROUNDS', (0, 1), (-1, -1), [colors.white, C_LIGHT_ROW]),
        ('GRID', (0, 0), (-1, -1), 0.5, C_BORDER),
        ('BOTTOMPADDING', (0, 0), (-1, -1), 2),
        ('TOPPADDING', (0, 0), (-1, -1), 2),
    ]))
    story.append(t_gloss)
    story.append(Spacer(1, 4))

    story.append(Paragraph("22. Conclusion", style_h1))
    story.append(HRFlowable(width="100%", thickness=1, color=C_LEAF, spaceBefore=1, spaceAfter=4))
    story.append(Paragraph("Farm2Buyer demonstrates how modern full-stack web engineering, algorithmic transparency, and supervised machine learning can coalesce to address deep-seated economic inequities in rural livestock commerce. By dismantling the exploitative commission broker structure through a 0% commission direct-to-farmer marketplace, introducing verifiable clinical accountability via the Animal Digital Passport, and demystifying livestock valuation through a 200-tree Random Forest Regressor (R² = 0.909), the platform establishes a credible, scalable blueprint for agricultural trade modernization.", style_body))
    story.append(Paragraph("Its robust technical design—featuring end-to-end TypeScript type safety, resilient ML child-process bridging with mathematical fallbacks, native Tamil/English bilingual accessibility, real-time WebRTC audio calling, and self-contained SQLite portability—balances software engineering rigor with real-world rural usability. Farm2Buyer stands as a fully operational, institutional-grade academic achievement aligned with the socio-economic needs of Tamil Nadu's farming community.", style_body))

    doc.build(story, canvasmaker=NumberedCanvas)
    print(f"Generated PDF Report: {pdf_path}")

if __name__ == "__main__":
    build_pdf_report()
