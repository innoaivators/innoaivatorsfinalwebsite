/**
 * INNOAIVATORS: PORTFOLIO (innoaivators.com/portfolio)
 * Data + rendering for the client portfolio. Styling lives in style.css.
 */

// --------------------------------------------------------------------------
// PORTFOLIO DATA REPOSITORY
// --------------------------------------------------------------------------

const websitesData = [
  {
    id: "web-innoaivators",
    title: "InnoAivators Technologies",
    tagline: "AI & Digital Transformation Partner",
    url: "https://innoaivators.com/",
    category: "websites",
    badge: "Agency Flagship",
    badgeColor: "red",
    industry: "AI & Digital Engineering",
    techStack: ["Next.js", "Tailwind CSS", "Node.js", "AI Agents", "Cloudflare"],
    icon: "fa-solid fa-brain",
    description: "Corporate flagship platform highlighting AI transformation, enterprise software engineering, cloud architectures, and digital scaling blueprints.",
    highlights: ["Interactive service pathways", "Sub-second load times", "Lead capture funnel"]
  },
  {
    id: "web-glossixpro",
    title: "Glossixpro",
    tagline: "E-Publishing & Digital Media Partner",
    url: "https://glossixpro.com/",
    category: "websites",
    badge: "Enterprise Media",
    badgeColor: "indigo",
    industry: "E-Publishing & Content",
    techStack: ["Full-Stack Web", "XML Pipeline", "Digital Pre-Media", "AWS Cloud"],
    icon: "fa-solid fa-newspaper",
    description: "Full-service digital publishing portal facilitating global pre-media production, content conversion, XML workflows, and high-volume asset delivery.",
    highlights: ["Multi-format digital delivery", "Institutional publishing standards", "Streamlined client workflow"]
  },
  {
    id: "web-planetlife",
    title: "Planet Life Holidays",
    tagline: "Premier Travel Agency & Tour Operators",
    url: "https://planetlifeholidays.com/",
    category: "websites",
    badge: "Travel & Tourism",
    badgeColor: "emerald",
    industry: "International Tourism",
    techStack: ["Custom Web Portal", "Dynamic Package Engine", "WhatsApp Integration", "SEO Architecture"],
    icon: "fa-solid fa-plane-departure",
    description: "High-conversion tour booking portal showcasing domestic and global travel packages (Dubai, Malaysia, Singapore, Bali), custom itineraries, and WhatsApp inquiry.",
    highlights: ["Interactive package filter", "Instant quote via WhatsApp", "High-conversion lead capture"]
  },
  {
    id: "web-metallica",
    title: "Metallica GCC",
    tagline: "Projects, Fabrication & Industrial Services",
    url: "https://metallicagcc.com/",
    category: "websites",
    badge: "Industrial GCC",
    badgeColor: "amber",
    industry: "Heavy Engineering & Contracting",
    techStack: ["Corporate Web Architecture", "High-Res Portfolio Grid", "Mobile First", "Multi-region CDN"],
    icon: "fa-solid fa-industry",
    description: "Corporate portal for Metallica GCC, presenting heavy structural steel fabrication, piping, civil engineering, and contracting project portfolios across the GCC region.",
    highlights: ["B2B project showcase", "Compliance & certification badges", "Executive RFQ lead funnel"]
  },
  {
    id: "web-skynow",
    title: "SkyNow Holidays",
    tagline: "Luxury International Tours & Packages",
    url: "https://www.skynowholidays.com/",
    category: "websites",
    badge: "Luxury Travel",
    badgeColor: "rose",
    industry: "Luxury Vacations",
    techStack: ["React / Webflow UI", "Custom Itinerary Display", "Visa Assistance Hub", "Fast Cloud Caching"],
    icon: "fa-solid fa-earth-americas",
    description: "Bespoke international travel booking portal featuring curated luxury holiday packages, visa advisory systems, flight assistance, and personalized vacation planning.",
    highlights: ["Curated international packages", "Dynamic testimonial showcase", "Direct travel consultant connect"]
  },
  {
    id: "web-wetrek",
    title: "We Trek India",
    tagline: "Adventure Tourism & Trekking Partner",
    url: "https://wetrekindia.com/",
    category: "websites",
    badge: "Adventure Travel",
    badgeColor: "emerald",
    industry: "Experiential Tourism",
    techStack: ["Custom Booking Engine", "Altitude Mapping UI", "Gear Checklist Hub", "Payment Gateway"],
    icon: "fa-solid fa-mountain",
    description: "Experiential trekking and adventure portal featuring Himalayan expeditions, Western Ghats trails, altitude preparation guides, and group departure booking workflows.",
    highlights: ["Day-by-day itinerary breakdown", "Safety & fitness guidelines", "Group departures calendar"]
  },
  {
    id: "web-srisaibags",
    title: "Sri Sai Bags",
    tagline: "Eco-Friendly Bags & Custom Packaging",
    url: "https://srisaibags.in/",
    category: "websites",
    badge: "Manufacturing & B2B",
    badgeColor: "purple",
    industry: "Sustainable Packaging",
    techStack: ["E-Catalog Portal", "Bulk Quote Calculator", "Image Optimization", "Mobile Responsive"],
    icon: "fa-solid fa-bag-shopping",
    description: "Comprehensive B2B & retail product catalog for eco-friendly bag manufacturing: non-woven bags, jute bags, cotton pouches, wedding gift bags, and corporate packaging.",
    highlights: ["High-resolution product gallery", "Custom logo printing preview", "Bulk B2B quote generator"]
  },
  {
    id: "web-srimangalam",
    title: "Sri Mangalam Chit Funds Nellai",
    tagline: "Trusted Savings & Financial Plans",
    url: "https://www.srimangalamchitfundsnellai.com/",
    category: "websites",
    badge: "FinTech & Chits",
    badgeColor: "amber",
    industry: "Financial Services",
    techStack: ["FinTech Web Architecture", "Chit Calculator", "Govt. Compliance Security", "Customer Portal"],
    icon: "fa-solid fa-vault",
    description: "Regulated financial savings and chit fund platform in Nellai (Tirunelveli). Features transparent auction schedules, yield calculators, and enrollment workflows.",
    highlights: ["Interactive chit plan calculator", "Regulatory compliance trust badges", "Online payment instructions"]
  },
  {
    id: "web-garudatravels",
    title: "Garuda Travels Madurai",
    tagline: "Tours, Travels & Cab Booking Services",
    url: "https://www.garudatravelsmadurai.com/",
    category: "websites",
    badge: "Cab Booking & Logistics",
    badgeColor: "indigo",
    industry: "Transport & Logistics",
    techStack: ["Instant Cab Booking Engine", "Tariff Estimator", "WhatsApp Dispatch", "Google Maps API"],
    icon: "fa-solid fa-taxi",
    description: "Outstation and city taxi booking platform in Madurai with upfront per-km pricing, South India temple tour packages (Rameshwaram, Kanyakumari), and airport pickups.",
    highlights: ["Instant tariff rate calculator", "1-click WhatsApp taxi booking", "Sedan, SUV & Tempo fleet showcase"]
  },
  {
    id: "web-aatzy",
    title: "AATZY",
    tagline: "Creative Digital Agency & Brand Experience",
    url: "https://aatzy.com/",
    category: "websites",
    badge: "Creative Agency",
    badgeColor: "pink",
    industry: "Creative Brand Strategy",
    techStack: ["Next.js", "Kinetic Animations", "Tailwind CSS", "Modern Dark UI"],
    icon: "fa-solid fa-wand-magic-sparkles",
    description: "Minimalist, high-concept digital platform highlighting creative campaigns, visual storytelling, brand identity, and modern digital commerce.",
    highlights: ["Ultra-modern dark aesthetic", "Kinetic micro-interactions", "High-impact visual portfolio"]
  },
  {
    id: "web-srimayanmatrimony",
    title: "Sri Mayan Matrimony",
    tagline: "Trusted Matchmaking & Community Portal",
    url: "https://srimayanmatrimony.com/",
    category: "websites",
    badge: "Matrimony Portal",
    badgeColor: "pink",
    industry: "Social Matchmaking",
    techStack: ["Custom Database Architecture", "Horoscope Matching", "Photo Privacy Shield", "SMS/Email Alerts"],
    icon: "fa-solid fa-ring",
    description: "Community matchmaking web platform with 100% verified profiles, advanced caste/lifestyle filters, horoscope compatibility, and secure privacy controls.",
    highlights: ["Multi-step profile verification", "Photo watermarking & privacy locks", "Personalized match recommendations"]
  }
];

