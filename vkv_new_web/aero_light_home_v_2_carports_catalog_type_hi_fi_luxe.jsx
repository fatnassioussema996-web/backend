import React, { useState, useEffect } from "react";
import { motion, useReducedMotion } from "framer-motion";

// AeroLight — Hi‑Fi v2 (Luxe)
// Light, airy, premium. Chess/Z rhythm + tiled composition and soft "assembly" on scroll.
// Pages included for preview: Home v2, Carports Catalog, Carport Type.
// Tailwind is available. All imagery uses external placeholders; replace with real assets in handoff.

export default function AeroLightSuite() {
  const [page, setPage] = useState("home");
  const [grid, setGrid] = useState(false);
  const [testLog, setTestLog] = useState<string[]>([]);

  useEffect(() => {
    // ✅ Smoke tests (non-blocking) — do not change existing tests; add new ones below
    const logs: string[] = [];
    try {
      // existing tests (keep):
      const footers = document.querySelectorAll("footer").length;
      logs.push(`footer count: ${footers}`);
      if (footers > 1) logs.push("[WARN] More than one footer detected on page.");

      if (page === "home") {
        const tiles = Array.from(document.querySelectorAll('[aria-label$="tile"]'));
        logs.push(`home tiles: ${tiles.length}`);
        if (tiles.length < 2) logs.push("[WARN] Expected 2 tiles on Home.");
      }

      // additional tests
      if (page === "home") {
        logs.push(`benefit cards: ${document.querySelectorAll('.benefit-card').length}`);
        logs.push(`project cards: ${document.querySelectorAll('.project-card').length}`);
        logs.push(`process steps: ${document.querySelectorAll('.process-step').length}`);
        logs.push(`featured model tiles: ${document.querySelectorAll('.model-card').length}`);
      }
      if (page === "carports") {
        logs.push(`carport cards: ${document.querySelectorAll('.carport-card').length}`);
      }
      if (page === "type") {
        logs.push(`type thumbs: ${document.querySelectorAll('.type-thumb').length}`);
        logs.push(`type options: ${document.querySelectorAll('.type-option').length}`);
      }
    } catch (e) {
      logs.push(`[ERROR] Smoke tests failed to run: ${String(e)}`);
    }
    setTestLog(logs);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page]);

  return (
    <div className="min-h-screen w-full bg-[#FAFBFD] text-[#1E2328]">
      <TopBar page={page} setPage={setPage} grid={grid} setGrid={setGrid} />

      {/* Dev smoke test output (visually hidden; check DOM/console) */}
      <div className="sr-only" aria-hidden>
        {testLog.map((l, i) => (
          <div key={i}>{l}</div>
        ))}
      </div>

      {page === "home" && <HomeV2 />}
      {page === "carports" && <CarportsCatalog />}
      {page === "type" && <CarportType />}

      {grid && (
        <div className="pointer-events-none fixed inset-0 z-[100] grid grid-cols-12 gap-4 px-8 opacity-25">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className="bg-[#1FB6FF]/20"></div>
          ))}
        </div>
      )}
    </div>
  );
}

function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-[1320px] px-5 ${className}`}>{children}</div>
  );
}

function TopBar({ page, setPage, grid, setGrid }) {
  const tabs = [
    { id: "home", label: "Home v2" },
    { id: "carports", label: "Carports (catalog)" },
    { id: "type", label: "Carport Type (detail)" },
  ];
  return (
    <div className="sticky top-0 z-50 border-b border-[#E5E9EF] bg-white/80 backdrop-blur">
      <Container className="flex items-center justify-between py-3 text-sm">
        <div className="flex items-center gap-2">
          <div className="h-6 w-20 rounded bg-[#C7CCD1]" aria-label="Logo" />
          <div className="ml-2 hidden items-center gap-1 rounded-full border border-[#E5E9EF] bg-white p-1 md:flex">
            {tabs.map((t) => (
              <button
                key={t.id}
                onClick={() => setPage(t.id)}
                className={`rounded-full px-3 py-1.5 ${page === t.id ? "bg-[#F0F3F7] text-[#1E2328]" : "text-[#6A7280] hover:text-[#1E2328]"}`}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setGrid((s) => !s)}
            className="rounded-md border border-[#E5E9EF] bg-white px-3 py-1.5 text-[#6A7280] hover:shadow-sm"
            aria-pressed={grid}
          >
            {grid ? "Hide grid" : "Show grid"}
          </button>
        </div>
      </Container>
    </div>
  );
}

/* ------------------------------ Shared primitives ------------------------------ */
function Section({ children, className = "", bg = "bg-white", id }) {
  return (
    <section id={id} className={`${bg} border-b border-[#E5E9EF] ${className}`}>{children}</section>
  );
}

