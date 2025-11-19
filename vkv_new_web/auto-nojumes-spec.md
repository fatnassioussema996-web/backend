# Project: Auto-nojumes (working title)  
Specification for AI / Dev Team

---

## 0. Overview

Website for a company that **designs, manufactures, and installs**:

- Aluminium **carports** (for cars, PV-ready, EV-ready)
- **Bin shelters** (metal structures for waste containers with cladding options)

Target regions:

- **Baltics:** Latvia, Lithuania, Estonia  
- **Nordics:** Sweden, Norway, Finland, Denmark  

The website is **lead generation only**, not an online shop:

- **No cart**, no online payments
- Users submit **inquiry forms**:
  - per specific model (Order)
  - general contact (Contact us)

Main UX/UI reference: **https://www.tesla.com/**  
We aim for similar qualities: **large clean modules, lots of white space, minimal copy, strong visuals.**

The project is built **mobile-first**:
- First design and implement for ~360–414px width
- Then progressively enhance for tablet and desktop

---

## 1. Tech Stack

### 1.1 Frontend

- **Framework:** Next.js 15 (App Router)
  - SSR / SSG / ISR for performance and SEO
  - Nested layouts for locales and page shells
- **Language:** TypeScript
- **UI:** React (latest stable)
- **Styling:** Tailwind CSS 4.x
  - Design tokens in `tailwind.config`
  - 8pt spacing system
  - Custom color palette (SolarTech / AeroLight theme)
- **Animations:** Framer Motion
  - Light fade/slide animations (120–220 ms)
  - Respect `prefers-reduced-motion`
- **Forms:**
  - React Hook Form (or similar) + validation
  - Phone field patterns for EU countries
- **Internationalization (i18n):**
  - `next-intl` or `next-i18next`
  - Namespaced translations, server-side
- **Icons:** Lucide / Heroicons (SVG)
- **Maps (optional):**
  - Leaflet or Mapbox for service area / contact section

### 1.2 Backend / Infra

- **Hosting:** Vercel (Next.js app)
- **API:**
  - Next.js API Routes for:
    - Order form submissions
    - Contact form submissions
  - Integrations: Email, Telegram, or CRM webhooks
  - reCAPTCHA / hCaptcha on forms to reduce spam
- **Files (PDF instructions, certificates, docs):**
  - Object storage (e.g. AWS S3 / Cloudflare R2 / Wasabi)
  - CDN in front of storage
  - Separate subdomain, e.g. `https://docs.auto-nojumes.lv/...`
  - Website stores only **links** to PDFs, not the files themselves
- **Analytics & Logging:**
  - Vercel Analytics / Google Analytics 4 / Plausible
  - Error tracking (optional): Sentry

> Note: Render.com is **not required** for this project.  
> Heavy PDFs are served from object storage + CDN, not via Next.js.

---

## 2. Business Logic, Currencies, Locales

### 2.1 Business Model

The company:

- Designs structures (engineering, static loads)
- Manufactures the aluminium constructions
- Installs them on customer sites

The website:

- Showcases **models** (carports and bin shelters)
- Shows **real projects** (case studies)
- Provides access to **PDF docs** (instructions, certificates)
- Collects **inquiries** (Order / Contact), no online checkout

### 2.2 Currencies

- **Primary UI currency:** EUR
  - All prices on the site are shown in **EUR only**
  - Always display label `VAT excl.` next to prices
- Other currencies (SEK, NOK, DKK, etc.) may be **mentioned in text** in the header as information only, but:
  - No currency switcher on MVP
  - No live conversion is required

### 2.3 Locales (Multilingual)

Target locales:

1. Latvian — `lv`  
2. Lithuanian — `lt`  
3. Estonian — `et`  
4. Swedish — `sv`  
5. Norwegian — `no`  
6. Finnish — `fi`  
7. Danish — `da`  
8. English — `en`  
9. Russian — `ru`  

Language switcher UX:

- Display codes like `LV · LT · ET · EN · RU · ...` in the header (no flags)
- Highlight active locale
- When switching locale, preserve **current route** if translation exists  
  (e.g. `/lv/carports` → `/en/carports`)