const appsData = [
  {
    id: "app-connectzy",
    title: "Connectzy",
    tagline: "Hyperlocal Community & Business Social Network",
    category: "apps",
    badge: "Mobile App • iOS & Android",
    badgeColor: "indigo",
    platforms: ["Google Play", "Apple App Store"],
    techStack: ["Flutter / React Native", "Node.js Backend", "Socket.io", "PostgreSQL", "Firebase Push"],
    icon: "fa-solid fa-users",
    description: "A fast, engaging mobile social and business network connecting local communities, neighborhood commerce, services, and real-time interest feeds.",
    features: [
      "Real-time neighborhood community feeds",
      "Instant 1-on-1 and group chat messaging",
      "Hyperlocal business directory & discovery",
      "Event creation, RSVP & reminder alerts",
      "Geolocation search with boundary filters"
    ]
  },
  {
    id: "app-srimayan",
    title: "Sri Mayan Matrimony App",
    tagline: "Next-Gen Matrimonial Matchmaking Mobile App",
    category: "apps",
    badge: "Mobile App • iOS & Android",
    badgeColor: "pink",
    platforms: ["Google Play", "Apple App Store"],
    techStack: ["Cross-Platform Mobile", "Secure Biometrics", "End-to-End Encryption", "Cloud Media Storage"],
    icon: "fa-solid fa-heart",
    description: "A secure, privacy-first mobile application built for verified community matchmaking, real-time prospective partner notifications, and horoscope compatibility.",
    features: [
      "Biometric fingerprint/Face ID secure login",
      "Smart algorithmic partner recommendations",
      "Horoscope generation & compatibility analysis",
      "Instant push notifications for profile visits & interests",
      "Strict photo privacy with watermarked protection"
    ]
  }
];