function FadeUp({ children, delay = 0, asDiv = false, className = "" }) {
  const prefersReduced = useReducedMotion();
  const variants = prefersReduced
    ? { hidden: { opacity: 0 }, show: { opacity: 1, transition: { duration: 0.2, delay } } }
    : { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.18, delay, ease: [0.2, 0.8, 0.2, 1] } } };
  const Comp = asDiv ? motion.div : motion.article;
  return (
    <Comp className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={variants}>
      {children}
    </Comp>
  );
}

function Stagger({ children, baseDelay = 0.02 }) {
  const kids = React.Children.toArray(children);
  return (
    <>
      {kids.map((c, i) => {
        const cls = React.isValidElement(c) && c.props && c.props.className ? c.props.className : "";
        return (
          <FadeUp key={i} delay={i * baseDelay} className={cls}>
            {c}
          </FadeUp>
        );
      })}
    </>
  );
}

function Chip({ children }) {
  return (
    <span className="inline-flex items-center rounded-full border border-[#E5E9EF] bg-white/80 px-2.5 py-1 text-xs text-[#6A7280] shadow-sm backdrop-blur">
      {children}
    </span>
  );
}

function Card({ className = "", children }) {
  return (
    <div className={`rounded-2xl border border-[#E5E9EF] bg-white shadow-[0_10px_30px_rgba(25,35,45,0.06)] ${className}`}>{children}</div>
  );
}

/* ------------------------------------- Home v2 ------------------------------------- */
function HomeV2() {
  return (
    <main>
      <HeroWhite />
      <DualTilesHero />
      <BenefitsZ />
      <FeaturedModels />
      <ProjectsZ />
      <ProcessZ />
      <CTABand />
      <Footer />
    </main>
  );
}

function HeaderLite() {
  return (
    <div className="border-b border-[#E5E9EF] bg-white">
      <Container className="flex h-16 items-center justify-between">
        <div className="flex items-center gap-8">
          <div className="h-8 w-28 rounded-md bg-[#C7CCD1]" aria-label="Logo" />
          <nav className="hidden items-center gap-6 md:flex" aria-label="Primary">
            {["Carports", "Bin Shelters", "Projects", "Contact"].map((t) => (
              <a key={t} href="#" className="text-sm text-[#6A7280] hover:text-[#1E2328]">{t}</a>
            ))}
          </nav>
        </div>
        <a href="#contact" className="hidden rounded-lg bg-[#66C84E] px-4 py-2 text-sm font-semibold text-white shadow-sm hover:shadow md:inline-block">Get a quote</a>
      </Container>
    </div>
  );
}

function HeroWhite() {
  return (
    <Section className="bg-white">
      <Container className="grid grid-cols-12 items-center gap-8 py-16 md:py-24 hero-white">
        <FadeUp className="col-span-12 md:col-span-5">
          <div>
            <h1 className="mb-4 text-4xl font-semibold leading-tight tracking-[0.005em] md:text-6xl">
              Aluminium carports.
              <br className="hidden md:block" /> Light, strong, PV‑ready.
            </h1>
            <p className="mb-8 max-w-prose text-lg text-[#6A7280]">
              Optional <span className="font-medium text-[#1E2328]">EV charging</span>. Engineered for Nordic snow & wind. 10‑year warranty.
            </p>
            <div className="flex flex-wrap gap-3">
              <a href="#contact" className="rounded-xl bg-[#66C84E] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:shadow">Contact us</a>
              <a href="#carports" className="rounded-xl border border-[#E5E9EF] bg-white px-5 py-3 text-sm font-semibold text-[#1E2328] hover:shadow-sm">View carports</a>
            </div>
          </div>
        </FadeUp>
        <FadeUp delay={0.06} className="col-span-12 md:col-span-7">
          <div className="relative w-full overflow-hidden rounded-2xl border border-[#E5E9EF] shadow-[0_10px_30px_rgba(25,35,45,0.06)]">
            <img
              src="https://images.unsplash.com/photo-1563720223278-0bd6aef2c3b9?auto=format&fit=crop&w=2000&q=80"
              alt="Premium aluminium carport"
              className="h-full w-full object-cover"
            />
          </div>
        </FadeUp>
      </Container>
    </Section>
  );
}

