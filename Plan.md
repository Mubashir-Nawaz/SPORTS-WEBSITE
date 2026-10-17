# MASTER IMPLEMENTATION INSTRUCTION

You are now working on an international B2B sports equipment website.

The project already contains:

1. `AGENTS.md`
2. Stitch-generated website designs exported into the project
3. Real product photography folders
4. UX/design skill instructions
5. AI-SEO skill instructions
6. Other project files/configuration already present

DO NOT immediately start rewriting or generating the entire application.

Your first job is to understand the project, inspect the existing files, inspect the Stitch designs, inspect all provided product images, and understand the existing technology stack.

The final website must feel like a REAL international sports equipment supplier/manufacturer.

It must NOT look AI-generated.

---

# PHASE 1 — AUDIT BEFORE CODING

Before making significant code changes, inspect:

- `AGENTS.md`
- Stitch exported designs
- current source code
- package.json / dependencies
- existing routing
- existing components
- styling system
- public/assets folders
- all provided product image folders
- available fonts
- existing configuration
- SEO-related configuration
- UX/design skill instructions
- AI-SEO skill instructions

Understand what already exists before replacing anything.

Do not unnecessarily introduce a new framework, UI library, architecture or dependency if the current project already supports the requirement.

Do not delete existing work unless it is clearly obsolete or conflicts with the approved design.

After the audit, create a short implementation plan in:

`IMPLEMENTATION_PLAN.md`

The plan should contain:

- current project structure
- discovered design system
- discovered pages/screens
- product asset inventory
- proposed routes
- product data structure
- SEO implementation plan
- image optimization plan
- hero/video plan
- implementation phases
- anything that requires confirmation from the business owner

Do not begin large-scale implementation until this audit is complete.

---

# PHASE 2 — STITCH DESIGN IS THE VISUAL SOURCE OF TRUTH

The Stitch designs are the primary visual reference.

Reproduce the approved design faithfully.

Do not redesign the website into your own interpretation.

Pay close attention to:

- typography
- spacing
- section hierarchy
- navigation
- button styles
- colors
- image ratios
- product cards
- grids
- responsive behavior
- visual rhythm

However, use good UX judgment when implementing responsive layouts.

The final implementation should feel like the Stitch design, not like a generic Tailwind/template website.

---

# IMPORTANT DESIGN PRINCIPLE

The website should be SIMPLE.

It is a B2B sports equipment website, not a technical documentation portal.

Prioritize:

PRODUCTS
→ TRUST
→ CUSTOMIZATION
→ WHOLESALE
→ REQUEST A QUOTE

Do not overload pages with information.

The category pages should be highly visual.

The individual product pages can contain detailed specifications.

Do not put every specification, table and explanation on the homepage/category pages.

---

# PHASE 3 — PRODUCT IMAGE ANALYSIS

The provided product folders contain real product photography.

Use these images as the primary visual assets.

Inspect the images and organize them logically.

Create a structured product catalog rather than hardcoding product information directly into UI components.

For example:

`src/data/products/`

or the equivalent structure appropriate for the existing project.

Each product should have a structure similar to:

```text
id
slug
name
category
shortDescription
description
images
specifications
materials
colors
customization
moq
packaging
seoTitle
seoDescription
faq
```

Adapt this structure to the existing architecture if one already exists.

---

# PRODUCT NAMING RULES

You may analyze the provided images to determine:

- product category
- product type
- likely model/style
- visible characteristics
- useful visual descriptions

However:

DO NOT invent product specifications.

DO NOT invent:
- materials
- dimensions
- weight
- certifications
- performance ratings
- MOQ
- packaging details
- manufacturing claims
- model numbers
- country of origin
- official brand affiliation

If something cannot be confidently determined from the available assets or confirmed business information, use:

`TODO: CONFIRM`

or omit it.

If an image appears to show a recognizable/famous branded product, DO NOT automatically claim that the company manufactures or supplies the official branded product.

Do not misrepresent trademarks or brand relationships.

Use a generic product name unless the exact commercial name is confirmed.

For example:

GOOD:
`Professional Match Football`

Potentially unsafe/unverified:
`Official FIFA [specific model]`

unless the business owner has confirmed the claim.

The goal is accurate product presentation, not guessing.

---

# PHASE 4 — PRODUCT IMAGE ORGANIZATION

Rename/product-map images intelligently.

Do not use filenames such as:

`IMG_1234.jpg`
`DSC_8912.jpg`

Use descriptive filenames where appropriate.

Examples:

`match-football-size-5.jpg`
`training-football-black-white.jpg`
`badminton-racket-carbon-frame.jpg`

However, preserve the original files if renaming could break existing references.

If necessary, create a product asset mapping instead.

Generate useful:

- alt text
- image titles where appropriate
- captions only where useful

Alt text must describe the actual image.

Do NOT keyword-stuff alt text.

---

# PHASE 5 — HOMEPAGE

Implement the homepage according to the approved Stitch design.

The homepage should quickly communicate:

1. What the company sells
2. Who it serves
3. Football + badminton categories
4. Featured products
5. OEM/custom options
6. Real production/product evidence
7. Wholesale capability
8. Request a Quote

The homepage must remain visually clean.

Do not add unnecessary sections simply because SEO exists.

---

# HERO VIDEO

Create a visually strong hero experience using the REAL product assets provided.

The goal is to make the hero feel dynamic and premium.

If actual sports-action video footage is available, it may be used.

If actual video footage is NOT available, do NOT generate fake athletes or fake sports footage.

Instead, create a lightweight cinematic product montage using the real product images.

The montage can use:

- subtle zoom
- horizontal/vertical movement
- crossfades
- controlled transitions
- product closeups
- football imagery
- badminton/racket imagery

It should feel like a premium sports brand introduction.

Prefer generating a real optimized video asset using an appropriate local tool such as FFmpeg if available.

Do NOT create a huge video file.

Create:

- desktop video
- mobile-friendly fallback/poster image
- compressed web format where practical
- appropriate loading behavior

The video must:

- autoplay
- muted
- loop
- play smoothly
- have no distracting controls
- not block the page from loading
- have a poster/fallback image
- respect reduced-motion preferences where appropriate

The hero must still look good if the video does not load.

IMPORTANT:

Do not create fake people.

Do not create fake factory scenes.

Do not create fake customers.

Do not create fake sports events.

Use only genuine assets supplied by the business or properly licensed assets.

---

# PHASE 6 — CATEGORY PAGES

Create simple visual category pages:

`/football`

`/badminton`

The category page should primarily be:

CATEGORY INTRO
→ PRODUCT GRID
→ SMALL CUSTOMIZATION SECTION
→ SMALL TRUST/QUALITY SECTION
→ REQUEST QUOTE

Do NOT turn the category page into a specification document.

Product cards should contain:

- image
- name
- short description
- 2–3 useful attributes maximum
- View Product

Detailed specifications belong on product pages.

---

# PHASE 7 — PRODUCT DETAIL PAGES

Create reusable product detail templates.

Example:

`/football/[slug]`

`/badminton/[slug]`

Product pages should contain:

- product gallery
- product name
- concise summary
- key specifications
- materials when confirmed
- available colors when confirmed
- customization options when confirmed
- MOQ when confirmed
- packaging information when confirmed
- request quote CTA
- related products
- FAQ when useful

Do not duplicate huge amounts of content.

Every product page should be useful independently.

---

# PHASE 8 — REQUEST A QUOTE

The main conversion action is:

`REQUEST A QUOTE`

The quote experience should be simple.

Suggested fields:

- Name
- Company
- Business Email
- Country
- WhatsApp / Phone
- Product
- Quantity
- Customization
- Message

Optional:

- Logo/design upload
- Destination country
- Packaging requirements
- Delivery timeline

Do not force account creation just to submit an inquiry.

Make the form easy to complete.

---

# PHASE 9 — SEO

Use the installed AI-SEO skill.

Do not perform keyword stuffing.

SEO must support useful content rather than dominate the design.

Implement:

- unique page titles
- useful meta descriptions
- canonical URLs
- semantic headings
- descriptive URLs
- XML sitemap
- robots.txt
- Open Graph metadata
- appropriate structured data
- breadcrumb structured data where appropriate
- Organization structured data where appropriate
- Product structured data where the page genuinely represents a product
- proper image alt text
- internal linking
- indexable product/category pages

Do not create fake SEO content.

Do not create hundreds of low-quality pages just to target keywords.

Do not put keyword lists into visible pages.

Do not generate repetitive AI articles solely for search rankings.

---

# PHASE 10 — INTERNATIONAL B2B POSITIONING

The website is intended for international buyers.

Potential audiences include:

- wholesalers
- distributors
- sports retailers
- football clubs
- badminton clubs
- academies
- schools
- universities
- sports brands
- importers
- online sports sellers

The website should communicate:

- wholesale availability
- customization where actually available
- product quality
- professional communication
- international inquiry handling

Do not claim:

- countries served
- export volume
- years in business
- production capacity
- certifications
- customer count
- famous customers

unless those facts are provided and verified.

Use `TODO: CONFIRM` where required.

---

# PHASE 11 — REALITY / TRUST RULES

This is extremely important.

The website must NEVER fabricate credibility.

Never create fake:

- testimonials
- customer logos
- certifications
- factory statistics
- employee photos
- warehouse photos
- awards
- partnerships
- export numbers
- years of experience
- production capacity
- reviews
- inspection results

Real evidence is better than impressive-looking fake information.

Use the real product photos and real factory/product-environment photos provided.

---

# PHASE 12 — RESPONSIVE DESIGN

The Stitch design is not desktop-only.

Implement and test:

- desktop
- tablet
- mobile

On mobile:

- navigation must remain usable
- hero must remain strong
- product images must remain prominent
- cards must not become tiny
- quote CTA must remain obvious
- video must not destroy performance
- text must remain readable
- horizontal overflow must not occur

---

# PHASE 13 — PERFORMANCE

Prioritize performance.

Optimize:

- product images
- hero assets
- video
- fonts
- JavaScript
- CSS
- lazy loading
- responsive image sizes

Do not load enormous original images when a smaller version is sufficient.

Do not autoplay a massive uncompressed video.

Use appropriate image formats and responsive sizing.

The website should remain fast on average mobile connections.

---

# PHASE 14 — ACCESSIBILITY

Implement:

- semantic HTML
- keyboard navigation
- visible focus states
- meaningful alt text
- proper form labels
- accessible buttons
- sufficient contrast
- reduced-motion support

Do not sacrifice accessibility for visual effects.

---

# PHASE 15 — DEVELOPMENT APPROACH

Do NOT build everything blindly in one pass.

Work in phases.

Recommended order:

PHASE A
Audit + implementation plan

PHASE B
Design system + global layout

PHASE C
Homepage

PHASE D
Football category

PHASE E
Badminton category

PHASE F
Reusable product detail page

PHASE G
Product data + image mapping

PHASE H
Request Quote flow

PHASE I
Remaining pages

PHASE J
SEO

PHASE K
Performance optimization

PHASE L
Responsive testing

PHASE M
Final QA

After each major phase:

- run the application
- check for errors
- check the visual result
- check responsive behavior
- fix problems before continuing

Do not accumulate dozens of untested changes.

---

# PHASE 16 — CODE QUALITY

Keep the architecture maintainable.

Avoid:

- giant components
- duplicated product markup
- duplicated page structures
- hardcoded product data everywhere
- unnecessary dependencies
- magic numbers where reusable constants/configuration make sense
- SEO metadata copied manually across every page

Create reusable components where appropriate.

But do NOT over-engineer a simple website.

The implementation should be simple enough for another developer to understand.

---

# PHASE 17 — FINAL QUALITY STANDARD

Before considering the implementation complete, verify:

DESIGN
- Does it actually resemble the Stitch design?
- Is the spacing consistent?
- Is the website visually simple?
- Is it free from AI-slop aesthetics?

CONTENT
- Are all claims truthful?
- Are product names accurate?
- Are specifications confirmed?
- Are there any invented facts?

PRODUCTS
- Are real product images being used?
- Are product pages easy to browse?
- Are product cards visually strong?

CONVERSION
- Is Request a Quote obvious?
- Can a buyer understand what to do next?
- Is the quote form simple?

SEO
- Are important pages indexable?
- Are titles/descriptions unique?
- Is structured data accurate?
- Is the sitemap generated?
- Are canonical URLs correct?

PERFORMANCE
- Is the hero video optimized?
- Are images optimized?
- Does mobile load quickly?
- Is there unnecessary JavaScript?

MOBILE
- Does the website work properly on mobile?
- Is there horizontal overflow?
- Are buttons usable?
- Are product images large enough?

---

# MOST IMPORTANT RULE

Do not optimize this website for "looking impressive."

Optimize it for:

REAL PRODUCTS
+
REAL EVIDENCE
+
CLEAR INFORMATION
+
INTERNATIONAL BUYER TRUST
+
FAST PRODUCT DISCOVERY
+
REQUESTING A QUOTE

The final website should look like a company that actually manufactures/supplies sports equipment — not like an AI-generated website pretending to be one.

Start by auditing the project and assets.

Do NOT begin by rewriting the entire application.

# PRODUCT IDENTIFICATION AND BRAND VERIFICATION

The provided product images may contain visible brand logos, model names, markings, packaging or other identifying details.