const productsData = [
  {
    id: "prod-erp",
    title: "Innoaivators Custom ERP",
    tagline: "Modular Enterprise Resource Planning Engine",
    category: "products",
    badge: "Enterprise SaaS",
    badgeColor: "emerald",
    techStack: ["Node.js / Python", "PostgreSQL", "Redis", "Docker", "Tailwind UI"],
    icon: "fa-solid fa-network-wired",
    description: "A fully custom, modular ERP system engineered for manufacturers, traders, and service corporations without recurring per-seat licensing penalties.",
    features: [
      "Multi-warehouse inventory & batch tracking",
      "Automated Purchase Orders & Sales Invoicing",
      "Real-time GST-compliant accounts & ledger books",
      "HRMS, biometric attendance & payroll processing",
      "Executive KPI analytics & automated PDF reports"
    ]
  },
  {
    id: "prod-crm",
    title: "Innoaivators AI CRM",
    tagline: "Intelligent AI-Powered Customer Growth System",
    category: "products",
    badge: "AI Automation",
    badgeColor: "purple",
    techStack: ["OpenAI / Gemini API", "WhatsApp Cloud API", "FastAPI", "React Dashboard"],
    icon: "fa-solid fa-brain",
    description: "Automate inbound lead capture across your website, WhatsApp, and social media. Uses AI to qualify leads, forecast deal closures, and trigger smart follow-up drips.",
    features: [
      "Official WhatsApp Business API integration",
      "AI conversational chatbot for instant qualification",
      "Automated lead scoring & deal pipeline tracker",
      "Scheduled drip sequences via email & WhatsApp",
      "Omnichannel agent inbox with collision detection"
    ]
  },
  {
    id: "prod-billing",
    title: "Innoaivators Custom Billing System",
    tagline: "High-Speed POS & Multi-Counter Cloud Billing",
    category: "products",
    badge: "POS & Billing",
    badgeColor: "amber",
    techStack: ["Offline-First PWA", "Thermal ESC/POS", "Barcode Engine", "Cloud Sync"],
    icon: "fa-solid fa-receipt",
    description: "Lightning-fast billing system designed for retail supermarkets, wholesale distributors, and restaurants. Works seamlessly even during internet drops.",
    features: [
      "Sub-second barcode scanning & item lookup",
      "ESC/POS thermal printer direct integration",
      "GST-compliant B2B & B2C tax invoices",
      "Customer credit ledger (Khata) & outstanding balance",
      "1-Click WhatsApp digital invoice PDF dispatch"
    ]
  },
  {
    id: "prod-software",
    title: "Innoaivators Custom Software Engineering",
    tagline: "Bespoke Enterprise Software & Systems Architecture",
    category: "products",
    badge: "Custom Engineering",
    badgeColor: "red",
    techStack: ["Microservices", "REST / GraphQL", "Cloud Architecture", "Zero Trust Security"],
    icon: "fa-solid fa-laptop-code",
    description: "Tailor-engineered software architectures built to automate unique corporate workflows, integrate legacy systems, and solve complex business bottlenecks.",
    features: [
      "Custom workflow & approvals automation",
      "Third-party API & hardware IoT integrations",
      "Bank-grade role-based security & audit trails",
      "High-concurrency database design & scaling",
      "Dedicated SLAs & 24/7 infrastructure monitoring"
    ]
  }
];

const reelsData = [
  // Client 1 (3 Reels)
  {
    id: "reel-1-1",
    client: "Client 1",
    clientClass: "client-1",
    code: "Dcn8MZysrcw",
    url: "https://www.instagram.com/reel/Dcn8MZysrcw/?utm_source=ig_web_copy_link&knvt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    type: "Viral Brand Hook",
    category: "marketing",
    metrics: "125K+ Views",
    accent: "pink",
    title: "Dynamic High-Retention Reel 1",
    description: "Fast-paced visual hook, engaging kinetic typography, and trending sound alignment driving viral brand reach."
  },
  {
    id: "reel-1-2",
    client: "Client 1",
    clientClass: "client-1",
    code: "Dc6b-5ZM89h",
    url: "https://www.instagram.com/reel/Dc6b-5ZM89h/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    type: "Product Spotlight",
    category: "marketing",
    metrics: "85K+ Views",
    accent: "pink",
    title: "Product Showcase Reel 2",
    description: "Cinematic close-up product pacing, seamless transitions, and high-converting CTA structure."
  },
  {
    id: "reel-1-3",
    client: "Client 1",
    clientClass: "client-1",
    code: "DcdxMFCM-VU",
    url: "https://www.instagram.com/reel/DcdxMFCM-VU/?utm_source=ig_web_copy_link&cnvx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    type: "Offer & Conversion",
    category: "marketing",
    metrics: "95K+ Views",
    accent: "pink",
    title: "High-Converting Offer Reel 3",
    description: "Urgency-driven promotional storytelling engineered for maximum profile visits and direct DM inquiries."
  },

  // Client 3 (2 Reels)
  {
    id: "reel-3-1",
    client: "Client 3",
    clientClass: "client-3",
    code: "De1x1h6gabX",
    url: "https://www.instagram.com/reel/De1x1h6gabX/?utm_source=ig_web_copy_link&evlk=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    type: "Service Experience",
    category: "marketing",
    metrics: "160K+ Views",
    accent: "rose",
    title: "Customer Journey Reel 1",
    description: "First-person customer walkthrough highlighting premium service quality, ambiance, and immediate satisfaction."
  },
  {
    id: "reel-3-2",
    client: "Client 3",
    clientClass: "client-3",
    code: "DerbD5tBPrT",
    url: "https://www.instagram.com/reel/DerbD5tBPrT/?utm_source=ig_web_copy_link&lqvp=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    type: "Viral Reel",
    category: "marketing",
    metrics: "210K+ Views",
    accent: "rose",
    title: "High-Energy Kinetic Edit 2",
    description: "Multi-layered sound effects, speed ramps, and crisp visual hooks that stop viewers dead in their feed."
  },

  // Client 4 (3 Reels)
  {
    id: "reel-4-1",
    client: "Client 4",
    clientClass: "client-4",
    code: "DfIGKZBPEyw",
    url: "https://www.instagram.com/reel/DfIGKZBPEyw/?utm_source=ig_web_copy_link&fqnt=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    type: "Educational / Problem Solver",
    category: "marketing",
    metrics: "115K+ Views",
    accent: "amber",
    title: "Problem Solver Reel 1",
    description: "Addressing common customer pain points with direct, entertaining solutions that position the brand as an authority."
  },
  {
    id: "reel-4-2",
    client: "Client 4",
    clientClass: "client-4",
    code: "DejpRIYE6AQ",
    url: "https://www.instagram.com/reel/DejpRIYE6AQ/?utm_source=ig_web_copy_link&jplx=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    type: "Transformational Showcase",
    category: "marketing",
    metrics: "135K+ Views",
    accent: "amber",
    title: "Before & After Reel 2",
    description: "Compelling visual contrast showing immediate value delivered, creating massive organic shares across WhatsApp & IG."
  },
  {
    id: "reel-4-3",
    client: "Client 4",
    clientClass: "client-4",
    code: "DeRnq71E6Qi",
    url: "https://www.instagram.com/reel/DeRnq71E6Qi/?utm_source=ig_web_copy_link&hvrq=MzRlODBiNWFlZA==&avpt=MzRlODBiNWFlZA==",
    type: "Promotional Call-To-Action",
    category: "marketing",
    metrics: "88K+ Views",
    accent: "amber",
    title: "Flash Deal & Event Reel 3",
    description: "Time-limited promotional video with bold text overlays driving click-throughs to website and WhatsApp."
  },

  // Client 5 (4 Reels)
  {
    id: "reel-5-1",
    client: "Client 5",
    clientClass: "client-5",
    code: "DYTn4c5PEs7",
    url: "https://www.instagram.com/reel/DYTn4c5PEs7/?gwpx=ZDF4Y3A1bXFxY3l0",
    type: "Sensory & Visual Craft",
    category: "marketing",
    metrics: "185K+ Views",
    accent: "emerald",
    title: "Cinematic Atmosphere Reel 1",
    description: "Crisp lighting, macro lens perspectives, and ASMR-grade audio design that elevates product desirability."
  },
  {
    id: "reel-5-2",
    client: "Client 5",
    clientClass: "client-5",
    code: "DX4N10rv7Va",
    url: "https://www.instagram.com/reel/DX4N10rv7Va/?hvrq=MTVqNW9pejhsYjBlZw==",
    type: "Viral Hook Reel",
    category: "marketing",
    metrics: "155K+ Views",
    accent: "emerald",
    title: "Dynamic Product Showcase Reel 2",
    description: "High-retention storytelling and seamless visual motion designed to maximize watch time and feed saves."
  },
  {
    id: "reel-5-3",
    client: "Client 5",
    clientClass: "client-5",
    code: "DXB0cWdj7cN",
    url: "https://www.instagram.com/reel/DXB0cWdj7cN/?hvrq=MWRwanA5enk5dnp2ag==",
    type: "Lifestyle Narrative",
    category: "marketing",
    metrics: "135K+ Views",
    accent: "emerald",
    title: "Brand Atmosphere & Mood Reel 3",
    description: "Evocative lifestyle narrative paired with rhythmic sound design establishing premium brand resonance."
  },
  {
    id: "reel-5-4",
    client: "Client 5",
    clientClass: "client-5",
    code: "DfMvnuyP4y0",
    url: "https://www.instagram.com/reel/DfMvnuyP4y0/?fqnt=eTZtdjk2dGZkNXRm",
    type: "High-Conversion CTA",
    category: "marketing",
    metrics: "165K+ Views",
    accent: "emerald",
    title: "Story Hook & Conversion Reel 4",
    description: "Compelling visual hook leading into an impactful climax designed for organic shares and inbound client inquiries."
  }
];

