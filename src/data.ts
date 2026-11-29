export const asset = (p: string) => `${import.meta.env.BASE_URL}assets/${p}`;

export const profile = {
  name: 'Aayush Sharma',
  email: 'mraayush979@gmail.com',
  github: 'https://github.com/mraayush979blip',
  linkedin: 'https://www.linkedin.com/in/aayush-sharma-2013d',
  school: 'Acropolis Institute of Technology & Research, Indore',
  degree: 'B.Tech CS & Cyber Security · Class of 2029',
  now: 'Building Mahaurja Plant ERP',
  nowDetail: 'the B2B SaaS ERP that runs India’s third-largest biomass plant. Previously Full Stack Dev Intern at Apex Stride 24 (completed); LevelOne on the side.',
};

export type Stat = { value: string; label: string };
export type Step = { title: string; body: string };

export type Project = {
  slug: string;
  name: string;
  short: string;
  kind: string;
  year: string;
  status: string;
  tone: string; // card colour
  ink: string; // text colour on card
  logo?: string;
  image?: string;
  panel?: string[]; // typographic stand-in when there's no screenshot
  overlay?: boolean; // draw the panel on top of the image
  badge?: string; // a highlighted tag shown next to the name
  contain?: boolean; // branded artwork with a logo: never crop it
  imageAlt?: string;
  url?: string;
  repo?: string;
  extra?: { label: string; href: string };
  oneLiner: string;
  summary: string;
  stats: Stat[];
  stack: string[];
  subtitle: string;
  problem: string[];
  approach: Step[];
  results: Step[];
  tools: string[];
};