The AI must inspect these details before creating product names.

## IDENTIFICATION WORKFLOW

For every product image:

1. Inspect the image carefully.
2. Identify any visible:
   - brand logo
   - brand name
   - model name
   - model number
   - product markings
   - packaging information
   - distinctive design/features
3. If web/browser/search access is available, search Google/the web to verify the identification.
4. Compare the visible product characteristics against reliable search results.
5. Only use a specific brand/model name when there is strong evidence that the image matches that product.

Do NOT identify a product solely because it looks similar to a famous product.

## VERIFICATION STANDARD

For a specific product identification, try to confirm multiple signals:

- logo/brand matches
- model name/number matches
- visual appearance matches
- product shape/design matches
- colors/details match
- official manufacturer/product pages or reliable retailer/catalog sources support the identification

If the evidence is weak or conflicting:

DO NOT GUESS.

Use a generic product name instead.

## IF PRODUCT IS CONFIRMED

Use a useful, natural product name.

Examples:

"Yonex Astrox Badminton Racket"

"Adidas Match Football"

"Professional Carbon Badminton Racket"

Only use the exact brand/model when it has been reasonably verified.

Do not invent model numbers or product variants.

## IF PRODUCT CANNOT BE IDENTIFIED

Use a descriptive generic name based only on what can actually be observed.

Examples:

"High-Quality Badminton Racket"

"Carbon Badminton Racket"

"Professional Football"

"Training Football"

"Match-Style Football"

"Badminton Racket"

The generic name should describe the actual product without making unsupported performance claims.

Avoid exaggerated names such as:

"World's Best Badminton Racket"

"Professional Tournament Grade"

"Premium FIFA Match Ball"

unless those claims are actually confirmed.

## IMPORTANT — BRAND REPRESENTATION

Identifying a brand/model does NOT automatically mean that we are an authorized seller, manufacturer, distributor or partner of that brand.

Never write claims such as:

"Official distributor"

"Authorized dealer"

"Official manufacturer"

"Partner of [brand]"

unless the business owner has explicitly confirmed this.

Do not invent relationships with brands.

If the product is visibly branded, the brand/model can be referenced for accurate product identification where appropriate, but do not imply an official relationship.

## PRODUCT DATA CONFIDENCE

Every product should internally have an identification status such as:

- `verified`
- `likely`
- `generic`

Only `verified` products should receive highly specific brand/model naming.

If the result is `likely` but not sufficiently confirmed, prefer the generic product name for the public website.

## NEVER FABRICATE SPECIFICATIONS

Even if the product is successfully identified online, do not copy specifications blindly.

Verify that the exact model matches.

Do not assume that a specification belongs to the photographed variant.

Only publish specifications that can be reasonably verified.

Unknown information should remain:

`TODO: CONFIRM`

or be omitted.

## SEO

Use the verified product name for SEO only when the product identification is reliable.

Do not create SEO pages targeting a brand/model simply because a logo vaguely resembles it.

For unidentified products, use relevant generic commercial terms such as:

"badminton racket supplier"

"badminton racket wholesale"

"football supplier"

"custom football wholesale"

where genuinely relevant.

Do not keyword-stuff product names.

## FINAL RULE

ACCURACY > SPECIFICITY.

A correct generic name is always better than an incorrect famous brand/model name.
# DESIGN GOVERNANCE — STITCH + TASTE

The project contains Stitch-generated designs and the Taste design/UX skill.

These must be used together, but they have different responsibilities.

## STITCH = VISUAL REFERENCE

The Stitch exports are the starting visual reference for:

- overall layout
- page structure
- typography direction
- color palette
- spacing direction
- navigation
- product presentation
- section ordering
- visual hierarchy

Do NOT blindly reproduce every element from Stitch.

Stitch is a design reference, NOT an instruction to preserve every piece of content.

---

# TASTE = UX AND DESIGN QUALITY FILTER

You MUST actively use the installed Taste skill when implementing and reviewing the UI.

Before implementing each major page:

1. Study the Stitch design.
2. Apply the Taste skill's principles.
3. Identify unnecessary UI.
4. Identify excessive text.
5. Identify redundant sections.
6. Identify excessive cards.
7. Identify excessive spacing.
8. Identify weak visual hierarchy.
9. Identify elements that do not help the buyer.
10. Simplify the design where appropriate.

The final implementation should be BETTER than a literal Stitch reproduction.

---

# IMPORTANT: REMOVE, DON'T JUST REPLICATE

The Stitch designs may contain too much information.