// Combine all items for universal filter and search
const allItems = [
  ...websitesData,
  ...appsData,
  ...productsData,
  ...reelsData
];

// --------------------------------------------------------------------------
// HELPERS
// --------------------------------------------------------------------------

const WA_NUMBER = "919087786231";
const pad = (n) => String(n).padStart(2, "0");
const q = (s) => String(s).replace(/'/g, "\\'");
const domain = (url) => url.replace(/^https?:\/\//, "").replace(/^www\./, "").replace(/\/$/, "");
const waLink = (text) => `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(text)}`;

/** Swap every lowercase "i" inside [data-brand-i] for the brand i (red dot). */
function applyBrandI(root = document) {
  root.querySelectorAll("[data-brand-i]").forEach((el) => {
    const text = el.textContent;
    el.setAttribute("aria-label", text);
    el.innerHTML = text.replace(/i/g, '<span class="bi" aria-hidden="true">ı</span>');
    el.removeAttribute("data-brand-i");
  });
}

// --------------------------------------------------------------------------
// CARD TEMPLATES
// --------------------------------------------------------------------------

function renderWebsiteCard(item, index) {
  const tags = item.techStack.slice(0, 3).map((t) => `<span class="tag">${t}</span>`).join("");
  const open = `launchSiteViewer('${item.url}', '${q(item.title)}', '${item.id}')`;

  return `
    <article class="work-card" data-category="websites" data-id="${item.id}">
      <div class="work-frame">
        <div class="work-frame-bar">
          <span class="dots"><i></i><i></i><i></i></span>
          <span class="work-frame-url">${domain(item.url)}</span>
          <a href="${item.url}" target="_blank" rel="noopener" class="hover:text-white" title="Open in new tab"><i class="fa-solid fa-arrow-up-right-from-square"></i></a>
        </div>
        <div class="laptop-screen-viewport" onclick="${open}" title="Open live preview">
          <iframe src="${item.url}" class="laptop-screen-iframe" tabindex="-1" aria-hidden="true" scrolling="no" loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups" title="${item.title}"></iframe>
          <div class="work-frame-hover"><span class="btn-pill btn-solid btn-sm">open live preview <i class="fa-solid fa-expand"></i></span></div>
        </div>
      </div>

      <div class="flex flex-1 flex-col">
        <div class="mb-3 flex items-center justify-between gap-3">
          <span class="label">${pad(index + 1)} — ${item.industry}</span>
          <span class="label flex items-center gap-1.5 text-fg"><span class="live-dot"></span>live</span>
        </div>
        <h3 class="work-title" onclick="${open}">${item.title}</h3>
        <p class="mt-2 line-clamp-2 text-sm leading-relaxed text-fg/65">${item.description}</p>
        <div class="mt-4 flex flex-wrap gap-1.5">${tags}</div>
        <div class="mt-auto flex flex-wrap gap-2 pt-5">
          <a href="${item.url}" target="_blank" rel="noopener" class="btn-pill btn-solid btn-sm"><span>visit site</span><i class="fa-solid fa-arrow-right -rotate-45 text-[10px]"></i></a>
          <button onclick="${open}" class="btn-pill btn-sm"><span>preview</span></button>
          <button onclick="openModal('${item.id}')" class="btn-pill btn-sm"><span>specs</span></button>
        </div>
      </div>
    </article>
  `;
}

function renderAppCard(item, index) {
  const features = item.features.slice(0, 3).map((f) => `<li>${f}</li>`).join("");
  const tags = item.techStack.map((t) => `<span class="tag">${t}</span>`).join("");

  return `
    <article class="app-card reveal flex flex-col gap-10 rounded-3xl border border-fg/15 p-6 sm:flex-row sm:items-center md:p-10" data-category="apps" data-id="${item.id}">
      <div class="phone mx-auto sm:mx-0">
        <div class="phone-screen">
          <div class="label !text-white/80">${pad(index + 1)} / app</div>
          <div>
            <i class="${item.icon} mb-4 text-4xl"></i>
            <div class="text-2xl font-semibold leading-none tracking-[-0.04em]">${item.title}</div>
            <div class="accent-serif mt-2 text-base leading-tight text-white/85">${item.tagline}</div>
          </div>
          <div class="rounded-full bg-ink py-2 text-center text-[11px] font-medium text-white">get the app</div>
        </div>
      </div>

      <div class="flex flex-1 flex-col">
        <span class="label">${item.badge}</span>
        <h3 class="mt-3 text-4xl font-semibold leading-none tracking-[-0.04em]">${item.title}</h3>
        <p class="mt-4 text-fg/70">${item.description}</p>
        <ul class="check-list mt-6">${features}</ul>
        <div class="mt-6 flex flex-wrap gap-1.5">${tags}</div>
        <div class="mt-8 flex flex-wrap gap-3">
          <a href="${waLink(`Hi Innoaivators, I am interested in building a mobile app like ${item.title}.`)}" target="_blank" rel="noopener" class="btn-pill btn-solid"><i class="fa-brands fa-whatsapp"></i><span>request a demo</span></a>
          <button onclick="openModal('${item.id}')" class="btn-pill"><span>architecture</span></button>
        </div>
      </div>
    </article>
  `;
}

function renderProductCard(item, index) {
  const features = item.features.slice(0, 3).map((f) => `<li>${f}</li>`).join("");

  return `
    <article class="product-card reveal" data-category="products" data-id="${item.id}">
      <div class="flex items-start justify-between gap-6">
        <span class="num text-outline">${pad(index + 1)}</span>
        <div class="flex flex-col items-end gap-3">
          <span class="label text-fg">${item.badge}</span>
          <i class="${item.icon} text-2xl text-accent"></i>
        </div>
      </div>
      <h3 class="mt-8 text-3xl font-semibold leading-none tracking-[-0.04em] md:text-4xl">${item.title}</h3>
      <p class="accent-serif mt-3 text-xl text-accent">${item.tagline}</p>
      <p class="mt-4 text-fg/70">${item.description}</p>
      <ul class="check-list mt-6">${features}</ul>
      <div class="mt-8 flex flex-wrap gap-3">
        <a href="${waLink(`Hi Innoaivators, I would like a custom demonstration of ${item.title}.`)}" target="_blank" rel="noopener" class="btn-pill btn-solid"><span>book a live demo</span><i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i></a>
        <button onclick="openModal('${item.id}')" class="btn-pill"><span>specs</span></button>
      </div>
    </article>
  `;
}

function renderReelCard(item) {
  return `
    <article class="reel-card" data-category="marketing" data-client="${item.clientClass}" data-id="${item.id}">
      <div class="flex items-center justify-between px-4 py-3">
        <span class="label flex items-center gap-2 text-fg"><i class="fa-brands fa-instagram text-sm"></i>${item.client}</span>
        <span class="label text-accent">${item.metrics}</span>
      </div>

      <div class="reel-embed-container">
        <iframe src="https://www.instagram.com/reel/${item.code}/embed/" tabindex="-1" aria-hidden="true" loading="lazy" scrolling="no"
          allowtransparency="true" allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share" allowfullscreen title="${item.title}"></iframe>
        <button onclick="openReelTheater('${item.id}')" class="absolute right-3 top-3 z-20 flex items-center gap-1.5 rounded-full bg-ink/90 px-3 py-1.5 text-white backdrop-blur transition-colors hover:bg-signal" title="Play with sound">
          <i class="fa-solid fa-volume-high text-[10px]"></i><span class="font-mono text-[10px] uppercase tracking-wider">sound on</span>
        </button>
      </div>

      <div class="flex flex-1 flex-col p-4">
        <span class="label">${item.type}</span>
        <h4 class="mt-2 text-lg font-semibold leading-tight tracking-tight">${item.title}</h4>
        <p class="mt-2 line-clamp-2 text-sm text-fg/65">${item.description}</p>
        <div class="mt-auto flex gap-2 pt-4">
          <a href="${item.url}" target="_blank" rel="noopener" class="btn-pill btn-solid btn-sm flex-1"><i class="fa-brands fa-instagram"></i><span>watch</span></a>
          <button onclick="openReelTheater('${item.id}')" class="btn-pill btn-sm"><span>theater</span></button>
        </div>
      </div>
    </article>
  `;
}

// --------------------------------------------------------------------------
// POPULATE ALL SECTIONS
// --------------------------------------------------------------------------

const WEBSITES_PREVIEW = 6;

function renderWebsites(expanded = false) {
  const container = document.getElementById("websitesContainer");
  if (!container) return;
  const list = expanded ? websitesData : websitesData.slice(0, WEBSITES_PREVIEW);
  container.innerHTML = list.map((s, i) => renderWebsiteCard(s, i)).join("");
  const more = document.getElementById("websitesMore");
  if (more) more.parentElement.style.display = expanded ? "none" : "";
  initLaptopScreenScalers();
  setTimeout(updateLaptopScales, 150);
  setTimeout(updateLaptopScales, 500);
}

function initPortfolio() {
  renderWebsites(false);
  const moreSites = document.getElementById("websitesMore");
  if (moreSites) moreSites.addEventListener("click", () => renderWebsites(true));

  const apps = document.getElementById("appsContainer");
  if (apps) apps.innerHTML = appsData.map((a, i) => renderAppCard(a, i)).join("");

  const products = document.getElementById("productsContainer");
  if (products) products.innerHTML = productsData.map((p, i) => renderProductCard(p, i)).join("");

  renderReelsSection("all");
  renderClientMarquee();

  setupReelSelect();
  calculateEstimate();
  populateSiteDropdown();
}

function renderClientMarquee() {
  const names = [...websitesData.map((s) => s.title), "Connectzy"];
  const html = names
    .map((n) => `<span class="display whitespace-nowrap px-6 text-5xl md:text-7xl">${n.toLowerCase()}</span><span class="h-3 w-3 shrink-0 rounded-full bg-white md:h-4 md:w-4"></span>`)
    .join("");
  ["clientMarquee", "clientMarquee2"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = html;
  });
}

// --------------------------------------------------------------------------
// HERO TERMINAL: a looping "deploy log" of real client domains
// --------------------------------------------------------------------------

function initTerminal() {
  const body = document.getElementById("terminalBody");
  if (!body) return;

  const sites = websitesData.map((s) => domain(s.url));
  const maxLines = 7;
  let lines = [];
  let i = 0;

  const render = (typing = "") => {
    body.innerHTML = lines.join("<br>") + (lines.length ? "<br>" : "") + `<span class="red">$</span> ${typing}<span class="caret"></span>`;
  };

  const typeCommand = (cmd, done) => {
    let c = 0;
    const tick = () => {
      render(cmd.slice(0, c));
      if (c++ < cmd.length) setTimeout(tick, 38);
      else setTimeout(done, 260);
    };
    tick();
  };

  const step = () => {
    const site = sites[i % sites.length];
    typeCommand(`deploy ${site}`, () => {
      lines.push(`<span class="red">$</span> deploy ${site}`);
      lines.push(`<span class="dim">  build · test · ship</span> <span class="ok">✓ live</span>`);
      while (lines.length > maxLines) lines.shift();
      render();
      i++;
      setTimeout(step, 900);
    });
  };

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    lines = sites.slice(0, 3).flatMap((s) => [`<span class="red">$</span> deploy ${s}`, `<span class="dim">  build · test · ship</span> <span class="ok">✓ live</span>`]);
    render();
    return;
  }
  step();
}