---

## 3. Key UX Flows and Metrics

### 3.1 Main Goal & KPIs

**Primary goal:**  
Lead generation for aluminium carports and bin shelters.

**Key actions:**

- **Order this model** → leads to order inquiry form
- **Contact us** → leads to general contact form

**KPIs:**

- CTR on **View details** buttons ≥ 10%
- CTR on **Order / Order this model** ≥ 5%
- Form completion rate (Order/Contact) ≥ 3–5% of unique visitors
- Scroll depth: ≥ 70% of users reach Contact/Order section
- Core Web Vitals:
  - LCP < 2.5s
  - CLS < 0.1
  - INP < 200ms

### 3.2 User Flows

1. **Model flow (primary):**  
   Home → Featured models → Carport Type page → `/order` (model order form)

2. **Project flow:**  
   Home → Recent projects → (Project detail or directly a model Type page) → `/order`

3. **Bin shelters flow:**  
   Home → Bin Shelters tile → list or Type page for bin shelters → `/order`

4. **General contact flow:**  
   Home → Contact us section or header link → `/contact` (general form)  
   OR smooth scroll to contact section on Home.

Constraints:

- **No cart**
- **No online payment**
- All *Order* CTAs lead to a **form page**, not a checkout.

---

## 4. Pages and Information Architecture (Mobile-first)

### Mobile-first Principle

- All layouts and components must be designed and implemented **mobile-first**:
  - Start with mobile width (~360–414 px)
  - Then scale up to tablet and desktop
- Examples:
  - Lists and grids:
    - Mobile: single column
    - Tablet: 2 columns
    - Desktop: 3–4 columns
  - Hover states and complex interactions:
    - Only enhance for pointer devices (desktop/tablet)
    - Must not be critical for mobile UX

---

### 4.1 Home

Home should feel like a **sequence of strong, Tesla-like modules**, each clearly focused on a single message.

#### 4.1.1 Tesla-style Hero (Main Module)

- Full-width section, height ≈ 80–100vh
- Large visual (photo/render) of a key carport model

**Mobile:**

- Hero image fills the top
- Headline and CTA below (stacked, clear and readable)

**Desktop:**

- Image and text can share the same plane (centered or slightly offset)
- Still minimal and balanced, lots of whitespace

**Content:**

- H1 example:
  - `Aluminium carports. Light, strong, PV-ready.`
- Subline:
  - Mention EV charging option, Nordic snow & wind loads, 10-year warranty
- CTAs (2 buttons):
  - Primary: **Order / Contact us**  
    (this can scroll to the order/contact section or link to `/order`)
  - Secondary: **View models**  
    (scroll to carport models section)

#### 4.1.2 DualTilesHero (2 Big Monolithic Tiles)

- Two big tiles: **Carports** and **Bin Shelters**

**Mobile:**

- Tiles stacked vertically
- Each tile height: ~60–80vh

**Desktop:**

- Tiles side by side in a 2-column layout
- Each tile fills its column; layout almost full viewport height

**Tile content:**

- Main label (e.g. `Carports`)
- Short subtitle (e.g. `PV-ready, EV-ready, Nordic loads`)
- Minimal CTA (e.g. `Explore →`)
- Text anchored bottom-left for both tiles

#### 4.1.3 Benefits (Cards)

- Four **card-style** benefits (not tiles):

  - `PV-ready structure`
  - `EV cable management`
  - `Nordic loads`
  - `10-year warranty`

**Layout:**

- Mobile: 4 cards in a vertical list
- Desktop: 2×2 grid

Each card:

- Image (4:3) at top
- Title
- Short descriptive text

#### 4.1.4 Featured Models (4 Small Tiles)

- Four **tile-style** model entries:

  - `Single-bay (1 car)`
  - `Double-bay (2 cars)`
  - `Twin-post premium`
  - `Bin Shelters`

**Layout:**

- Mobile: 1 tile per row
- Tablet: 2 tiles per row
- Desktop: 4 tiles per row

Each tile:

- Full-bleed background image
- Gradient overlay (bottom area) for text
- Title
- Price (if available):
  - `€1,000 / 2,000 / 3,000 — VAT excl.` (example values)
  - Or `Contact for price`
- Small meta line:
  - `Lead time 2–3 weeks · Install 1 day`
- Two CTAs:
  - **View details** → Carport Type page
  - **Order** → `/order?model=...` (model prefilled)

#### 4.1.5 Recent Projects (Cards)

- 3 project cards as proof / social proof

**Layout:**

- Mobile: vertical list
- Desktop: 3 cards in a row

Each card:

- Image (4:3)
- Project title
- Short caption including:
  - City & country
  - Model type or configuration
  - Installation time or key highlight

#### 4.1.6 Process (4 Small Tiles)

- Four steps:

  1. Consultation (remote or on-site)
  2. Measuring (on-site measurements)
  3. Production (aluminium + roof options)
  4. Installation (typically 1 day)

**Layout:**

- Mobile: 4 tiles stacked vertically
- Desktop: 4 tiles in a row

Each tile:

- Background image
- Badge `Step 1/2/3/4`
- Short title and subtitle

#### 4.1.7 Contact Us (CTA Band)

- Horizontal module with subtle gradient background (`white → light grey`)

Content:

- Title: `Contact us`
- Subline: `We’ll respond within one business day.`

Buttons (3):

- **Contact us** — scrolls to the contact/Order form or opens a modal
- **WhatsApp** — link to WA with company phone
- **Telegram** — link to official Telegram contact/bot

#### 4.1.8 Footer

- Logo
- Short company description
- Minimal navigation:
  - Products: Carports, Bin Shelters
  - Company: Projects, Contact
- Contact details:
  - Phone
  - Email
  - Address
- Mention service regions (Baltics + Nordics)

---

### 4.2 Carports Catalog

- Simplified header (logo, main nav, language selector)
- Page title: `Carports`
- Subtitle: `Select a model. Fixed price · VAT excl.`

Optional filters (as chips, not necessarily functional on MVP):

- `1 car`, `2 cars`, `Metal roof`, `Poly roof`, `PV`, `EV`, `RAL 7016` etc.

**Grid:**

- Mobile: 1 card per row
- Tablet: 2 cards
- Desktop: 3 cards

**Card layout:**

- Main image (3:2)
- Model title
- Price:
  - `€X,XXX — VAT excl.` if available
  - Or `Contact for price`
- Meta line:
  - `Lead time 2–3 weeks · Install 1 day`
- CTAs:
  - **View details** → Carport Type page
  - **Order** → `/order?model=...`

---

### 4.3 Carport Type (Model Detail)

- Used for specific models (e.g. Twin-post premium)

Sections:

1. **Gallery**
   - Mobile:
     - One main hero image (16:9), small thumbnails below
   - Desktop:
     - Main hero image (16:9) on the left
     - 2–3 smaller images on the right as thumbnails

2. **Price Card**
   - Large price:
     - `€X,XXX — VAT excl.`
   - Lead time and installation info
   - Bullet lists:
     - Includes (structure, roof, fixings, drawings, etc.)
     - Optional (PV kit, EV charger, RAL color)

3. **Key Specifications**
   - Grid of items:
     - Width range
     - Depth range
     - Snow load (kN/m²)
     - Wind load (m/s)
     - Roof types (Metal / Polycarbonate / PV)
     - Warranty (10 years)

4. **Options**
   - Small cards for:
     - PV panels (kWp, orientation)
     - EV charging (up to 22 kW)
     - Roof type
     - Colour (RAL)

5. **Bottom CTA**
   - Banner card with:
     - `Order this model`
     - Subline about confirmation and scheduling
   - Buttons:
     - **Order** → `/order?model=...`
     - **View documentation** → scroll to PDF section

6. **Documentation (later)**
   - List of PDF links (instructions, static calculations, certificates)
   - Files hosted on `docs.auto-nojumes.lv`

---

### 4.4 Order (Model Order Form Page)

This is a **contact form page dedicated to orders**, not a checkout.

