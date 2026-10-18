# AGENTS.md — Export Sports Supplier Website (Football + Badminton)

Read this file fully before writing any code. Also read `business-facts.md` and look in `/design/stitch/` before starting.

---

## 1. What you are building

A B2B website for a Pakistan-based sports supplier selling to international wholesale buyers: retailers, distributors, importers, clubs, academies, schools, and teamwear/sports brands.

Current categories: **Football** and **Badminton** only.

**The single goal:** a foreign buyer finds the site on Google (or via outreach link), understands the products, trusts the supplier, and submits a serious quote request.

This is NOT an online store. There is no cart, no checkout, no prices (unless the owner supplies them). The primary CTA is **Request a Quote**.

When choosing between a flashy feature and a clearer product/quote experience, choose clarity. When choosing between invented content and an honest placeholder, choose the placeholder.

---

## 2. Non-negotiable honesty rules

You must never invent business facts. This is the most important rule in this file.

Never write, generate, or imply any of the following unless it is in `business-facts.md` as confirmed:

- Years in business, founding date, company history
- Factory size, employee count, production capacity
- Export countries, customers, client names, partners
- Certifications, test standards, awards
- Reviews, testimonials, ratings, statistics ("500+ clients", "99% satisfaction")
- Prices, availability, MOQ, lead times, shipping terms
- Materials, weights, dimensions, specs of any product
- Claims like "manufacturer", "factory-direct", "ISO certified", "FIFA approved"

If a fact is unknown, use a visible placeholder in the UI during development and a TODO in code:

```
[CONFIRM MOQ]
{/* TODO: CONFIRM MOQ WITH OWNER */}
```

Placeholders in the rendered UI must be visually obvious (e.g. highlighted background) in dev/preview builds so they cannot be missed.

**Images:** use only the genuine photos in `/public/images/` (or wherever the owner places them). Never generate, fabricate, or source stock images of workers, factories, warehouses, customers, certificates, or inspection scenes. Captions and alt text must describe only what the photo actually shows. If a needed image doesn't exist, use a neutral labelled placeholder box, not a fake.

**Copy:** write plain, specific, buyer-oriented sentences. No "world-class", "cutting-edge", "innovative solutions", "empowering businesses", or repeated "premium". If a sentence makes no verifiable point, delete it.

---

## 3. Design source of truth

The visual design was created in Google Stitch. Exports are in `/design/stitch/` (screenshots and/or code).

How to use them:

1. **First task: extract a design system** from the Stitch output into `DESIGN.md` and design tokens (colors, type scale, fonts, spacing, radii, shadows, button styles, form styles, image aspect ratios, breakpoints). Show me this before building pages.
2. **Match the Stitch layouts** for homepage, category, product, custom orders, wholesale, about, and contact/quote pages.
3. **Do not copy Stitch HTML wholesale.** Rebuild as clean, semantic, reusable components. Stitch markup is usually div-heavy and not accessible or SEO-ready.
4. **Replace any invented content in the designs** (fake stats, testimonials, certifications, company claims, placeholder names) with honest placeholders.
5. If a Stitch design conflicts with these rules (accessibility, honesty, performance), follow these rules and tell me what you changed.

Design character: premium, industrial, sporting, trustworthy, restrained. Product photography is the visual identity.

Avoid: gradients, purple/blue "AI" palettes, glassmorphism, floating card clutter, heavy rounding, glow effects, decorative elements with no purpose, scroll-jacking, heavy animation. Motion must be subtle and functional, and respect `prefers-reduced-motion`.

---

## 4. Tech stack (default unless I say otherwise)

- **Framework:** Next.js (App Router) with TypeScript, server-rendered/statically generated pages for SEO
- **Styling:** Tailwind CSS driven by the design tokens from `DESIGN.md`
- **Content:** typed product data in `/content/products/*.json` (or `.ts`), validated with a schema (e.g. Zod). No product data hardcoded inside components.
- **Images:** `next/image`, AVIF/WebP, correct `sizes`, explicit dimensions, lazy loading below the fold, priority only for the hero
- **Forms:** Next.js route handler → email via Resend (or similar). Spam protection via Cloudflare Turnstile or hCaptcha plus a honeypot. Server-side validation and rate limiting.
- **Hosting target:** Vercel (keep it portable)
- **Analytics:** privacy-friendly (Plausible, Umami, or GA4 with consent). Track the events in section 12.

