# IMPLEMENTATION PLAN: International B2B Sports Equipment Supplier

**Project:** B2B Sports Supplier Website (Football & Badminton)  
**Governance:** `AGENTS.md`, `Plan.md`, Stitch Design System (`Kinetic Apex`), Taste Skill, AI-SEO Skill  
**Date:** October 2026  
**Status:** Phase 1 — Comprehensive Pre-Coding Audit & Architecture Plan

---

## 1. Current Project Structure & Inventory

### 1.1 Existing Files & Folders
```
SPORTS WEBSITE/
├── .agents/
│   └── skills/                   # Installed AI skills (ai-seo, design-taste, high-end-visual, etc.)
├── .git/                         # Git repository (remote: Mubashir-Nawaz/SPORTS-WEBSITE, private)
├── .gitignore                    # Standard Node.js / Next.js gitignore
├── AGENTS.md                     # Master B2B honesty, SEO, and workflow rules
├── Plan.md                       # Master implementation guide & taste governance
├── skills-lock.json              # Skill source verification locks
├── images/
│   ├── football/                 # 12 real photography files (WhatsApp Image 2026-10-17...)
│   └── Badminton/                # 25 real photography files (WhatsApp Image 2026-10-17...)
└── stitch_b2b_sports_equipment_design_system/
    ├── kinetic_apex/
    │   └── DESIGN.md             # Complete design token definitions (Kinetic Apex)
    ├── homepage_international_b2b_sports_equipment_supplier_refined/ (code.html, screen.png)
    ├── football_category_product_discovery_wholesale/ (code.html, screen.png)
    ├── football_equipment_manufacturing_wholesale_category/ (code.html, screen.png)
    ├── pro_match_thermal_football_product_detail_template/ (code.html, screen.png)
    └── request_a_commercial_quote_international_b2b_wholesale/ (code.html, screen.png)
```

### 1.2 Technology & Environment Audit
- **Node.js:** `v22.15.1` (installed & verified)
- **npm:** `10.9.2` (installed & verified)
- **FFmpeg:** Not installed in system PATH
- **Codebase State:** Fresh repository; no `package.json` or source framework initialized yet.
- **Proposed Architecture:** Next.js (App Router) + TypeScript + Tailwind CSS (driven by `DESIGN.md` tokens), server-rendered for international SEO performance.

---

## 2. Discovered Design System: "Kinetic Apex"

The visual reference from Stitch (`stitch_b2b_sports_equipment_design_system/kinetic_apex/DESIGN.md`) specifies an **Industrial Modernism** aesthetic suitable for international sports manufacturing.

### 2.1 Color Palette
- **Primary (`#111827` / `#000000` — Deep Precision Charcoal):** Structural headers, primary action buttons, dark industrial contrast.
- **Secondary (`#0D7A5F` / `#006C53` — Pitch Athletic Emerald):** Verified specifications, quality compliance markers, active quote triggers.
- **Tertiary (`#E25822` — Industrial Kinetic Amber):** Lead-time alerts, sample dispatch badges, urgent notes.
- **Neutral Canvas (`#FFFFFF` Chalk White & `#F8FAFC` / `#EFF4FF` Technical Slate):** High-density tabular layout backgrounds, hairline border grids (`#E2E8F0` / `#CBD5E1`).
- **Forbidden:** AI-style purple/blue gradients, pastel candy colors, ambient color washes.

### 2.2 Typography Hierarchy
- **Display & Section Titles:** `Space Grotesk` (Bold/Semi-bold, architectural stance, geometric cuts).
- **Body & Editorial Copy:** `Inter` (Neutral, high-contrast, effortless readability).
- **Technical Specs, SKUs, Port Metrics:** `JetBrains Mono` (Monospaced tabular data, MOQ, carton dimensions).

### 2.3 Shapes, Borders & Elevation
- **Border Radii:** Disciplined 4px (`rounded`) for buttons and form fields; 8px (`rounded-lg`) max for product cards and containers. No rounded pills or bubble geometries.
- **Elevation:** Tonal layering and 1px crisp mechanical borders (`border border-slate-200`). Zero fuzzy drop shadows or floating card clutter.

### 2.4 Taste & Simplicity Governance (The Anti-AI-Slop Filter)
- In accordance with `Plan.md` and `design-taste-frontend`:
  - **Remove redundancy:** Eliminate decorative cards, bloated corporate buzzwords (e.g. "International Procurement Architecture"), and filler statistics ("500+ clients").
  - **Product-first:** Real product photography is the visual centerpiece, not icons or abstract vector shapes.
  - **Tightened rhythm:** Eliminate arbitrary 150px vertical whitespace gaps; use purposeful 32px–64px rhythmic spacing.

---

## 3. Discovered Pages & Screen References