// --------------------------------------------------------------------------
// LAPTOP SCREEN SCALER (renders each site at 1280px, scaled to the card)
// --------------------------------------------------------------------------

let laptopScreenResizeObserver = null;

function updateLaptopScales() {
  document.querySelectorAll(".laptop-screen-viewport").forEach((vp) => {
    const w = vp.offsetWidth;
    const h = vp.offsetHeight || 205;
    if (w <= 0) return;
    const scale = w / 1280;
    const iframe = vp.querySelector("iframe");
    if (!iframe) return;
    iframe.style.width = "1280px";
    iframe.style.height = `${Math.ceil(h / scale)}px`;
    iframe.style.transform = `scale(${scale})`;
    vp.style.setProperty("--laptop-scale", scale);
  });
}

function initLaptopScreenScalers() {
  updateLaptopScales();
  if (typeof ResizeObserver !== "undefined") {
    if (laptopScreenResizeObserver) laptopScreenResizeObserver.disconnect();
    laptopScreenResizeObserver = new ResizeObserver(() => requestAnimationFrame(updateLaptopScales));
    document.querySelectorAll(".laptop-screen-viewport").forEach((vp) => laptopScreenResizeObserver.observe(vp));
  }
  if (!window.__scalerResize) {
    window.__scalerResize = true;
    window.addEventListener("resize", () => requestAnimationFrame(updateLaptopScales));
  }
}