Do NOT assume that every section, card, label, table or paragraph shown in Stitch must appear in the final website.

If something is:

- redundant
- overly verbose
- visually noisy
- repeated
- unnecessary for the user's goal
- too technical for the current page
- better suited to a product detail page
- hurting scanability
- creating excessive vertical length

REMOVE IT or simplify it.

Do not preserve unnecessary content merely because it exists in the Stitch design.

---

# PAGE-SPECIFIC SIMPLICITY

Different pages have different jobs.

## HOMEPAGE

Its job is to:

- establish trust
- explain what we sell
- show the two main categories
- highlight selected products
- communicate customization/wholesale
- get the visitor to request a quote

Do NOT turn the homepage into a product catalog or company report.

---

## CATEGORY PAGE

Its job is:

PRODUCT DISCOVERY.

Prioritize:

- category introduction
- product photography
- product grid
- short product descriptions
- simple filtering/navigation if genuinely useful
- small customization section
- simple trust section
- Request Quote CTA

Do NOT put detailed specifications, large tables or long explanations here.

---

## PRODUCT PAGE

Its job is:

HELP THE BUYER DECIDE.

Detailed information can appear here:

- specifications
- materials
- sizes
- customization
- MOQ
- packaging
- related products
- FAQs

Only show information that is actually known/verified.

---

## QUOTE PAGE

Its job is:

GET THE INQUIRY.

Keep it extremely simple.

Do not turn the quote form into a long questionnaire.

---

# VISUAL SIMPLICITY RULE

When choosing between:

A) more information

and

B) clearer communication

choose B.

When choosing between:

A) another card

and

B) more visual breathing room

choose B.

When choosing between:

A) a paragraph

and

B) a concise statement

choose B.

When choosing between:

A) showing every specification immediately

and

B) showing the important information with details available on the product page

choose B.

---

# PRODUCT-FIRST DESIGN

This is a sports equipment website.

Real product photography should be one of the strongest visual elements.

Do not let:

- text
- tables
- badges
- metadata
- decorative cards
- technical terminology

compete with the products.

The visitor should see the products first.

---

# ANTI-AI-SLOP REVIEW

Use Taste to actively prevent the website from becoming a generic AI-generated website.

Reject or simplify:

- excessive rounded cards
- excessive glassmorphism
- unnecessary gradients
- floating cards everywhere
- decorative UI with no purpose
- giant text blocks
- excessive badges
- meaningless statistics
- fake testimonials
- repetitive sections
- excessive animation
- excessive shadows
- excessive borders
- over-designed dashboards
- generic startup layouts
- unnecessary icons
- huge empty gaps
- excessive micro-labels

The site should feel:

REAL
CONFIDENT
SPORTS-FOCUSED
COMMERCIAL
PREMIUM
HUMAN

not:

AI-GENERATED
TEMPLATE-LIKE
OVER-DESIGNED
CORPORATE-BUZZWORD-HEAVY

---

# CONTENT SIMPLIFICATION

If Stitch contains content such as:

"International Procurement Architecture"

do not automatically preserve it.

Ask:

"Does an international buyer actually need this?"

If not, replace it with something clearer such as:

"Wholesale & Export"

Similarly:

"Physical Quality Control & Testing Rigor"

can become:

"Quality Control"

The copy should communicate the benefit immediately.

---

# SPACING RULE

Do not reproduce excessive vertical spacing from the Stitch export.

Use the Taste skill to establish a tighter, intentional rhythm.

Sections should feel connected.

Avoid:

SECTION
[huge empty space]
SECTION
[huge empty space]
SECTION

Instead use:

SECTION
↓
reasonable spacing
↓
SECTION
↓
reasonable spacing
↓
SECTION

The website should feel premium because of hierarchy, typography and photography — NOT because of enormous empty gaps.

---

# FINAL DESIGN REVIEW

After implementing each major page, perform a Taste-based review before moving on.

Ask:

1. What can be removed?
2. What can be shortened?
3. What is repeated?
4. What is visually competing with the product?
5. What doesn't help the buyer?
6. Is the CTA obvious?
7. Can the page be understood quickly?
8. Does the page look like a real business?
9. Does anything feel AI-generated?
10. Is there unnecessary whitespace?
11. Are there too many cards?
12. Is there too much text?
13. Is the mobile version still simple?

Make improvements based on these answers.

DO NOT add complexity just to make the page appear more complete.

The goal is not to reproduce the maximum amount of Stitch content.

The goal is to produce the BEST usable version of the Stitch design.