Keep it simple enough for one developer to maintain. No CMS, database, auth, or extra libraries unless clearly needed. Ask before adding a dependency that isn't obviously necessary.

---

## 5. Site map

```
/                          Homepage
/products                  All products
/football                  Football category
/football/[slug]           Football product
/badminton                 Badminton category
/badminton/[slug]          Badminton product
/custom-orders             Custom branding / private label
/wholesale                 Wholesale information
/quality                   Quality and product evidence
/about                     Company information
/contact                   Contact + quote form
/privacy                   Privacy policy
/terms                     Terms (basic)
/sitemap.xml, /robots.txt
```

No blog, no resources section, no country pages, no translated versions. English only for now.

Do not create pages for keywords alone. Every page must give a buyer real information.

---

## 6. Product data model

```ts
type Product = {
  id: string
  slug: string
  name: string
  category: 'football' | 'badminton'
  shortDescription: string
  description: string
  images: { src: string; alt: string; caption?: string }[]
  specifications: Record<string, string>   // only known values
  materials: string[]
  colors: string[]
  customizationOptions: string[]           // only confirmed options
  minimumOrderQuantity?: string
  packagingOptions: string[]
  availability?: string
  seoTitle: string
  seoDescription: string
  faq: { q: string; a: string }[]
}
```

Rules:

- Unknown fields are omitted or filled with a `[CONFIRM …]` placeholder, never guessed.
- The product page renders only the sections that have data. No empty headings.
- Structured data (JSON-LD `Product`) must contain **no** price, availability, rating, review, or brand unless confirmed.
- If the owner sells apparel (jerseys, teamwear), extend the model with sizes, fabric, and print/sublimation options. Do not add these until I confirm.

---

## 7. Page requirements

**Homepage** (follow the Stitch layout): hero with a real product photo, "Request a Quote" primary CTA and "View Products" secondary CTA, football/badminton category blocks, a small featured product grid linking to real product pages, custom orders section (confirmed options only), quality/evidence section using genuine photos, wholesale CTA, short about block, final quote CTA. It must answer within seconds: what you sell, who you are, who you sell to, whether you customise, whether you do wholesale, how to contact you.

**Category pages:** clean product grid, short factual intro, internal links to products and to Custom Orders / Wholesale.

**Product pages:** large real photos, name, concise summary, specification table, materials, colors, customization, MOQ, packaging, wholesale note, Request Quote CTA (pre-filling the product in the form), FAQ only if there is real content. No thin pages: if a product lacks enough data, show it with placeholders flagged rather than padding it with filler.

**Custom orders / Wholesale / Quality / About:** factual and short. Evidence over adjectives. About page uses only confirmed facts.

---

## 8. Quote form

The most important component on the site. A buyer should finish it in under a minute.

Required: Name, Company, Business email, Country, Product, Quantity.
Optional: WhatsApp/phone, customization needed, message, logo/design upload.

Requirements:

- Reachable from every page (header CTA, product pages, footer)
- Product pre-selected when coming from a product page (via query param)
- Inline validation, clear error messages, accessible labels, large mobile-friendly inputs
- Upload: restrict file types (PNG, JPG, PDF, SVG, AI as agreed) and size (e.g. 10 MB), validate server-side, never execute or publicly expose uploads
- Clear success state; the user must know the request went through
- Spam protection and rate limiting
- Collect only what is needed; link to the privacy policy near the submit button
- Also offer direct Email and WhatsApp links (from `business-facts.md`)
- No account creation, ever

---

## 9. SEO requirements