export const projects: Project[] = [
  {
    slug: 'mahaurja-erp',
    name: 'Mahaurja Plant ERP',
    short: 'Plant ERP',
    badge: 'India’s 3rd-largest biomass plant',
    kind: 'Industrial SaaS · ERP',
    year: '2026',
    status: 'In production',
    tone: '#22303a',
    ink: '#e8eef2',
    image: 'img/mahaurja_erp_plant.webp',
    imageAlt: 'Aerial view of the Mahaurja biomass pellet plant at sunset',
    contain: true,
    panel: ['truck MP-13-GA-4471  ·  groundnut shell', '  ✓ gate entry · checklist passed', '  ✓ weighbridge · net 18.42 t', '  ✓ QC · moisture 9.8%, GCV ok', '  ✓ yard pit B-3 → batch #2241', '→ traceable to the farmer and the customer'],
    oneLiner: 'The software that runs India’s third-largest biomass pellet plant — every truck, from gate to dispatch, traceable both ways.',
    summary:
      'A full plant operating system for Bharat Industrial & Renewables (Mahaurja). Eight desks — gate, weighbridge, lab, production, yard, sales, management, admin — share one record of every load, so any pellet lot can be traced back to the farmer who supplied it.',
    stats: [
      { value: '8', label: 'role-based desks' },
      { value: '30+', label: 'backend modules' },
      { value: '2-way', label: 'supplier ↔ customer traceability' },
      { value: 'Audit', label: 'append-only, tamper-evident' },
    ],
    stack: ['Next.js 15', 'Fastify 5', 'Drizzle ORM', 'PostgreSQL 17', 'Zod', 'React Query', 'JWT + RBAC'],
    subtitle: 'Plant operating system for biomass pellet manufacturing',
    problem: [
      'A biomass pellet plant handles hundreds of truckloads of groundnut shell, sawdust, rice husk and bagasse. Each one passes a security gate, a weighbridge, a lab test, a yard pit and a production batch before it leaves as pellets.',
      'On paper and spreadsheets, none of those steps talk to each other. Weights get disputed, lab results get lost, and when a customer complains about a lot nobody can say which supplier it came from.',
    ],
    approach: [
      { title: 'Eight desks, one shell', body: 'Gate, weighbridge, quality lab, production, inventory & yard, sales & dispatch, management and admin each get their own terminal inside one collapsible shell, with permissions per role.' },
      { title: 'Traceability both ways', body: 'Consignment → gate → weighment → lab sample → yard pit → batch → finished lot → dispatch. Start from any customer lot and walk back to the farmer, or the other way round.' },
      { title: 'A backend that can be audited', body: 'Fastify 5 with Zod-validated routes, JWT sessions, a role-permission matrix, atomic document numbering and an append-only audit trail on Postgres 17 (PGlite for local dev).' },
      { title: 'Paperwork built in', body: 'Weight slips, gate passes, QR labels, PDF and Excel exports, and weighbridge emails generated from the same records instead of typed up again.' },
    ],
    results: [
      { title: 'One source of truth', body: 'every desk reads and writes the same load record instead of its own register.' },
      { title: 'Lot-level traceability', body: 'any pellet lot can be traced to its batch, machine run, moisture log and supplier.' },
      { title: 'Tamper-evident', body: 'changes are logged, not overwritten, so weight and quality disputes have an answer.' },
      { title: 'Built to grow', body: '30+ modules — procurement, CRM, accounts, analytics — on one typed codebase.' },
    ],
    tools: ['Next.js 15', 'React 19', 'TypeScript', 'Fastify 5', 'Drizzle ORM', 'PostgreSQL 17', 'PGlite', 'Zod', 'TanStack Query', 'JWT & RBAC', 'pdf-lib', 'ExcelJS', 'Docker'],
  },
  {
    slug: 'acroams',
    name: 'Acropolis Attendance System',
    short: 'Acro AMS',
    kind: 'Campus Software',
    year: '2025',
    status: 'Live in IT & CSIT',
    tone: '#1f2f5c',
    ink: '#e8ecf7',
    logo: 'img/logo_acroams.png',
    image: 'img/certificate_handing.webp',
    imageAlt: 'Receiving the certificate of appreciation from Dr. Prashant Lakkadwala, HOD IT',
    extra: { label: 'Certificate (PDF)', href: 'docs/Attendance_System_Certificate.pdf' },
    oneLiner: 'Replaced paper attendance registers in two departments of my college. Got an award from the HOD for it.',
    summary:
      'Professors were spending 10–15 minutes of every lecture calling names. Acro AMS takes a 70-student roll call in under 45 seconds and warns students before they drop below 75%.',
    stats: [
      { value: '2', label: 'departments live' },
      { value: '<45s', label: 'roll call, 70 students' },
      { value: '15+ min', label: 'saved per lecture' },
      { value: 'HOD', label: 'certificate of appreciation' },
    ],
    stack: ['React', 'Node.js', 'Firebase', 'Role-based auth', 'PDF export'],
    subtitle: 'Digital attendance & department governance for Acropolis',
    problem: [
      'Paper registers eat 10–15 minutes of every lecture, invite proxy attendance, get lost, and make monthly percentage calculations slow and error-prone.',
      'Faculty spent days reconciling sheets at semester end, and students found out they were under the 75% threshold when it was already too late.',
    ],
    approach: [
      { title: 'Roles that match the college', body: 'Separate permissions for HOD/Dean, department coordinators, subject professors and students, with JWT auth.' },
      { title: '45-second roll call', body: 'A tap-grid that lets a professor mark 70+ students in under 45 seconds, with batch toggles, lockouts and proxy safeguards.' },
      { title: 'Automatic threshold checks', body: 'Background jobs compute live percentages, flag anyone under 75%, and export university-format PDFs in one click.' },
      { title: 'Rolled out in person', body: 'I ran the faculty training sessions myself and migrated the old records, reaching daily use across IT and CSIT.' },
    ],
    results: [
      { title: 'Recognised by the HOD', body: 'certificate of appreciation from Dr. Prashant Lakkadwala (HOD, IT) — in my 2nd year.' },
      { title: '15+ minutes back', body: 'per lecture, returned to actual teaching.' },
      { title: 'No paper', body: 'no lost registers, no proxy disputes, no semester-end reconciliation.' },
      { title: 'No surprises', body: 'students see their own percentage live and can fix it in time.' },
    ],
    tools: ['React', 'Node.js & Express', 'PostgreSQL / Supabase', 'Firebase', 'Tailwind CSS', 'JWT & RBAC', 'PDF export'],
  },
  {
    slug: 'mahaurja',
    name: 'Mahaurja Renewables',
    short: 'Mahaurja web',
    kind: 'CleanTech · B2B',
    year: '2026',
    status: 'Live',
    tone: '#2f4a32',
    ink: '#eef1e4',
    logo: 'img/logo_mahaurja.png',
    image: 'img/mahaurja_preview.webp',
    imageAlt: 'Mahaurja Renewables website',
    url: 'https://mahaurjarenewables.com/',
    oneLiner: 'Website and fuel-savings calculator for a 120 tonnes/day biomass pellet plant.',
    summary:
      'Plant managers wanted to know one thing: how much would switching from coal actually save? I built the site around a live ROI calculator that answers that in seconds, in English or Hindi.',
    stats: [
      { value: '36,000+ MT', label: 'annual capacity' },
      { value: '120 TPD', label: 'plant output' },
      { value: 'up to 72%', label: 'fuel cost saving' },
      { value: '200,000+', label: 'sq. ft. plant' },
    ],
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind v4', 'Framer Motion', 'i18n'],
    subtitle: 'Industrial CleanTech platform & fuel ROI estimator',
    problem: [
      'Industrial boilers in India are getting squeezed by fossil fuel prices and tighter emission rules. Biomass pellets are a real alternative, but plant managers hesitate — calorific value, moisture and ROI all feel uncertain.',
      'The people deciding range from corporate procurement heads to supervisors on the plant floor, and they need specs, quotes and savings numbers in both English and Hindi.',
    ],
    approach: [
      {
        title: 'Live ROI & carbon calculator',
        body: 'Sliders for fuel type, consumption and price feed a client-side model that shows monthly savings and yearly CO₂ offset when moving off coal, diesel or furnace oil. No server round-trip.',
      },
      {
        title: 'Spec comparison matrix',
        body: "An interactive table comparing Mahaurja's pellets (5,000+ kcal/kg GCV target, low ash, controlled moisture) with generic biomass fuel.",
      },
      {
        title: 'Bilingual without reloads',
        body: 'An in-memory i18n layer flips the whole site between English and Hindi instantly. The RFQ form asks for boiler type, pellet diameter (6/8/10 mm) and delivery schedule.',
      },
      {
        title: 'Fast on bad networks',
        body: 'SVG flow diagrams, lazy-loaded WebP/MP4 and Next.js 16 on Vercel keep first paint quick even on patchy industrial-area connections.',
      },
    ],
    results: [
      { title: '36,000+ MT', body: 'annual capacity of a 120 TPD plant across 200,000+ sq. ft., represented accurately online.' },
      { title: 'Up to 72% savings', body: 'shown to prospective buyers on the first visit, so the sales call starts with a number.' },
      { title: 'Two languages', body: 'procurement offices and plant floors read the same site in the language they prefer.' },
      { title: 'Clean SEO', body: 'good Core Web Vitals plus Schema.org markup for industrial search.' },
    ],
    tools: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'Framer Motion', 'Custom i18n', 'Schema.org', 'Vercel'],
  },
  {
    slug: 'agriverse',
    name: 'AgriVerse · Dharaa',
    short: 'AgriVerse',
    kind: 'AgriTech · Manufacturer',
    year: '2026',
    status: 'Live',
    tone: '#1d5a3a',
    ink: '#eaf3ec',
    image: 'img/agriverse_brand.webp',
    contain: true,
    imageAlt: 'Crop rows on mulching film with the Dharaa logo',
    url: 'https://agriversllp.in/',
    oneLiner: 'Website, product catalogue and enquiry system for Dharaa mulching sheets, made by AgriVerse LLP.',
    summary:
      'AgriVerse makes mulching film for Indian farms. The site sells the product to farmers and dealers — what it does, which variety to pick — and sends every bulk enquiry to an admin panel the team manages themselves.',
    stats: [
      { value: '12+', label: 'mulch film varieties' },
      { value: '40%', label: 'less water evaporation (product claim)' },
      { value: 'UV', label: 'stabilised mulch film' },
      { value: 'Direct', label: 'from the manufacturer' },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'Framer Motion', 'reCAPTCHA v3'],
    subtitle: 'Product site & enquiry pipeline for a mulch film manufacturer',
    problem: [
      'Farmers and dealers buy mulching film on trust: thickness, UV stabilisation and size matter, and most manufacturers just post a phone number.',
      'AgriVerse needed a site that explains the product in plain words, lists every variety, and collects bulk and dealer enquiries without the team touching code.',
    ],
    approach: [
      { title: 'Catalogue from the database', body: 'Products, sizes and photos live in Supabase, so new varieties appear on the site the moment they are added in the admin.' },
      { title: 'Enquiries that reach someone', body: 'General and product enquiries with phone-number validation and reCAPTCHA v3, stored and listed in a private admin.' },
      { title: 'Admin for non-technical staff', body: 'Login-protected panel with row-level security; images are compressed in the browser before upload.' },
      { title: 'Found on Google', body: 'Per-page meta is prerendered at build time and a sitemap is generated, so a Vite SPA still indexes properly.' },
    ],
    results: [
      { title: 'Live at agriversllp.in', body: 'hero video, products, about and contact — built for farmers on phones.' },
      { title: 'Self-serve', body: 'the team edits products and reads enquiries without a developer.' },
      { title: 'Spam-filtered', body: 'reCAPTCHA keeps the enquiry inbox clean.' },
      { title: 'Free-tier friendly', body: 'scheduled keep-alive pings stop the free Supabase project from pausing.' },
    ],
    tools: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'Postgres RLS', 'Framer Motion', 'React Router', 'reCAPTCHA v3', 'Vercel'],
  },
  {
    slug: 'petricor',
    name: 'Petricor',
    short: 'Petricor',
    kind: 'B2B Export',
    year: '2026',
    status: 'Live',
    tone: '#b4532a',
    ink: '#fbefe4',
    logo: 'img/logo_petricor.png',
    image: 'img/petricor_brand.webp',
    contain: true,
    imageAlt: 'Herbal powder and holy basil with the Petricor logo',
    url: 'https://petricor.co.in/',
    oneLiner: 'Export platform for lab-tested herbal extracts, straight from farms in Neemuch.',
    summary:
      'Overseas buyers of botanical extracts usually go through brokers and wait days for paperwork. Petricor shows farm origin and lab certificates up front, and routes quote requests to the team in seconds.',
    stats: [
      { value: '30+', label: 'export countries targeted' },
      { value: '35+', label: 'NABL-tested products' },
      { value: '0', label: 'brokers in the chain' },
      { value: '100+', label: 'partner growers in Neemuch' },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'Edge Functions', 'reCAPTCHA v3', 'PWA'],
    subtitle: 'Direct-from-farm B2B botanical extracts platform',
    problem: [
      'The herbal extracts market runs on opaque supply chains and broker markups. Pharma and nutraceutical buyers wait on quotes, rarely see HPLC proof of active compounds, and face a pile of customs paperwork (IEC, FSSAI, phytosanitary, CoA).',
      'Petricor needed a site that shows real lab certificates and Neemuch farm origin, and handles high-value international RFQs securely.',
    ],
    approach: [
      { title: 'Provenance first', body: 'Category browsing for extracts, powders and phytochemicals, each with downloadable batch CoAs and visible farm origin.' },
      { title: 'React 19 + Supabase', body: 'Built with Vite and TypeScript, JSON-LD for search, layouts that hold up from ultrawide monitors down to phones.' },
      { title: 'RFQ pipeline', body: 'A multi-step quote form behind reCAPTCHA v3 sends structured requirements through Supabase Edge Functions, with automatic confirmation emails.' },
      { title: 'Ops dashboard', body: 'A private admin area where the team tracks inquiries, edits product specs and crops/uploads images in the browser.' },
    ],
    results: [
      { title: 'Inbound RFQs', body: 'international buyers looking for certified raw material can request a quote directly.' },
      { title: 'Traceable sourcing', body: 'from 100+ partner growers in Neemuch, without broker markups.' },
      { title: 'Seconds, not days', body: 'edge functions put each inquiry in front of the trade team almost immediately.' },
      { title: 'Self-serve catalog', body: 'staff update products, test reports and leads without touching code.' },
    ],
    tools: ['React 19', 'TypeScript', 'Vite', 'Supabase DB & Auth', 'Tailwind CSS', 'reCAPTCHA v3', 'Edge Functions', 'JSON-LD'],
  },
  {
    slug: 'kirtee',
    name: 'Kirtee & Associates',
    short: 'Kirtee',
    kind: 'Architectural Lighting',
    year: '2026',
    status: 'Live',
    tone: '#2b2723',
    ink: '#f3ede4',
    image: 'img/kirtee_lighting.webp',
    imageAlt: 'Pendant luminaires lighting a concrete showroom',
    url: 'https://www.kirteeandassoc.com/',
    oneLiner: 'Mumbai studio that designs and builds architectural luminaires — from low-glare downlights to IP68 submersible fixtures.',
    summary:
      'Kirtee & Associates designs and builds architectural luminaires. I built their site on Next.js with Payload CMS, so the studio can publish products, projects and spec sheets without asking a developer.',
    stats: [
      { value: 'Mumbai', label: 'lighting design studio' },
      { value: 'Bespoke', label: 'luminaires, designed in-house' },
      { value: 'IP68', label: 'submersible fixtures' },
      { value: '2', label: 'catalogues: dry & wet goods' },
    ],
    stack: ['Next.js 16', 'Payload CMS 3', 'PostgreSQL', 'TypeScript', 'Supabase'],
    subtitle: 'Architectural luminaire catalogue & content platform',
    problem: [
      'Lighting designers and architects pick fixtures on specs: beam angles, IP ratings, finishes, photometric files. A brochure site with a few photos doesn’t help them choose.',
      'The studio also needed to add products and projects themselves, from a written brief with dozens of required sections.',
    ],
    approach: [
      { title: 'Next.js + Payload', body: 'App Router with server components; Payload CMS v3 on Postgres holds products, categories, media, projects and form submissions.' },
      { title: 'One product template', body: 'A reusable product page with gallery, spec table and downloads, used across dry-goods and wet-goods catalogues.' },
      { title: 'Design tokens', body: 'All colour, type and spacing come from one token file, so the quiet architectural look stays consistent.' },
      { title: 'SEO & reliability', body: 'JSON-LD for organisation, products and breadcrumbs, a dynamic sitemap, custom 404/500 pages and a honeypot on the contact form.' },
    ],
    results: [
      { title: 'Live at kirteeandassoc.com', body: 'catalogue, projects, warranty and contact pages.' },
      { title: 'Editable', body: 'the studio publishes products and projects from the CMS.' },
      { title: 'Spec-first', body: 'architects find the data they need on each product page.' },
      { title: 'Brief covered', body: 'built against a 73-section requirements checklist.' },
    ],
    tools: ['Next.js 16', 'React 19', 'Payload CMS 3', 'PostgreSQL', 'TypeScript', 'Sharp', 'JSON-LD', 'Vercel'],
  },
  {
    slug: 'gocanteen',
    name: 'GoCanteen',
    short: 'GoCanteen',
    kind: 'Campus FoodTech',
    year: '2026',
    status: 'Live',
    tone: '#e7b53c',
    ink: '#1c1a14',
    logo: 'img/logo_gocanteen.png',
    image: 'img/gocanteen_brand.webp',
    contain: true,
    imageAlt: 'South Indian meal on a banana leaf with the GoCanteen logo',
    panel: ['order #A-42  ·  ₹85  ·  paid via UPI', '  ✓ received by kitchen', '  ✓ preparing', '  ✓ ready for pickup', '→ token A-42, counter 2'],
    url: 'https://gocanteen.in',
    oneLiner: 'Pre-order lunch from class, pay by UPI, pick it up when the kitchen says it’s ready.',
    summary:
      'Our lunch break is 30 minutes and half of it went into the canteen queue. GoCanteen lets students order from the lecture hall while the kitchen sees orders arrive live on a screen.',
    stats: [
      { value: '0', label: 'minutes in queue' },
      { value: '<1s', label: 'kitchen screen sync' },
      { value: '0%', label: 'commission' },
      { value: 'UPI', label: 'one-tap checkout' },
    ],
    stack: ['React 19', 'Supabase Realtime', 'Tailwind', 'Razorpay', 'Postgres RLS', 'PWA'],
    subtitle: 'Campus food pre-ordering PWA & live kitchen display',
    problem: [
      'Campus canteens get slammed in a 30-minute window. Students lose their break standing in line; kitchen staff juggle handwritten slips, mix-ups, stock-outs and payment disputes.',
      'Zomato or Swiggy don’t fit: 20–30% commission, delivery fees for a 2-minute walk, and no concept of counter pickup tokens.',
    ],
    approach: [
      { title: 'Installable PWA', body: 'Mobile-first, loads instantly, caches the cart, and still lets you browse the menu in campus dead zones.' },
      { title: 'Kitchen display (KDS)', body: 'Supabase Realtime pushes orders to a kitchen screen that moves them through Received → Preparing → Ready, with a chime.' },
      { title: 'UPI + pickup tokens', body: 'Razorpay UPI intents; once paid, a unique token shows on both the phone and the kitchen screen so nobody can claim someone else’s order.' },
      { title: 'Vendor admin', body: 'In-stock toggles, price overrides and daily revenue reports that canteen staff picked up without training.' },
    ],
    results: [
      { title: 'No lunch queue', body: 'students order from class and walk up when notified.' },
      { title: 'Paperless kitchen', body: 'orders sync between phones and the kitchen screen in real time.' },
      { title: '15-minute onboarding', body: 'non-technical kitchen staff learned the one-tap interface in under 15 minutes.' },
      { title: 'Direct channel', body: 'no middleman commission on already thin campus margins.' },
    ],
    tools: ['React 19', 'TypeScript', 'Vite', 'Supabase Realtime', 'PostgreSQL', 'Razorpay UPI', 'Service Worker', 'Web Push'],
  },
  {
    slug: 'levelone-dev',
    name: 'LevelOne Dev',
    short: 'LevelOne Dev',
    kind: 'EdTech · Founder',
    year: '2026',
    status: 'Live',
    tone: '#151515',
    ink: '#f1eee6',
    logo: 'https://levelonedev.tech/icon-ninja-round.webp',
    image: 'img/levelone_dev_code.webp',
    imageAlt: 'Code open in an editor on a monitor',
    panel: ['phase_03.unlock()', '  ✓ watched 92% of lesson', '  ✓ commit pushed to github', '  ✓ quiz passed', '→ next phase unlocked'],
    url: 'https://levelonedev.tech',
    repo: 'https://github.com/mraayush978blip/levelone',
    oneLiner: 'A web-dev cohort you can’t skim through: watch the video, push the code, then the next phase unlocks.',
    summary:
      'I started LevelOne because a YouTube playlist doesn’t make anyone an engineer. Each phase stays locked until you’ve watched 90% of the lesson and committed the project to GitHub. An AI tutor helps without handing over the answer.',
    stats: [
      { value: '350+', label: 'students enrolled' },
      { value: '≥90%', label: 'watch-time to unlock' },
      { value: '30s', label: 'activity heartbeat' },
      { value: 'Gemini + Groq', label: 'AI tutor' },
    ],
    stack: ['Next.js 15', 'TypeScript', 'Supabase', 'Gemini API', 'Groq SDK', 'Razorpay', 'PWA'],
    subtitle: 'Phase-gated full-stack web development cohort',
    problem: [
      'Online courses finish under 10% of the time. People skim videos, never write real code, get stuck on a bug at 2 AM with nobody to ask, and quietly drop off.',
      'Students needed structure: a cohort that enforces finishing each phase, rewards showing up daily, and gives code-level help the moment they’re stuck.',
    ],
    approach: [
      { title: 'Phase gates', body: 'Next module unlocks only after ≥90% verified watch-time, a repository commit and a short quiz.' },
      { title: 'AI tutor that doesn’t spoil it', body: 'Gemini and Groq read the lecture transcript and the student’s code to give hints, not full solutions.' },
      { title: '30-second heartbeat', body: 'Lightweight telemetry tracks real engagement and session length so I can see exactly where people drop off.' },
      { title: 'Payments & referrals', body: 'Razorpay checkout with webhook reconciliation, role-based access, and a referral system for student ambassadors.' },
    ],
    results: [
      { title: '350+ students', body: 'enrolled and working through phases.' },
      { title: 'Higher completion', body: 'phase locks plus GitHub proof-of-work keep people finishing.' },
      { title: 'Unblocked at 2 AM', body: 'the AI tutor answers when mentors are asleep.' },
      { title: 'Real portfolios', body: 'students leave with deployed full-stack apps, not certificates.' },
    ],
    tools: ['Next.js 15', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Google Gemini API', 'Groq SDK', 'Razorpay', 'Framer Motion', 'Firebase PWA'],
  },
  {
    slug: 'levelone-dsa',
    name: 'LevelOne DSA',
    short: 'LevelOne DSA',
    kind: 'EdTech · DSA',
    year: '2026',
    status: 'Live',
    tone: '#5b4bd1',
    ink: '#efecff',
    logo: 'https://levelonedev.tech/icon-ninja-round.webp',
    image: 'img/levelone_dsa_code.webp',
    imageAlt: 'Close-up of JavaScript functions on a dark screen',
    panel: ['sliding_window / longest_substring', '  ✓ hidden test 1/12 … 12/12', '  ✓ O(n) time, O(k) space', '  ✓ streak: day 23', '→ phase 4: monotonic stack'],
    url: 'https://levelone-dsa.vercel.app',
    repo: 'https://github.com/mraayush978blip/levelone',
    oneLiner: 'DSA practice organised by pattern, with hidden tests between phases and an AI mentor for edge cases.',
    summary:
      'Most DSA sheets are 400 unrelated problems. LevelOne DSA groups them by pattern — two pointers, sliding window, DP states — and won’t let you skip ahead until you pass the hidden tests.',
    stats: [
      { value: '150+', label: 'problems by pattern' },
      { value: '350+', label: 'LevelOne students' },
      { value: '30s', label: 'activity heartbeat' },
      { value: 'Streaks', label: 'daily accountability' },
    ],
    stack: ['Next.js 15', 'TypeScript', 'Tailwind', 'Gemini API', 'Groq SDK', 'Telemetry'],
    subtitle: 'Pattern-based, phase-gated DSA cohort',
    problem: [
      'DSA prep is intimidating, and most platforms hand you long lists with no continuity. Students end up memorising solutions instead of building intuition for complexity and patterns.',
      'They needed a step-by-step path linking patterns (two pointers, sliding window, monotonic stacks, DP transitions) with automatic checks and hints on how to think about edge cases.',
    ],
    approach: [
      { title: 'Pattern roadmap', body: '150+ problems grouped by pattern, from two-pointers up to trees, DP and graphs, with milestone gating.' },
      { title: 'Edge-case mentor', body: 'Groq and Gemini prompts tuned to nudge students toward empty inputs, overflow and cycles — without printing the solution.' },
      { title: 'Streaks', body: 'Daily streaks and submission velocity tracking to build consistency.' },
      { title: 'Hidden-test exams', body: 'Phase exams with hidden test suites that must pass before advanced modules open.' },
    ],
    results: [
      { title: 'Daily streaks', body: 'learners keep coming back to solve something every day.' },
      { title: 'Intuition first', body: 'students who complete core phases do well on mock interviews.' },
      { title: 'Fewer drop-offs', body: 'a gradual difficulty curve and hints soften the usual LeetCode wall.' },
      { title: 'Visible progress', body: 'per-topic mastery and solving speed on one dashboard.' },
    ],
    tools: ['Next.js 15', 'TypeScript', 'Supabase', 'Tailwind CSS', 'Google Gemini API', 'Groq SDK', 'Razorpay', 'Firebase PWA'],
  },
  {
    slug: 'bhavna-arts',
    name: 'Bhawna Arts',
    short: 'Bhawna Arts',
    kind: 'Mehndi studio · Ujjain',
    year: '2026',
    status: 'Live',
    tone: '#7a2c1e',
    ink: '#fbeee6',
    image: 'img/bhavna_brand.webp',
    contain: true,
    imageAlt: 'Bhawna Arts logo',
    url: 'https://bhavnaarts.vercel.app/',
    oneLiner: 'Bridal and party mehndi artist in Ujjain — 10+ years, organic henna, home visits. Her site is where brides now see her work and book.',
    summary:
      'Most bookings for a mehndi artist come through Instagram DMs. Bhawna Arts gets a proper home: a gallery of her bridal, Arabic and party designs, and an enquiry form that lands in a panel she can check from her phone.',
    stats: [
      { value: '10+ yrs', label: 'of bridal mehndi' },
      { value: '50+', label: 'design styles' },
      { value: '100%', label: 'organic henna' },
      { value: 'Home', label: 'visits across Ujjain' },
    ],
    stack: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'Framer Motion'],
    subtitle: 'Gallery & booking site for a mehndi artist',
    problem: [
      'A mehndi artist’s work is visual and seasonal — wedding dates fill up fast. Without a site, every enquiry starts with “send me your designs” and gets lost in chat.',
    ],
    approach: [
      { title: 'Gallery first', body: 'A fast, filterable gallery of her real work, compressed WebP so it loads on mobile data.' },
      { title: 'Enquiries with dates', body: 'Booking and general enquiry forms with phone validation, saved to Supabase.' },
      { title: 'Her own admin', body: 'She uploads designs and reads enquiries in a private panel — images are compressed before upload.' },
      { title: 'Found locally', body: 'Pages, meta and sitemap written for people searching for mehndi in Ujjain.' },
    ],
    results: [
      { title: 'One link to share', body: 'replaces sending photos one by one on WhatsApp.' },
      { title: 'Bookings in one place', body: 'every enquiry is saved with its date.' },
      { title: 'Self-managed', body: 'new designs go up without a developer.' },
      { title: 'Reused well', body: 'built on the same stack as AgriVerse, re-designed for a very different client.' },
    ],
    tools: ['React 19', 'TypeScript', 'Vite', 'Supabase', 'Framer Motion', 'React Router', 'reCAPTCHA v3', 'Vercel'],
  },
  {
    slug: 'jawahar-mangwani',
    name: 'Jawahar Mangwani',
    short: 'Jawahar Mangwani',
    kind: 'Former councillor · Indore',
    year: '2026',
    status: 'Live',
    tone: '#e07a2e',
    ink: '#1c140d',
    image: 'img/jawahar_speech.webp',
    imageAlt: 'Jawahar Mangwani speaking at an event in Indore',
    url: 'https://jawaharmangwan.vercel.app/',
    oneLiner: 'Engineer, former Indore councillor and Mayor-in-Council member who brought online map approvals and e-tenders to the city — his site, in Hindi.',
    summary:
      'A personal site in Hindi for Jawahar Mangwani — former councillor and Mayor-in-Council member in Indore, national gold medallist for e-governance. Biography timeline, gallery, latest YouTube videos, and a separate invitation page for an event.',
    stats: [
      { value: '30+ yrs', label: 'in public life' },
      { value: 'Gold', label: 'national medal, e-governance' },
      { value: '10+', label: 'organisational roles' },
      { value: '3', label: 'national & state honours' },
    ],
    stack: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    subtitle: 'Hindi personal website & event invitation',
    problem: [
      'His audience reads Hindi and opens links from WhatsApp on their phones. The site had to be in Hindi, load instantly, and make the upcoming event impossible to miss.',
    ],
    approach: [
      { title: 'Hindi typography', body: 'Devanagari-first layout and fonts, with the browser translate prompt turned off so it isn’t auto-translated.' },
      { title: 'Biography & gallery', body: 'A timeline of his public work and a photo gallery with thumbnails.' },
      { title: 'Video section', body: 'Links to his YouTube channel and latest videos, plus Instagram and Facebook.' },
      { title: 'Event invitation', body: 'A separate invitation page and an announcement bar with a live countdown to the event.' },
    ],
    results: [
      { title: 'Shareable on WhatsApp', body: 'one link with a proper preview.' },
      { title: 'No build step', body: 'plain static files, cached for a week.' },
      { title: 'Readable for his audience', body: 'Hindi throughout.' },
      { title: 'Event-ready', body: 'countdown and invitation in one place.' },
    ],
    tools: ['HTML', 'CSS', 'JavaScript', 'WebP images', 'Vercel'],
  },
];