1. **Homepage** (`homepage_international_b2b_sports_equipment_supplier_refined/`):
   - Hero with product visuals, clear B2B value proposition, category portals, featured wholesale products, OEM workflow, quality evidence, and quote CTA.
2. **Category Pages** (`football_category_product_discovery_wholesale/` & `football_equipment_manufacturing_wholesale_category/`):
   - High-density visual product grid, quick subcategory filters (Match, Training, Futsal), MOQ tags, fast "Request Quote" buttons.
3. **Product Detail Page** (`pro_match_thermal_football_product_detail_template/`):
   - Multi-angle gallery, verified specs matrix, packaging/carton metrics, sample request trigger, inline quote inquiry docket.
4. **Commercial Quote Form** (`request_a_commercial_quote_international_b2b_wholesale/`):
   - Fast 2-column B2B procurement docket: equipment category, volume tier, destination port, Incoterm (FOB/CIF/DDP), company info, and optional tech-pack attachment.

---

## 4. Product Asset Inventory & Identification

Real photos inspected from `images/`:

### 4.1 Football Assets (`images/football/` — 12 photos)
- **Observed Styles:**
  - UCL Star-Panel Thermal-Bonded Match Footballs (white/red, white/green, white/gold/black colorways).
  - 14-Panel Thermal-Bonded Match Football (Teamgeist design variant).
  - Multi-Panel Aerodynamic Training & Match Footballs (Al Rihla panel configuration).
  - Wholesale warehouse staging (polybag packaging, bulk woven shipping sacks with Sialkot origin markings).
- **Identification & Naming Policy (Plan.md strict compliance):**
  - **Status:** Generic / Manufacturing Variant (`Likely` / `Generic`).
  - **Public Names:** Generic B2B trade names (e.g., *Pro Match Thermal-Bonded Football*, *Star-Panel Competition Football*, *Elite Training Hybrid Football*).
  - **Brand Caution:** No trademark claims (e.g. do NOT claim official FIFA, UEFA, or Adidas partnership unless confirmed by the owner).

### 4.2 Badminton Assets (`images/Badminton/` — 25 photos)
- **Observed Styles:**
  - High-Modulus Carbon Graphite Rackets (isometric head frames, slim shaft, strung and unstrung variants).
  - Models visible in photos: Nanoflare-style, Voltric Z-Force style, Astrox style, and VSE branded models.
  - Packaging: Padded full-length zippered racket covers, nylon shuttlecock trade boxes.
- **Identification & Naming Policy:**
  - **Status:** Generic / OEM Specification.
  - **Public Names:** *High-Modulus Carbon Badminton Racket*, *Isometric Tournament Badminton Racket*, *Balanced Club Training Racket*.

---

## 5. Proposed Information Architecture & Routes

```
/                          Homepage (Value prop, categories, featured SKUs, OEM & Quality)
/products                  Full Catalog Overview
/football                  Football Category (Match, Training, Futsal)
/football/[slug]           Football Product Detail Pages
/badminton                 Badminton Category (Rackets, Shuttlecocks, Accessories)
/badminton/[slug]          Badminton Product Detail Pages
/custom-orders             Custom OEM & Private Label Production (Branding, Tooling, Packaging)
/wholesale                 Wholesale & Export Logistics (Incoterms, MOQs, Container Loading)
/quality                   Quality Control, Testing & Material Integrity
/about                     Verified Company Profile & Manufacturing Origin
/contact                   Commercial RFQ & Quote Request Form
/privacy                   Privacy Policy (B2B Data Handling)
/terms                     Wholesale & Quotation Terms
/sitemap.xml               Dynamic XML Sitemap
/robots.txt                Standard Robots Policy
```

---

## 6. Product Data Model & Validation

Products will be stored in typed JSON/TS files (`src/data/products.ts`) validated with Zod:

```typescript
export interface Product {
  id: string;
  slug: string;
  name: string;
  category: 'football' | 'badminton';
  subcategory: string;
  shortDescription: string;
  description: string;
  images: {
    src: string;
    alt: string;
    caption?: string;
    isPrimary?: boolean;
  }[];
  specifications: Record<string, string>; // Only verified values; otherwise omitted or [CONFIRM]
  materials: string[];
  colors: string[];
  customizationOptions: string[];
  minimumOrderQuantity: string;           // e.g. "[CONFIRM MOQ]"
  packagingOptions: string[];
  leadTime?: string;
  confidence: 'verified' | 'likely' | 'generic';
  seoTitle: string;
  seoDescription: string;
  faq?: { q: string; a: string }[];
}
```

---

## 7. SEO & AI Search Optimization Plan (AI-SEO Skill)