- Unique, descriptive `<title>` and meta description per page; no keyword stuffing, no ALL CAPS, no repeated brand names
- One `<h1>` per page; logical heading hierarchy
- Clean, descriptive URLs and canonical tags
- `sitemap.xml`, `robots.txt`
- JSON-LD: `Organization` (confirmed facts only), `WebSite`, `Product` (no fake offers/ratings), `BreadcrumbList`; `FAQPage` only where the FAQ is visible on the page
- Descriptive image filenames (`football-size-5-match-ball.jpg`, not `IMG_1837.jpg`) and honest alt text that describes the image, with no keyword stuffing
- Internal links between categories, products, custom orders, wholesale, and contact
- Open Graph / social preview images using real product photos

Target commercial long-tail intent (e.g. "custom football wholesale supplier", "badminton racket wholesale"), but do not create keyword-only pages.

---

## 10. Performance, accessibility, responsiveness

- Aim for good Core Web Vitals; minimal JavaScript; minimal third-party scripts; no layout shift (set image dimensions)
- Semantic HTML, keyboard navigation, visible focus states, sufficient contrast, labelled form fields, nothing important dependent on hover
- Mobile is first-class. Test at 320, 375, 390, 430, tablet, desktop, and large desktop. No horizontal overflow, clipped text, tiny tap targets, or broken navigation

---

## 11. Code quality

- TypeScript strict mode; ESLint and Prettier configured
- Small, reusable components; content separate from UI
- No dead code, no unused dependencies, no commented-out blocks
- Environment variables for secrets; never commit keys; provide `.env.example`
- Write a short `README.md`: how to run, how to add a product, how to add images, how to deploy

---

## 12. Analytics events

Track: product page views, quote form started, quote form submitted, WhatsApp click, email click, and traffic by country. Do not collect unnecessary personal data. Add a cookie/consent banner only if the chosen analytics requires it.

---

## 13. Build phases — STOP AFTER EACH PHASE

Work one phase at a time. At the end of each phase, summarise what you did, list open placeholders and questions, and **wait for my approval** before continuing.

1. **Design system:** extract tokens from `/design/stitch/` into `DESIGN.md`; propose the stack setup. No pages yet.
2. **Project shell:** scaffold, tokens, layout, header, footer, mobile navigation, typography, base components.
3. **Content layer:** product schema, sample data using placeholders, image handling.
4. **Product and category pages:** real data where available, placeholders elsewhere.
5. **Homepage and informational pages:** custom orders, wholesale, quality, about.
6. **Quote flow:** form, validation, email delivery, upload, spam protection, success state.
7. **SEO:** metadata, structured data, sitemap, robots, canonicals, OG images.
8. **Performance and accessibility pass.**
9. **Mobile/desktop QA** against the checklist below.
10. **Launch prep:** placeholder audit, env setup, deploy, Search Console steps.

---

## 14. Placeholder audit (required before launch)

Before launch, search the entire codebase and content for `TODO`, `[CONFIRM`, `PLACEHOLDER`, and `lorem`, and give me a complete list. The site must not be published while any remain on a public page.

---

## 15. Pre-launch checklist

**Business:** brand name, domain, business email, WhatsApp number, company description, specs, MOQ, customization options, and export/shipping claims all verified by the owner.
**Images:** all photos genuine; none AI-generated; compressed; meaningful filenames; accurate alt text and captions.
**SEO:** unique titles/descriptions, canonicals, sitemap, robots, structured data validated, internal links, Search Console ready.
**Conversion:** quote form works end to end, email delivery tested, WhatsApp link tested, mobile form tested, success state works, spam protection active.
**UX:** mobile and desktop tested, no horizontal overflow, nav and buttons work, images load, accessibility basics checked.
**Legal:** privacy policy and terms present and accurate.

---

## 16. Self-check before every response

1. Would a foreign buyer believe this is a real supplier?
2. Is every claim here confirmed in `business-facts.md`? If not, is it a placeholder?
3. Are the products the visual focus, not the UI decoration?
4. Can a buyer request a quote in under a minute?
5. Does it look templated or AI-generated? If so, simplify.
6. Does Google have everything it needs to understand this page?

The site should feel real because the business is real, not because the code made it look impressive.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