export const toolbox: { group: string; items: string[] }[] = [
  { group: 'Frontend', items: ['React 19', 'Next.js 15/16', 'TypeScript', 'Tailwind v4', 'Framer Motion', 'Lenis', 'PWA'] },
  { group: 'Backend & data', items: ['Supabase / Postgres', 'Row Level Security', 'Edge Functions', 'Firebase', 'Node.js', 'REST', 'Razorpay', 'reCAPTCHA v3'] },
  { group: 'AI', items: ['Gemini API', 'Groq SDK', 'Prompt design', 'AI tutoring'] },
  { group: 'Security & ops', items: ['CDAC defense training', 'Bug bounty', 'Role-based auth', 'Vercel', 'GitHub Actions', 'Python', 'SQL'] },
];

export const posts = [
  {
    date: 'Feb 2026',
    title: "How I automated Mahaurja's B2B workflow and built a live ROI engine",
    quote: "Enterprise clients don't want complex dashboards — they want decisions in under 5 seconds.",
    views: 7472,
    reactions: 96,
    href: 'https://www.linkedin.com/posts/aayush-sharma-2013d_softwaredevelopment-automation-coding-ugcPost-',
  },
  {
    date: 'May 2026',
    title: 'Why I built LevelOne instead of just posting a YouTube playlist',
    quote: "Video tutorials don't build engineers — accountability does.",
    views: 7016,
    reactions: 198,
    href: 'https://www.linkedin.com/posts/aayush-sharma-2013d_webdevelopment-edtech-innovation-ugcPost-',
  },
  {
    date: 'Jan 2026',
    title: "I replaced my college's paper attendance register and got an award for it",
    quote: 'Deployed for 600+ students and professors across IT & CSIT, in my 2nd year.',
    views: 3253,
    reactions: 52,
    href: 'https://www.linkedin.com/posts/aayush-sharma-2013d_edtech-attendancesystem-studentdashboard-',
  },
  {
    date: 'Jul 2026',
    title: 'What CDAC defense training taught me about building secure apps',
    quote: "Security isn't a feature you bolt on after launch — it's how you design from line one.",
    views: 1665,
    reactions: 78,
    href: 'https://www.linkedin.com/posts/aayush-sharma-2013d_cybersecurity-bugbounty-cdac-ugcPost-74826',
  },
];