Route: `/order`

Behaviour:

- If user comes from a model Type page:
  - Query param `model` is present
  - Form shows selected model (read-only field or highlighted label)

Required fields:

- Name
- Email
- Phone
- Country & city
- Model (prefilled or selectable)
- Message / additional details
- Checkbox for consent to Privacy Policy (GDPR)

After submission:

- Show a thank-you message:
  - `Thank you. We’ll contact you within one business day.`
- Send email / Telegram / CRM notification to the company

---

### 4.5 Contact (General Contact)

Route: `/contact` or section on Home (or both).

Form fields:

- Name
- Email
- Phone
- Topic / Type of request:
  - Carport
  - Bin shelters
  - Other
- Message
- GDPR consent checkbox

---

## 5. Design System (UI/UX)

### 5.1 Color Palette (SolarTech / AeroLight)

**Backgrounds:**

- Main background: `#FAFBFD`
- Light section backgrounds: `#F2F4F7`, `#F7F8FA`

**Text:**

- Primary text: `#1E2328`
- Secondary text: `#6A7280`
- Muted text (captions): `#9AA3AB`

**Borders / Metal:**

- Borders: `#E5E9EF`
- Light metallic accent: `#C7CCD1`

**Accents:**

- Primary CTA green: `#66C84E`
- Error: `#E5484D`
- Success: `#22C55E`

Rules:

- Avoid noisy, multi-color gradients
- Aim for “calm, premium, technical” look

### 5.2 Typography

Base font:

- **Inter** or **Manrope** (consistent across UI)

Sizes (desktop, approximate):

- H1: 48–64 px (mobile: 32–40 px)
- H2: 32–40 px
- H3: 24–28 px
- Body: 16 px (line-height ≈ 1.5)
- Caption: 12–13 px

Style:

- Sentence case titles (no ALL CAPS SCREAMING)
- Slightly tighter letter-spacing on large headings for premium feeling

### 5.3 Layout and Spacing

- 12-column grid, max-width ≈ 1320px
- Breakpoints:
  - Mobile: < 768 px
  - Tablet: 768–1024 px
  - Desktop: > 1024 px
- Vertical section padding: 56–80 px (depending on hierarchy)
- Spacing system:
  - Multiples of 4/8 (8pt system) for margins and paddings

### 5.4 Tiles vs Cards

**Tiles** (flat, minimal shadows):

- Used for “heroic” content:
  - DualTilesHero (2 big tiles)
  - Featured models (4 small tiles)
  - Process (4 small tiles)
- Background: full-bleed image
- Gradient overlay for readable text

**Cards** (border + soft shadow):

- Used for:
  - Benefits (4 cards)
  - Recent projects
  - Specs, options, CTAs
- Style:
  - Background: white
  - Border: `#E5E9EF`
  - Shadow: `0 10px 30px rgba(25, 35, 45, 0.06)`

---

## 6. States, Animations, Accessibility

### 6.1 Animations

- Duration: 120–220 ms
- Easing: `cubic-bezier(0.2, 0.8, 0.2, 1)`
- Stagger: 30–60 ms between elements in a section
- Framer Motion:
  - Use for fade/slide-in of sections and cards on scroll
- Respect `prefers-reduced-motion`:
  - If enabled, disable or simplify animations (no large motions)

### 6.2 Interaction States

- **Buttons:**
  - Hover: slight translateY (-1–2px), stronger shadow
  - Focus: visible and high-contrast outline (for keyboard users)
- **Tiles:**
  - Hover: small image zoom + subtle gradient adjustment
  - Clickable area should be entire tile
- **Links:**
  - Hover/focus states must be clear and accessible

### 6.3 Accessibility

- Contrast levels must meet **WCAG 2.2 AA**
- Focus styles:
  - Use `:focus-visible`
  - Do not remove outline without replacing it with a visible alternative
- All non-decorative images must have `alt` text (at least for hero and key product images)

---

## 7. SEO and Performance

### 7.1 URL Structure and Locales

- Localized paths:
  - `/{locale}/...`
  - Example:
    - `/lv/` (home for Latvian)
    - `/en/carports`, `/en/carports/twin-post`