// --------------------------------------------------------------------------
// REELS SECTION
// --------------------------------------------------------------------------

const REELS_PREVIEW = 8;
let reelsExpanded = false;

function renderReelsSection(clientFilter = "all") {
  const container = document.getElementById("reelsContainer");
  if (!container) return;
  const all = clientFilter === "all";
  let list = all ? reelsData : reelsData.filter((r) => r.clientClass === clientFilter);
  if (all && !reelsExpanded) list = list.slice(0, REELS_PREVIEW);
  container.innerHTML = list.map(renderReelCard).join("");
  const more = document.getElementById("reelsMore");
  if (more) more.parentElement.style.display = all && !reelsExpanded ? "" : "none";
}

function setupReelSelect() {
  const select = document.getElementById("reelClientSelect");
  if (select) select.addEventListener("change", (e) => renderReelsSection(e.target.value));
  const more = document.getElementById("reelsMore");
  if (more) more.addEventListener("click", () => {
    reelsExpanded = true;
    renderReelsSection(select ? select.value : "all");
  });
}

// --------------------------------------------------------------------------
// SPEC MODAL
// --------------------------------------------------------------------------

function openModal(id) {
  const item = allItems.find((i) => i.id === id);
  if (!item) return;

  const modal = document.getElementById("projectModal");
  const content = document.getElementById("modalContent");
  const list = (title, items) => `
    <div class="mt-8">
      <div class="label mb-2">${title}</div>
      <ul class="check-list">${items.map((x) => `<li>${x}</li>`).join("")}</ul>
    </div>`;

  content.innerHTML = `
    <span class="label text-accent">${item.category} · ${item.badge || "project"}</span>
    <h2 class="mt-4 pr-12 text-4xl font-semibold leading-none tracking-[-0.04em] sm:text-5xl">${item.title}</h2>
    <p class="accent-serif mt-3 text-xl text-fg/70">${item.tagline || ""}</p>

    <div class="mt-8 border-t border-fg/15 pt-6">
      <div class="label mb-2">overview</div>
      <p class="text-fg/80">${item.description}</p>
    </div>

    ${item.techStack ? `
      <div class="mt-8">
        <div class="label mb-3">stack</div>
        <div class="flex flex-wrap gap-2">${item.techStack.map((t) => `<span class="tag !text-xs">${t}</span>`).join("")}</div>
      </div>` : ""}
    ${item.features ? list("capabilities", item.features) : ""}
    ${item.highlights ? list("highlights", item.highlights) : ""}

    <div class="mt-10 flex flex-wrap gap-3 border-t border-fg/15 pt-6">
      ${item.url ? `<a href="${item.url}" target="_blank" rel="noopener" class="btn-pill btn-solid"><span>visit live site</span><i class="fa-solid fa-arrow-right -rotate-45 text-xs"></i></a>` : ""}
      <a href="${waLink(`Hi Innoaivators Technologies, I am interested in a solution similar to ${item.title}.`)}" target="_blank" rel="noopener" class="btn-pill"><i class="fa-brands fa-whatsapp"></i><span>ask about something similar</span></a>
    </div>
  `;

  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("projectModal");
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
}