Following `.agents/skills/ai-seo/SKILL.md`:
1. **Search Visibility:** Optimize for international B2B buyer intent ("custom football manufacturer Sialkot", "badminton racket wholesale supplier", "thermal bonded football OEM").
2. **Technical SEO:**
   - Single semantic `<h1>` per page.
   - Distinct, informative `<title>` and `<meta name="description">` (no keyword stuffing).
   - Canonical links on all pages.
   - Clean, lightweight HTML hierarchy easily parseable by AI answer engines (Perplexity, ChatGPT, Google AI Overviews).
3. **Structured Data (JSON-LD):**
   - `Organization`: Confirmed business details, location, B2B contact points.
   - `Product`: Validated SKU details (no fake reviews, ratings, or fictitious pricing).
   - `BreadcrumbList`: Complete hierarchical breadcrumbs.
4. **Agent Readiness:** Clean semantic structure, no script-rendered blocking barriers.

---

## 8. Image Optimization Plan

1. **Asset Migration:** Copy genuine photos from `images/` into `public/images/products/football/` and `public/images/products/badminton/`.
2. **SEO-Friendly Filenames:** Rename files from WhatsApp timestamps to descriptive filenames:
   - `pro-match-thermal-football-white-red-01.jpg`
   - `star-panel-match-football-green-02.jpg`
   - `teamgeist-style-thermal-ball-03.jpg`
   - `carbon-badminton-racket-nanoflare-style-01.jpg`
   - `tournament-badminton-racket-voltric-style-02.jpg`
3. **Optimization:** Modern formats (WebP/AVIF), explicit aspect ratios to eliminate layout shift (CLS), descriptive human-written alt text.

---

## 9. Hero Experience Plan

1. **Requirement in Plan.md:** Dynamic, cinematic hero highlighting real products without fake athletes or AI-generated stock footage.
2. **Implementation Strategy:**
   - Because system FFmpeg is not present, create a hardware-accelerated, high-performance CSS/Ken Burns cinematic product montage showcasing close-ups of the real thermal seams, carbon weave, and star panels.
   - Fast loading, zero layout shift, muted, smooth 60fps transitions.
   - Supports video file replacement if a real factory/match clip is provided later.
   - Fully respects `prefers-reduced-motion`.

---

## 10. Phased Implementation Roadmap

In accordance with Section 13 of `AGENTS.md` and Phase 15 of `Plan.md`:

| Phase | Milestone | Deliverables |
|---|---|---|
| **Phase 1** | **Audit & Planning** *(Current)* | Complete inspection, `IMPLEMENTATION_PLAN.md` (Wait for approval). |
| **Phase 2** | **Project Shell & Design System** | Scaffold Next.js + Tailwind with `Kinetic Apex` tokens, header, footer, typography, mobile drawer. |
| **Phase 3** | **Product Data & Image Pipeline** | Asset renaming, Zod schema, catalog data with honest placeholders. |
| **Phase 4** | **Product & Category Pages** | `/football`, `/badminton`, `/football/[slug]`, `/badminton/[slug]`. |
| **Phase 5** | **Homepage & Informational Pages** | Homepage montage hero, `/custom-orders`, `/wholesale`, `/quality`, `/about`. |
| **Phase 6** | **Commercial RFQ Flow** | Accessible quote form, product pre-fill, validation, spam honeypot, success state. |
| **Phase 7** | **SEO & Structured Data** | Metadata, JSON-LD schemas, sitemap, robots.txt, Open Graph images. |
| **Phase 8** | **Taste QA, Accessibility & Mobile** | Taste audit (remove unnecessary UI), responsive testing (320px–1440px), contrast check. |
| **Phase 9** | **Placeholder Audit & Launch Prep** | Audit all `[CONFIRM]` tags, env configuration, deployment readiness. |

---

## 11. Open Questions & Items Requiring Confirmation from Owner

To maintain strict compliance with our **Non-Negotiable Honesty Rules**:

1. **Company Name & Brand Identity:** Confirm the official business name (Stitch used `KINETIX MFG` as a template placeholder).
2. **Factory Location:** Confirm city and facility location (e.g. Sialkot, Pakistan).
3. **Official Contact Channels:** Confirm business email, WhatsApp number, and export desk phone.
4. **MOQs & Lead Times:** Confirm minimum order quantities per product line and average batch lead times.
5. **Certifications & Testing:** Confirm whether any specific third-party test reports (e.g., SGS, ISO, laboratory test sheets) are currently held.
6. **Incoterms & Shipping Ports:** Confirm standard dispatch ports (e.g., Karachi / Sialkot Dry Port) and supported Incoterms (FOB, CIF, etc.).

*(All unconfirmed items will continue to use visible `[CONFIRM ...]` placeholders in the UI and `TODO: CONFIRM` in code until verified.)*