- Decide whether default locale uses `/` or `/lv/` (config detail)
- Use `hreflang`:
  - Provide alternate links for all locales
  - Add `x-default` pointing to EN or main market language

### 7.2 Meta and Content

- Unique `<title>` and `<meta name="description">` per page and locale
- One `<h1>` per page
- Use `<h2>` for main sections: Features, Models, Projects, Process, Contact
- Avoid lorem ipsum — use real, concise, benefit-driven copy
- Mention regions explicitly:
  - e.g. “Baltics and Nordics”, “Latvia, Lithuania, Estonia, Sweden, Norway, Finland, Denmark”

### 7.3 Structured Data

- `Organization` or `LocalBusiness`:
  - Name
  - Registration data
  - Address
  - Contact info
- `Product`:
  - For each model (name, description, price in EUR, availability)
- `BreadcrumbList`:
  - For catalog and model pages

### 7.4 Technical SEO

- `sitemap.xml` including all locales
- `robots.txt`:
  - Allow main routes
  - Disallow system paths and draft routes
- `<link rel="canonical">` on all pages

### 7.5 Performance (Core Web Vitals)

- Images:
  - Use `next/image` with WebP/AVIF
  - Proper `sizes` and `srcset`
  - Only hero and above-the-fold images eagerly loaded
  - Everything else lazy-loaded
- Fonts:
  - Use `next/font`
  - Load only required weights
- JS:
  - Defer analytics and non-critical scripts
- CSS:
  - Tailwind tree-shaking (remove unused classes)

---

## 8. Policies and Legal Pages

Required legal pages:

1. **Privacy Policy**
   - GDPR compliance for Order/Contact forms
   - Controller details (company name, registration number, address, contact)
   - What data is collected, why, retention period, user rights

2. **Cookies Policy**
   - Cookies and similar technologies (localStorage, analytics, marketing pixels)
   - Categories: necessary, analytics, marketing
   - How users manage consent (via banner / preference center)

3. **Website Terms / Terms of Use**
   - Ownership of the website and content
   - Intellectual property
   - Limitation of liability
   - Applicable law and jurisdiction

4. **Imprint / Company Info**
   - Legal entity
   - Registration number
   - Address
   - Email and phone

**Not needed for MVP** (since there is no online payment or shipping from the site):

- Shipping Policy
- Payment Policy
- Refund / Return Policy  
- A standalone Warranty Policy (warranty details can be included in product sections and FAQ)

---

## 9. Acceptance Criteria

The implementation should be considered correct when all of the following hold:

1. **Currency & VAT:**
   - All prices on the site are shown in **EUR**
   - `VAT excl.` label is present wherever prices are displayed

2. **Home Page:**
   - Tesla-style Hero is implemented (large visual, minimal copy, 1–2 CTAs)
   - Second section is the **2-tile Hero** (Carports / Bin Shelters) with big monolithic tiles
   - Z/chess rhythm is visible across sections (alternating heavy visual modules and lighter card grids)

3. **Featured Models:**
   - 4 tiles on desktop, 1–2 tiles per row on mobile/tablet
   - Each tile has:
     - Model name
     - Price or “Contact for price”
     - Lead time & install info
     - 2 CTAs: **View details** and **Order**

4. **Order Flow:**
   - All **Order / Order this model** CTAs lead to `/order`
   - If user comes from a model page, the model is clearly indicated (prefilled or selected)

5. **Multilingual:**
   - At least 2–3 locales (e.g. LV / EN / RU) are fully implemented at first
   - Language switcher keeps the current route where translations exist

6. **Legal Pages:**
   - Privacy Policy, Cookies Policy, Terms of Use, and Imprint pages exist
   - They are accessible from the footer on all locales

7. **Performance & UX:**
   - Core Web Vitals (LCP, CLS, INP) are in the “good” range for mobile and desktop (Lighthouse / Web Vitals)
   - Mobile-first layout works correctly:
     - No horizontal scroll
     - Content readable and tappable on small screens

---

_End of spec_