// --------------------------------------------------------------------------
// LIVE SITE SIMULATOR
// --------------------------------------------------------------------------

let currentViewerUrl = "";

function launchSiteViewer(url, title, id) {
  currentViewerUrl = url;

  const modal = document.getElementById("siteViewerModal");
  const iframe = document.getElementById("siteViewerIframe");
  const loader = document.getElementById("siteViewerLoader");
  const select = document.getElementById("siteViewerSelect");

  document.getElementById("siteViewerTitle").textContent = title;
  document.getElementById("siteViewerAddressText").textContent = url;
  document.getElementById("siteViewerExternalLink").href = url;
  document.getElementById("siteViewerLoaderText").textContent = `connecting to ${domain(url)}`;
  if (select && id) select.value = id;

  if (loader) {
    loader.style.display = "flex";
    loader.style.opacity = "1";
  }
  if (iframe) iframe.src = url;
  if (modal) modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function handleIframeLoaded() {
  const loader = document.getElementById("siteViewerLoader");
  if (!loader) return;
  loader.style.opacity = "0";
  setTimeout(() => (loader.style.display = "none"), 250);
}

function closeSiteViewer() {
  const modal = document.getElementById("siteViewerModal");
  const iframe = document.getElementById("siteViewerIframe");
  if (iframe) iframe.src = "about:blank";
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
}

function reloadSiteViewer() {
  const iframe = document.getElementById("siteViewerIframe");
  const loader = document.getElementById("siteViewerLoader");
  if (loader) {
    loader.style.display = "flex";
    loader.style.opacity = "1";
  }
  if (iframe && currentViewerUrl) iframe.src = currentViewerUrl;
}

function toggleFullscreenSimulator() {
  const modal = document.getElementById("siteViewerModal");
  if (!document.fullscreenElement) {
    if (modal && modal.requestFullscreen) modal.requestFullscreen().catch(() => {});
  } else {
    document.exitFullscreen();
  }
}

function setViewerDevice(mode) {
  const iframe = document.getElementById("siteViewerIframe");
  if (!iframe) return;
  iframe.classList.remove("viewport-desktop", "viewport-tablet", "viewport-mobile");
  iframe.classList.add(`viewport-${mode}`);
  ["desktop", "tablet", "mobile"].forEach((m) => {
    const btn = document.getElementById(`devBtn-${m}`);
    if (btn) btn.classList.toggle("active-device", m === mode);
  });
}

function switchSiteFromDropdown(id) {
  const site = websitesData.find((s) => s.id === id);
  if (site) launchSiteViewer(site.url, site.title, site.id);
}

function populateSiteDropdown() {
  const select = document.getElementById("siteViewerSelect");
  if (select) select.innerHTML = websitesData.map((s) => `<option value="${s.id}">${s.title}</option>`).join("");
}

// --------------------------------------------------------------------------
// REEL THEATER
// --------------------------------------------------------------------------

let currentTheaterIndex = 0;

function openReelTheater(reelId) {
  const index = reelsData.findIndex((r) => r.id === reelId);
  if (index !== -1) currentTheaterIndex = index;
  loadTheaterReel();
  const modal = document.getElementById("reelTheaterModal");
  if (modal) modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";
}

function loadTheaterReel() {
  const reel = reelsData[currentTheaterIndex];
  if (!reel) return;

  const loader = document.getElementById("reelLoader");
  if (loader) {
    loader.style.display = "flex";
    loader.style.opacity = "1";
  }

  document.getElementById("theaterClientBadge").textContent = `${reel.client} campaign`;
  document.getElementById("theaterReelCounter").textContent = `${pad(currentTheaterIndex + 1)} / ${pad(reelsData.length)}`;
  document.getElementById("theaterReelTitle").textContent = reel.title;
  document.getElementById("theaterReelMetrics").textContent = `${reel.type} · ${reel.metrics}`;
  document.getElementById("theaterReelDesc").textContent = reel.description;
  document.getElementById("theaterDirectLink").href = reel.url;
  document.getElementById("reelTheaterIframe").src = `https://www.instagram.com/reel/${reel.code}/embed/`;
}

function handleReelLoaded() {
  const loader = document.getElementById("reelLoader");
  if (!loader) return;
  loader.style.opacity = "0";
  setTimeout(() => (loader.style.display = "none"), 250);
}

function nextTheaterReel() {
  currentTheaterIndex = (currentTheaterIndex + 1) % reelsData.length;
  loadTheaterReel();
}

function prevTheaterReel() {
  currentTheaterIndex = (currentTheaterIndex - 1 + reelsData.length) % reelsData.length;
  loadTheaterReel();
}

function closeReelTheater() {
  const modal = document.getElementById("reelTheaterModal");
  const iframe = document.getElementById("reelTheaterIframe");
  if (iframe) iframe.src = "about:blank";
  if (modal) modal.classList.add("hidden");
  document.body.style.overflow = "";
}

// Close modals on backdrop click / Escape
window.addEventListener("click", (e) => {
  if (e.target.id === "projectModal") closeModal();
  if (e.target.id === "siteViewerModal") closeSiteViewer();
  if (e.target.id === "reelTheaterModal") closeReelTheater();
});

window.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  closeModal();
  closeSiteViewer();
  closeReelTheater();
  toggleMobileMenu(false);
});