function DualTilesHero() {
  // Full-bleed dual tiles occupying (almost) full viewport
  return (
    <section className="relative border-b border-[#E5E9EF]">
      <div className="grid min-h-screen grid-cols-1 gap-px bg-[#E5E9EF] md:grid-cols-2">
        <TileFull
          href="#carports"
          title="Carports"
          subtitle="PV‑ready, EV‑ready, Nordic loads"
          img="https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=2000&q=80"
        />
        <TileFull
          href="#bins"
          title="Bin Shelters"
          subtitle="Cladding options, security & ventilation"
          img="https://images.unsplash.com/photo-1524169358666-79f22534bc6e?auto=format&fit=crop&w=2000&q=80"
        />
      </div>
    </section>
  );
}

function TileFull({ href, title, subtitle, img }) {
  return (
    <a href={href} aria-label={`${title} tile`} className="relative block bg-white">
      <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover" />
      {/* Flat/monolithic look: no heavy shadows; thin separators via parent gap-px */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
      <div className="absolute bottom-10 left-10 right-10">
        <h2 className="text-4xl font-semibold text-white md:text-5xl">{title}</h2>
        {subtitle && <p className="mt-2 max-w-xl text-white/85">{subtitle}</p>}
        <span className="mt-4 inline-flex items-center rounded-full bg-white/90 px-4 py-2 text-sm font-semibold text-[#1E2328] backdrop-blur">Explore →</span>
      </div>
    </a>
  );
}

// Legacy placeholders kept for compatibility
function HeroV2() { return null; }
function TilesZ() { return null; }

function BenefitsZ() {
  const items = [
    ["PV‑ready structure", "Ready for solar panels", "https://images.unsplash.com/photo-1541976076758-347942db1972?auto=format&fit=crop&w=1200&q=80"],
    ["EV cable management", "Hidden routes for chargers", "https://images.unsplash.com/photo-1622025437955-1dbf5b74940f?auto=format&fit=crop&w=1200&q=80"],
    ["Nordic loads", "Snow & wind engineered", "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1200&q=80"],
    ["10‑year warranty", "Service & support", "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80"],
  ];
  return (
    <Section>
      <Container className="py-14 md:py-16">
        <div className="grid grid-cols-12 gap-6">
          <Stagger baseDelay={0.04}>
            {items.map(([t, s, img]) => (
              <div key={t} className="benefit-card col-span-12 sm:col-span-6 lg:col-span-3">
                <Card>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <img src={img} alt="" className="h-full w-full object-cover" />
                  </div>
                  <div className="p-5">
                    <div className="text-base font-semibold">{t}</div>
                    <div className="text-sm text-[#6A7280]">{s}</div>
                  </div>
                </Card>
              </div>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}

function FeaturedModels() {
  const cards = [
    { t: "Single‑bay (1 car)", price: 1000, slug: "single-bay", img: "https://images.unsplash.com/photo-1487956382158-bb926046304a?auto=format&fit=crop&w=1600&q=80" },
    { t: "Double‑bay (2 cars)", price: 2000, slug: "double-bay", img: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80" },
    { t: "Twin‑post premium", price: 3000, slug: "twin-post", img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80" },
    { t: "Bin Shelters", price: null, slug: "bin-shelters", img: "https://images.unsplash.com/photo-1524169358666-79f22534bc6e?auto=format&fit=crop&w=1600&q=80" },
  ];
  return (
    <Section id="featured">
      <Container className="py-14 md:py-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl font-semibold tracking-[0.01em]">Featured models</h2>
          <a href="#" className="text-sm text-[#6A7280] hover:text-[#1E2328]">View all →</a>
        </div>
        <div className="grid grid-cols-12 gap-6">
          {cards.map((c) => (
            <div key={c.t} className="model-card col-span-12 sm:col-span-6 lg:col-span-3">
              <div className="group relative block overflow-hidden rounded-2xl bg-white">
                <img src={c.img} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 md:p-5">
                  <div className="text-base font-semibold text-white">{c.t}</div>
                  <div className="text-sm text-white/85">{typeof c.price === 'number' ? `€${c.price.toLocaleString('en-US')} — VAT excl.` : 'Contact for price'}</div>
                  <div className="mt-3 flex gap-2">
                    <a href={`/type/${c.slug}`} className="rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-xs font-semibold text-[#1E2328] backdrop-blur transition hover:bg-white">View details</a>
                    <a href="/order" className="rounded-full bg-[#66C84E] px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-95">Order</a>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function ProjectsZ() {
  const projects = [
    { img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80", title: "Twin‑post carport", meta: "Riga, LV — installed in 1 day" },
    { img: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80", title: "PV carport 6 kWp", meta: "Vilnius, LT — PV 6 kWp" },
    { img: "https://images.unsplash.com/photo-1612103265535-030fa3dadd9c?auto=format&fit=crop&w=1600&q=80", title: "EV‑ready canopy", meta: "Tallinn, EE — EV ready" },
  ];
  return (
    <Section bg="bg-[#FAFBFD]" id="projects">
      <Container className="py-16 md:py-20">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl font-semibold tracking-[0.01em]">Recent projects</h2>
          <a href="#" className="text-sm text-[#6A7280] hover:text-[#1E2328]">View all →</a>
        </div>
        <div className="grid grid-cols-12 gap-6">
          <Stagger baseDelay={0.04}>
            {projects.map((p, i) => (
              <a key={i} href="#" className="project-card col-span-12 md:col-span-4">
                <Card>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                    <img src={p.img} alt="" className="h-full w-full object-cover" />
                    <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-3 py-1 text-xs text-[#6A7280] backdrop-blur">{p.meta}</div>
                  </div>
                  <div className="p-4">
                    <div className="text-sm font-medium">{p.title}</div>
                    <div className="text-sm text-[#6A7280]">{p.meta}</div>
                  </div>
                </Card>
              </a>
            ))}
          </Stagger>
        </div>
      </Container>
    </Section>
  );
}

function ProcessZ() {
  const steps = [
    ["Consultation", "Remote or on‑site", "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80"],
    ["Measuring", "Accurate on‑site sizing", "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?auto=format&fit=crop&w=1200&q=80"],
    ["Production", "Aluminium / roof options", "https://images.unsplash.com/photo-1487956382158-bb926046304a?auto=format&fit=crop&w=1200&q=80"],
    ["Installation", "Typically 1 day", "https://images.unsplash.com/photo-1591453089816-0fbb971b66f6?auto=format&fit=crop&w=1200&q=80"],
  ];
  return (
    <Section>
      <Container className="py-14 md:py-16">
        <div className="mb-6 flex items-end justify-between">
          <h2 className="text-3xl font-semibold tracking-[0.01em]">Process</h2>
        </div>
        <div className="grid grid-cols-12 gap-6">
          {steps.map(([t, s, img], idx) => (
            <div key={t} className="process-step col-span-12 sm:col-span-6 lg:col-span-3">
              <a href="#" className="group relative block overflow-hidden rounded-2xl bg-white">
                <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/10 to-transparent" />
                <div className="absolute left-4 top-4 rounded bg-white/85 px-2 py-1 text-[11px] text-[#1E2328] backdrop-blur">Step {idx + 1}</div>
                <div className="absolute bottom-4 left-4 right-4">
                  <div className="text-base font-semibold text-white">{t}</div>
                  <div className="text-sm text-white/85">{s}</div>
                </div>
              </a>
            </div>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function CTABand() {
  return (
    <Section id="contact">
      <Container className="py-12">
        <div className="flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#E5E9EF] bg-gradient-to-br from-white to-[#F2F4F7] px-6 py-8 text-center shadow-sm md:flex-row md:text-left">
          <div>
            <div className="text-xl font-semibold">Contact us</div>
            <div className="text-sm text-[#6A7280]">We’ll respond within one business day.</div>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="#contact" className="rounded-xl border border-[#E5E9EF] bg-white px-5 py-3 text-sm font-semibold text-[#1E2328] hover:shadow-sm">Contact us</a>
            <a href="#" className="rounded-xl bg-[#25D366] px-5 py-3 text-sm font-semibold text-white hover:opacity-95">WhatsApp</a>
            <a href="#" className="rounded-xl bg-[#229ED9] px-5 py-3 text-sm font-semibold text-white hover:opacity-95">Telegram</a>
          </div>
        </div>
      </Container>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#E5E9EF] bg-white">
      <Container className="grid grid-cols-12 gap-8 py-14">
        <div className="col-span-12 md:col-span-4">
          <div className="mb-3 h-8 w-28 rounded-md bg-[#C7CCD1]" aria-label="Logo" />
          <p className="max-w-xs text-sm text-[#6A7280]">Aluminium carports & bin shelters. Baltic & Nordic markets.</p>
        </div>
        <div className="col-span-6 md:col-span-2">
          <div className="mb-3 text-sm font-semibold">Products</div>
          <ul className="space-y-2 text-sm text-[#6A7280]">
            <li>Carports</li>
            <li>Bin Shelters</li>
          </ul>
        </div>
        <div className="col-span-6 md:col-span-2">
          <div className="mb-3 text-sm font-semibold">Company</div>
          <ul className="space-y-2 text-sm text-[#6A7280]">
            <li>Projects</li>
            <li>Contact</li>
          </ul>
        </div>
        <div className="col-span-12 md:col-span-4">
          <div className="mb-3 text-sm font-semibold">Get in touch</div>
          <div className="space-y-2 text-sm text-[#6A7280]">
            <div>+371 00000000</div>
            <div>info@example.com</div>
            <div>Riga, Latvia</div>
          </div>
        </div>
      </Container>
      <div className="border-t border-[#E5E9EF] py-5 text-center text-xs text-[#9AA3AB]">© 2025 AeroLight</div>
    </footer>
  );
}

/* --------------------------------- Carports Catalog -------------------------------- */
function CarportsCatalog() {
  const cards = [
    { t: "Single‑bay (1 car)", slug: "single-bay", price: 1000, img: "https://images.unsplash.com/photo-1487956382158-bb926046304a?auto=format&fit=crop&w=1600&q=80" },
    { t: "Double‑bay (2 cars)", slug: "double-bay", price: 2000, img: "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1600&q=80" },
    { t: "Twin‑post premium", slug: "twin-post", price: 3000, img: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80" },
    { t: "Solar carport (PV)", slug: "solar-carport", price: null, img: "https://images.unsplash.com/photo-1612103265535-030fa3dadd9c?auto=format&fit=crop&w=1600&q=80" },
    { t: "EV‑ready", slug: "ev-ready", price: null, img: "https://images.unsplash.com/photo-1622025437955-1dbf5b74940f?auto=format&fit=crop&w=1600&q=80" },
    { t: "Bin Shelters", slug: "bin-shelters", price: null, img: "https://images.unsplash.com/photo-1524169358666-79f22534bc6e?auto=format&fit=crop&w=1600&q=80" },
  ];
  return (
    <main>
      <HeaderLite />
      <Section>
        <Container className="py-14 md:py-16">
          <FadeUp>
            <div className="mb-6 flex items-end justify-between">
              <div>
                <h1 className="text-4xl font-semibold">Carports</h1>
                <p className="text-[#6A7280]">Select a model. Fixed price · VAT excl.</p>
              </div>
              <div className="hidden gap-2 md:flex">
                {['1 car','2 cars','Metal roof','Poly','PV','EV','RAL 7016'].map((c)=>(<span key={c} className="rounded-full border border-[#E5E9EF] bg-white px-3 py-1.5 text-xs text-[#6A7280]">{c}</span>))}
              </div>
            </div>
          </FadeUp>
          <div className="grid grid-cols-12 gap-6">
            <Stagger baseDelay={0.04}>
              {cards.map((c) => (
                <div key={c.t} className="carport-card col-span-12 md:col-span-6 lg:col-span-4">
                  <Card>
                    <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
                      <img src={c.img} alt="" className="h-full w-full object-cover" />
                      <div className="absolute right-3 top-3 flex gap-1">
                        <Chip>Snow/Wind</Chip>
                        <Chip>PV</Chip>
                        <Chip>EV</Chip>
                      </div>
                    </div>
                    <div className="p-5">
                      <div className="mb-1 text-base font-semibold">{c.t}</div>
                      <div className="mb-2 text-sm text-[#6A7280]">{typeof c.price === 'number' ? `€${c.price.toLocaleString('en-US')} — VAT excl.` : 'Contact for price'}</div>
                      <div className="mb-4 text-xs text-[#9AA3AB]">Lead time 2–3 weeks · Install 1 day</div>
                      <div className="flex gap-2">
                        <a href={`/type/${c.slug}`} className="flex-1 rounded-lg border border-[#E5E9EF] bg-white px-3 py-2 text-center text-sm font-semibold text-[#1E2328] hover:shadow-sm">View details</a>
                        <a href="/order" className="flex-1 rounded-lg bg-[#66C84E] px-3 py-2 text-center text-sm font-semibold text-white hover:shadow">Order</a>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </Stagger>
          </div>
        </Container>
      </Section>
      <Footer />
    </main>
  );
}

/* -------------------------------- Carport Type (detail) ----------------------------- */
function CarportType() {
  const thumbs = [
    "https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=1600&q=80",
    "https://images.unsplash.com/photo-1518779578993-ec3579fee39f?auto=format&fit=crop&w=1600&q=80",
  ];
  const price = 3000;
  return (
    <main>
      <HeaderLite />
      <Section>
        <Container className="py-14 md:py-16">
          <div className="mb-6 flex items-end justify-between">
            <div>
              <h1 className="text-4xl font-semibold">Twin‑post premium</h1>
              <p className="text-[#6A7280]">PV‑ready carport with hidden EV conduits.</p>
            </div>
            <div className="hidden gap-2 md:flex">
              <Chip>PV‑ready</Chip>
              <Chip>EV‑ready</Chip>
              <Chip>RAL 7016</Chip>
            </div>
          </div>
          {/* Gallery */}
          <FadeUp>
            <div className="grid grid-cols-12 gap-6">
              <div className="col-span-12 lg:col-span-8">
                <Card>
                  <div className="relative aspect-[16/9] overflow-hidden rounded-2xl">
                    <img src={thumbs[0]} alt="" className="h-full w-full object-cover" />
                    <div className="absolute bottom-3 right-3 rounded bg-white/85 px-2 py-1 text-[11px] text-[#6A7280]">Hero 16:9</div>
                  </div>
                </Card>
              </div>
              <div className="col-span-12 lg:col-span-4">
                <div className="grid grid-cols-2 gap-4">
                  {thumbs.slice(1).map((t) => (
                    <Card key={t} className="type-thumb">
                      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                        <img src={t} alt="" className="h-full w-full object-cover" />
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </div>
          </FadeUp>

          {/* Price card */}
          <div className="mt-8">
            <Card>
              <div className="grid grid-cols-12 gap-6 p-5">
                <div className="col-span-12 lg:col-span-7">
                  <div className="text-2xl font-semibold">€{price.toLocaleString('en-US')} — VAT excl.</div>
                  <div className="text-sm text-[#6A7280]">Lead time 2–3 weeks · Install 1 day</div>
                  <ul className="mt-3 list-disc pl-5 text-sm text-[#1E2328]">
                    <li>Includes: structure, roof (Metal/Poly), fixings, drawings</li>
                    <li>Optional: PV set, EV charger, color RAL</li>
                  </ul>
                </div>
                <div className="col-span-12 lg:col-span-5 flex items-start gap-2 lg:justify-end">
                  <a href="/order" className="rounded-xl bg-[#66C84E] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:shadow">Order this model</a>
                  <a href="#docs" className="rounded-xl border border-[#E5E9EF] bg-white px-5 py-3 text-sm font-semibold text-[#1E2328] hover:shadow-sm">View documentation</a>
                </div>
              </div>
            </Card>
          </div>

          {/* Specs & Options */}
          <div className="mt-10 grid grid-cols-12 gap-8">
            <FadeUp>
              <Card className="col-span-12 lg:col-span-7">
                <div className="p-5">
                  <div className="mb-3 text-lg font-semibold">Key specifications</div>
                  <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm text-[#1E2328]">
                    <div><span className="text-[#6A7280]">Width</span><br/>3.6–6.0 m</div>
                    <div><span className="text-[#6A7280]">Depth</span><br/>5.0–6.5 m</div>
                    <div><span className="text-[#6A7280]">Snow load</span><br/>Up to 3.5 kN/m²</div>
                    <div><span className="text-[#6A7280]">Wind load</span><br/>Up to 28 m/s</div>
                    <div><span className="text-[#6A7280]">Roof</span><br/>Metal / Polycarbonate / PV</div>
                    <div><span className="text-[#6A7280]">Warranty</span><br/>10 years</div>
                  </div>
                </div>
              </Card>
            </FadeUp>
            <FadeUp delay={0.06}>
              <Card className="col-span-12 lg:col-span-5">
                <div className="p-5">
                  <div className="mb-3 text-lg font-semibold">Options</div>
                  <div className="grid grid-cols-2 gap-3 text-sm">
                    <div className="type-option rounded-lg border border-[#E5E9EF] bg-white p-3"><div className="font-medium">PV panels</div><div className="text-[#6A7280]">kWp, orientation</div></div>
                    <div className="type-option rounded-lg border border-[#E5E9EF] bg-white p-3"><div className="font-medium">EV charging</div><div className="text-[#6A7280]">Up to 22 kW</div></div>
                    <div className="type-option rounded-lg border border-[#E5E9EF] bg-white p-3"><div className="font-medium">Roof type</div><div className="text-[#6A7280]">Metal/Poly</div></div>
                    <div className="type-option rounded-lg border border-[#E5E9EF] bg-white p-3"><div className="font-medium">Color</div><div className="text-[#6A7280]">RAL 7016</div></div>
                  </div>
                </div>
              </Card>
            </FadeUp>
          </div>

          {/* CTA */}
          <div className="mt-10">
            <Card>
              <div className="flex flex-col items-center justify-between gap-4 px-6 py-6 text-center md:flex-row md:text-left">
                <div>
                  <div className="text-lg font-semibold">Order this model</div>
                  <div className="text-sm text-[#6A7280]">We’ll confirm details and installation schedule.</div>
                </div>
                <div className="flex gap-3">
                  <a href="/order" className="rounded-xl bg-[#66C84E] px-5 py-3 text-sm font-semibold text-white shadow-sm hover:shadow">Order</a>
                  <a href="#docs" className="rounded-xl border border-[#E5E9EF] bg-white px-5 py-3 text-sm font-semibold text-[#1E2328] hover:shadow-sm">View documentation</a>
                </div>
              </div>
            </Card>
          </div>
        </Container>
      </Section>
      <Footer />
    </main>
  );
}

/* ------------------------------------ helpers ------------------------------------ */
function MediaRatio({ src, ratio = "16/9", label }) {
  return (
    <Card>
      <div className={`relative aspect-[${ratio}] overflow-hidden rounded-2xl`}>
        <img src={src} alt="" className="h-full w-full object-cover" />
        {label && (
          <div className="absolute bottom-3 right-3 rounded-full bg-white/80 px-3 py-1 text-xs text-[#6A7280] backdrop-blur">{label}</div>
        )}
      </div>
    </Card>
  );
}
