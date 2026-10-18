# Elvantis Global — B2B Sports Supplier Website

Official B2B website for **Elvantis Global** (`elvantis.company`), supplier and manufacturer of premium match footballs and high-modulus carbon badminton equipment based in Sialkot, Pakistan.

## Tech Stack
- **Framework:** Next.js (App Router) with TypeScript & React
- **Styling:** Tailwind CSS with design tokens
- **Email Delivery:** Nodemailer via Gmail SMTP (`/api/quote`)
- **Validation:** Zod schemas
- **SEO & Structured Data:** JSON-LD (`Organization`, `WebSite`, `Product`, `BreadcrumbList`), dynamic `sitemap.xml`, `robots.txt`, `llms.txt`

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Fill in your SMTP credentials for the quote form:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=maratabnawaz1486@gmail.com
SMTP_PASS=your-16-char-gmail-app-password
SMTP_FROM=maratabnawaz1486@gmail.com
SMTP_TO=maratabnawaz1486@gmail.com
NEXT_PUBLIC_BASE_URL=https://elvantis.company
```

> **Note on Gmail App Password:**
> 1. Go to your Google Account > Security > 2-Step Verification.
> 2. Scroll to **App passwords**.
> 3. Create an app password named "Website Quote Form" and paste the 16-character code into `SMTP_PASS`.

### 3. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for Production
```bash
npm run build
npm run start
```

## Adding Products & Images

### How to Add a New Product
1. Open `src/data/products.ts`.
2. Add a new product object following the `Product` schema in `src/data/schema.ts`.
3. Provide specifications, materials, colors, customization options, and FAQs.
4. Set `confidence: 'verified'` only if specifications are confirmed with the owner.

### How to Add Product Images
1. Save high-resolution product photography to `public/images/products/football/` or `public/images/products/badminton/`.
2. Use descriptive hyphenated filenames (e.g. `tournament-carbon-racket-black.jpg`).
3. Reference the path in `src/data/products.ts` under the product's `images` array with descriptive `alt` text.

## Deployment (Vercel)
1. Push code to your GitHub repository.
2. Import repository in [Vercel](https://vercel.com).
3. Set the Environment Variables (`SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `SMTP_FROM`, `SMTP_TO`, `NEXT_PUBLIC_BASE_URL`).
4. Deploy.

## Business Facts & Honesty
All company statements and product claims must align with `business-facts.md` per `AGENTS.md`. Never invent certifications, client lists, or unconfirmed statistics.