// --------------------------------------------------------------------------
// ESTIMATOR → WHATSAPP
// --------------------------------------------------------------------------

function getEstimatorSelection() {
  const solutionType = document.querySelector('input[name="solutionType"]:checked')?.value || "Custom Website";
  const addons = [...document.querySelectorAll('input[name="addons"]:checked')].map((cb) => cb.value);
  return { solutionType, addons };
}

function calculateEstimate() {
  const { solutionType, addons } = getEstimatorSelection();

  let timeline = "2 - 3 Weeks";
  if (solutionType === "Mobile Application") timeline = "4 - 6 Weeks";
  else if (solutionType === "Enterprise ERP / CRM") timeline = "6 - 8 Weeks";
  else if (solutionType === "Digital Marketing & Reels") timeline = "Ongoing monthly sprints (weekly releases)";

  if (addons.length >= 3) {
    if (solutionType.includes("Website")) timeline = "3 - 4 Weeks";
    if (solutionType.includes("App")) timeline = "6 - 8 Weeks";
  }

  const summary = document.getElementById("scopeSummaryText");
  const time = document.getElementById("scopeTimeline");
  if (summary) summary.textContent = `${solutionType}${addons.length ? ` + ${addons.join(", ")}` : " (Core Architecture)"}`;
  if (time) time.textContent = `Estimated Delivery: ${timeline}`;
}

function submitEstimate() {
  const { solutionType, addons } = getEstimatorSelection();
  let message = "Hi Innoaivators Technologies! I explored your portfolio and would like a proposal for:\n\n";
  message += `*Project Type:* ${solutionType}\n`;
  if (addons.length) message += `*Modules/Features:* ${addons.join(", ")}\n`;
  message += "\nPlease let me know your availability for a discovery call or detailed quotation.";

  showToast("Opening WhatsApp with your brief…");
  setTimeout(() => window.open(waLink(message), "_blank"), 400);
}

// --------------------------------------------------------------------------
// TOAST
// --------------------------------------------------------------------------

let toastTimer = null;

function showToast(msg) {
  const toast = document.getElementById("toast");
  const text = document.getElementById("toastMsg");
  if (!toast || !text) return;
  text.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add("hidden"), 3000);
}

// --------------------------------------------------------------------------
// HEADER, MOBILE MENU, SCROLL REVEAL
// --------------------------------------------------------------------------

function toggleMobileMenu(force) {
  const menu = document.getElementById("mobileMenu");
  const btn = document.getElementById("mobileMenuBtn");
  if (!menu || !btn) return;
  const open = typeof force === "boolean" ? force : menu.classList.contains("hidden");
  menu.classList.toggle("hidden", !open);
  btn.setAttribute("aria-expanded", String(open));
  btn.querySelector("span").textContent = open ? "close" : "menu";
  document.body.style.overflow = open ? "hidden" : "";
}

function scrollToEstimator(e) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  toggleMobileMenu(false);
  const target = document.getElementById("estimator");
  if (target) window.guardedScrollTo(target);
}
window.scrollToEstimator = scrollToEstimator;

function initHeader() {
  const header = document.getElementById("mainHeader");
  const bg = document.getElementById("headerBg");
  let last = window.scrollY;
  let raf = 0;

  const update = () => {
    raf = 0;
    const y = window.scrollY;
    const menuOpen = !document.getElementById("mobileMenu").classList.contains("hidden");
    bg.style.opacity = y > 40 ? "1" : "0";
    const wa = document.getElementById("floatWa");
    if (wa) {
      const show = y > window.innerHeight * 0.8;
      ["opacity-0", "translate-y-24", "pointer-events-none"].forEach((c) => wa.classList.toggle(c, !show));
    }
    if (!menuOpen && Math.abs(y - last) > 4) {
      header.style.transform = y > last && y > 240 ? "translateY(-100%)" : "translateY(0)";
      last = y;
    }
  };

  window.addEventListener("scroll", () => {
    if (!raf) raf = requestAnimationFrame(update);
  }, { passive: true });
}

function initReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("in"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        io.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -8% 0px" });
  items.forEach((el) => io.observe(el));
}

document.addEventListener("DOMContentLoaded", () => {
  initPortfolio();
  applyBrandI();
  initTerminal();
  initHeader();
  initReveal();

  // Smooth scroll for in-page links (also closes the mobile menu)
  document.addEventListener("click", (e) => {
    const a = e.target.closest('a[href^="#"]');
    if (!a) return;
    const id = a.getAttribute("href");
    if (!id || id === "#") return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    toggleMobileMenu(false);
    window.guardedScrollTo(target);
  });

  const menuBtn = document.getElementById("mobileMenuBtn");
  if (menuBtn) menuBtn.addEventListener("click", () => toggleMobileMenu());
});
