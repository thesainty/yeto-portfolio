/* ==========================================================================
   YETO® Dark-Mode Game-Theme Portfolio — Data, GSAP Motion & HUD Interactions
   Drop brand logo PNGs/SVGs into assets/logos/ using the filenames listed below.
   ========================================================================== */

const FEATURED_APPS = {
  "handyplay-app": {
    title: "HandyPlay Therapy Platform",
    categoryLabel: "APP DEVELOPMENT & CODING · LIVE",
    year: "2026",
    role: "Creator, UI Designer & Full-Stack Developer",
    summary:
      "Full-stack therapy center management platform and parent portal built for real-world clinical operations — scheduling, parent portal access, staff/admin workflows, and automated PDF/DOCX exports.",
    deliverables: [
      "React 19 + TypeScript + Tailwind CSS responsive web application",
      "Supabase database & Firebase integration with Netlify Functions",
      "Parent Portal, Staff/Admin workflows & automated document generation",
    ],
    liveUrl: "https://handyplaytherapy.com",
    liveLabel: "Launch handyplaytherapy.com ↗",
    logoTip: "",
  },
};

const BRAND_FACECARDS = [
  {
    id: "hesreal-equipment",
    title: "HESREAL Equipment Rental",
    category: "branding",
    categoryLabel: "Brand Systems · Heavy Equipment",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    monogram: "HE",
    accent: "#F59E0B",
    backdropImage: "assets/project-hesreal.jpg",
    logoImage: "",
    logoSlotHint: "assets/logos/hesreal.png",
    shortSub: "Catalogs · Spec Sheets · Reels",
    summary:
      "Visual direction and social content system for heavy equipment rentals serving contractors and project logistics teams in Cebu.",
    deliverables: [
      "Fleet specification sheets & rental catalogs",
      "Operator demos & equipment showcase reels",
      "Consistent Facebook & Instagram templates via Meta Business Suite",
    ],
    liveUrl: "https://www.facebook.com/hesrealequipment",
    liveLabel: "Visit Facebook Page ↗",
  },
  {
    id: "aplus-towing",
    title: "A-Plus Towing Services",
    category: "digital",
    categoryLabel: "Digital Campaigns · 24/7 Ops",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    monogram: "A+",
    accent: "#FF2A3B",
    backdropImage: "assets/project-aplus.jpg",
    logoImage: "",
    logoSlotHint: "assets/logos/aplus.png",
    shortSub: "Hotline Posters · Meta Ads · Reels",
    summary:
      "High-contrast 24/7 hotline posters, rescue spotlights, and geotargeted Meta ads built for instant roadside response.",
    deliverables: [
      "24/7 emergency hotline graphics & trust badges",
      "Roadside rescue spotlight videos",
      "Geotargeted Meta ads across Cebu & Visayas",
    ],
    liveUrl: "https://www.facebook.com/aplustowingservices",
    liveLabel: "Visit Facebook Page ↗",
  },
  {
    id: "rockmaster-dev",
    title: "Rockmaster Dev Corp",
    category: "branding",
    categoryLabel: "Brand Systems · Aggregates",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    monogram: "RM",
    accent: "#38BDF8",
    backdropImage: "assets/project-rockmaster.jpg",
    logoImage: "",
    logoSlotHint: "assets/logos/rockmaster.png",
    shortSub: "Price Charts · Infographics",
    summary:
      "Structured bulk aggregate promos, grade spec infographics, and convoy showcases for construction supply buyers.",
    deliverables: [
      "Bulk aggregate pricing charts & promos",
      "Grade specification infographics",
      "Stockpile updates & logistics photography",
    ],
    liveUrl: "https://www.facebook.com/RockmasterDevCorp",
    liveLabel: "Visit Facebook Page ↗",
  },
  {
    id: "pump-n-go",
    title: "Pump n' Go Fuel Supply",
    category: "digital",
    categoryLabel: "Digital Campaigns · Bulk Fuel",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    monogram: "PG",
    accent: "#06B6D4",
    backdropImage: "assets/project-pumpngo.jpg",
    logoImage: "",
    logoSlotHint: "assets/logos/pumpngo.png",
    shortSub: "Diesel Sheets · Delivery Banners",
    summary:
      "Direct B2B commercial diesel rate sheets, fleet fueling promos, and safety compliance visuals for transport clients.",
    deliverables: [
      "Commercial diesel price sheets & delivery notices",
      "Fleet refueling campaign graphics",
      "Scheduled multi-channel Meta publishing",
    ],
    liveUrl: "https://www.facebook.com/PumpnGoFuel",
    liveLabel: "Visit Facebook Page ↗",
  },
  {
    id: "spacedepot-ph",
    title: "SpaceDepot.ph Real Estate",
    category: "digital",
    categoryLabel: "Digital Campaigns · Warehousing",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    monogram: "SD",
    accent: "#818CF8",
    backdropImage: "assets/project-spacedepot.jpg",
    logoImage: "",
    logoSlotHint: "assets/logos/spacedepot.png",
    shortSub: "Listings · Site Tours · Maps",
    summary:
      "Commercial warehouse leasing listings, property walkthrough videos, site maps, and tenant acquisition campaigns.",
    deliverables: [
      "Warehouse listing graphics & lease decks",
      "Site tour videos & location maps",
      "Lead-generation Meta campaign management",
    ],
    liveUrl: "https://www.facebook.com/spacedepot.ph",
    liveLabel: "Visit Facebook Page ↗",
  },
  {
    id: "abs-hosaku",
    title: "Applied Bio-Solutions (Hosaku)",
    category: "branding",
    categoryLabel: "Brand Systems · Agri-Biotech",
    year: "2015 – 2023",
    role: "Co-Founder / Sales & Marketing Head",
    monogram: "HS",
    accent: "#4ADE80",
    backdropImage: "assets/project-hosaku.jpg",
    logoImage: "",
    logoSlotHint: "assets/logos/hosaku.png",
    shortSub: "Positioning · Education · Venture",
    summary:
      "Brand positioning, farmer education materials, and nationwide dealer outreach for Hosaku microbial inoculant.",
    deliverables: [
      "Product positioning & farmer field guides",
      "Dealer pitch decks & trade collateral",
      "Sustainable agriculture brand storytelling",
    ],
    liveUrl: "https://www.facebook.com/ABSHosaku",
    liveLabel: "Visit Facebook Page ↗",
  },
];

const SERVICES = [
  {
    id: "app-dev",
    shortName: "App Dev & Code",
    tier: "TIER S // CODE",
    mastery: 92,
    pos: { x: 22, y: 21 },
    formType: "App Development & Coding",
    title: "App Development & Coding",
    desc: "Custom web apps, interactive portfolios, portals, and full-stack tools engineered from UI design to live Netlify & GitHub deployment.",
    items: ["React, TypeScript & modern JS", "Supabase, Firebase & Netlify", "Interactive UI & dashboards"],
    highlight: true,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  },
  {
    id: "brand-id",
    shortName: "Brand Identity",
    tier: "TIER S // BRAND",
    mastery: 96,
    pos: { x: 78, y: 21 },
    formType: "Brand Identity",
    title: "Brand Identity",
    desc: "Distinctive logos, vector marks, and cohesive brand systems built to hold together across single or multi-brand groups.",
    items: ["Logo & vector marks", "Visual guidelines & lockups", "Multi-brand consistency"],
    highlight: false,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  },
  {
    id: "graphic-design",
    shortName: "Graphic Design",
    tier: "TIER A // VISUAL",
    mastery: 97,
    pos: { x: 16, y: 52 },
    formType: "Graphic Design",
    title: "Graphic Design",
    desc: "High-hierarchy social graphics, catalogs, pitch decks, price sheets, and crisp photo editing & restoration.",
    items: ["Banners, flyers & price sheets", "Catalogs & pitch decks", "Photo editing & restoration"],
    highlight: false,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`,
  },
  {
    id: "meta-campaigns",
    shortName: "Meta Campaigns",
    tier: "TIER S // GROWTH",
    mastery: 95,
    pos: { x: 84, y: 52 },
    formType: "Digital Campaigns",
    title: "Digital Campaigns & Meta",
    desc: "Full-cycle Meta Business Suite command: multi-page calendars, boosted ads, geotargeting, inbox triage, and weekly insights.",
    items: ["Campaign concepts & hooks", "Meta Ads & boosting", "Multi-page analytics"],
    highlight: false,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  },
  {
    id: "video-ai",
    shortName: "Video & AI",
    tier: "TIER A // MOTION",
    mastery: 94,
    pos: { x: 24, y: 82 },
    formType: "Video & AI Visuals",
    title: "Video & AI Visuals",
    desc: "Short-form CapCut reels, on-site equipment & property photography, and prompt-engineered AI concept visuals.",
    items: ["Short-form reels & demos", "Commercial photography", "AI-assisted concept renders"],
    highlight: false,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
  },
  {
    id: "web-hosting",
    shortName: "Web & Hosting",
    tier: "TIER A // WEB",
    mastery: 91,
    pos: { x: 76, y: 82 },
    formType: "App Development & Coding",
    title: "Web Design & Hosting",
    desc: "Fast, mobile-ready landing pages, domain routing, DNS setup, and continuous deployment workflows on Netlify & GitHub.",
    items: ["Responsive UI/UX design", "Netlify, GitHub & DNS setup", "Speed & mobile optimization"],
    highlight: false,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  },
];

const EXPERIENCE = [
  {
    role: "Creative Communications Staff",
    org: "HESREAL Group of Companies (5-Brand Group)",
    period: "Sep 2025 – Present",
    summary:
      "Lead multi-brand content production across five industries: social graphics, CapCut reels, campaign concepts, photography, AI visuals, and Meta Business Suite operations.",
    earlier: false,
  },
  {
    role: "S4/HANA SAP Migration Project",
    org: "Aboitiz GMR MEGAWIDE Cebu Airport Corp.",
    period: "May 2024 – Aug 2024",
    summary:
      "Supported data validation, legacy record auditing, and workflow coordination for Cebu International Airport's enterprise SAP transition.",
    earlier: false,
  },
  {
    role: "Co-Founder / Sales & Marketing Head",
    org: "Applied Bio-Solutions Philippines Inc. (Hosaku)",
    period: "May 2015 – 2023",
    summary:
      "Led brand positioning, farmer education, and nationwide distributor partnerships for Hosaku microbial inoculant.",
    earlier: false,
  },
  {
    role: "Business Development Manager",
    org: "PHILAM Life (AIA Group)",
    period: "Sep 2011 – May 2014",
    summary:
      "Handled corporate consultative sales, group benefits presentations, executive consultations, and client retention.",
    earlier: false,
  },
  {
    role: "Admin / HR Officer",
    org: "Global Connect eSolutions",
    period: "Nov 2007 – May 2008",
    summary: "Managed recruitment screening, onboarding, 201 file records, and shift tracking.",
    earlier: true,
  },
  {
    role: "Admin Staff",
    org: "Visayan Electric Company (VECO)",
    period: "Mar 2003 – Jan 2006",
    summary: "Customer account record updates, corporate correspondence, and departmental records.",
    earlier: true,
  },
  {
    role: "Personnel Staff / Payroll Assistant",
    org: "Arn Builders Contractor",
    period: "Mar 2001 – Sep 2002",
    summary: "Construction timekeeping, DTR computation, and statutory compliance.",
    earlier: true,
  },
  {
    role: "Junior Sales",
    org: "Coca-Cola Products Distributor",
    period: "Oct 1999 – Jan 2001",
    summary: "Territory route visits, merchandising, stock checks, and retail account growth.",
    earlier: true,
  },
];

/* ==========================================================================
   Optional Web Audio Game HUD SFX (Muted by default, toggle in navbar)
   ========================================================================== */

let sfxEnabled = false;
let audioCtx = null;

function playHudBlip(freq = 640, duration = 0.055, type = "triangle") {
  if (!sfxEnabled) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch {
    // Ignore audio context restrictions
  }
}

/* ==========================================================================
   Init
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderFacecards("all");
  renderServices();
  renderExperience();
  initFilters();
  initMobileMenu();
  initEarlierRolesToggle();
  initDialog();
  initCopyEmail();
  initContactForm();
  initSfxToggle();
  initHudCanvas();
  initDosTerminal();
  initJavaShowcaseAnimation();
  initHosakuMicrobeAnimation();
  initThemeSwitcher();
  initHudMinimap();
  initCardTiltAndMagnetics();
  initCommandPalette();
  initMissionPresets();
  initLogoKeycapAnimation();
  initAboutLoadoutFeatures();
  initMobileDockSync();
  initCrtPreloader();
  initHudCursor();
  initBeforeAfterSlider();
  initEndorsementsCarousel();
  initOverdriveEasterEgg();
  initScrollVelocityAndParallax();
  initPowerFeatures11To20();
  initGsapAnimations();
});

let toastTimer = null;
function showHudToast(message) {
  const toast = document.getElementById("hud-toast");
  if (!toast) return;
  toast.textContent = message;
  toast.hidden = false;
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.hidden = true;
  }, 2400);
}

function initMobileDockSync() {
  const dockItems = document.querySelectorAll("#mobile-dock .dock-item");
  if (!dockItems.length) return;
  const targets = ["work", "services", "about", "contact"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const sync = () => {
    let active = "work";
    for (const sec of targets) {
      if (sec.getBoundingClientRect().top <= window.innerHeight * 0.45) {
        active = sec.id;
      }
    }
    dockItems.forEach((item) => item.classList.toggle("is-active", item.dataset.dock === active));
  };

  window.addEventListener("scroll", sync, { passive: true });
  sync();
}

function renderFacecards(filter) {
  const grid = document.getElementById("facecard-grid");
  if (!grid) return;

  const list =
    filter === "all"
      ? BRAND_FACECARDS
      : BRAND_FACECARDS.filter((item) => item.category === filter);

  grid.innerHTML = "";

  list.forEach((brand) => {
    const card = document.createElement("article");
    const isSlot = brand.category === "template";
    card.className = `facecard${isSlot ? " is-slot" : ""}`;
    card.dataset.projectId = brand.id;
    card.style.setProperty("--brand-accent", brand.accent || "#5C8DFF");
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Inspect ${brand.title}`);

    const bgHtml = brand.backdropImage
      ? `<div class="facecard-bg" aria-hidden="true"><img src="${brand.backdropImage}" alt="" loading="lazy" /></div>`
      : "";

    const logoHtml = brand.logoImage
      ? `
        <img
          src="${brand.logoImage}"
          alt="${brand.title} logo"
          class="facecard-logo-img"
        />
      `
      : `
        <span class="facecard-monogram">${brand.monogram}</span>
        <span class="facecard-logo-hint">${isSlot ? "ADD LOGO" : "LOGO SLOT"}</span>
      `;

    card.innerHTML = `
      ${bgHtml}
      <span class="facecard-sheen" aria-hidden="true"></span>
      <div class="facecard-logo-box">${logoHtml}</div>
      <div class="facecard-info">
        <span class="facecard-cat">
          <span class="brand-led" aria-hidden="true"></span>
          <span>${brand.categoryLabel}</span>
        </span>
        <h4 class="facecard-title">${brand.title}</h4>
        <p class="facecard-sub">${brand.shortSub}</p>
      </div>
      <span class="facecard-arrow" aria-hidden="true">↗</span>
    `;

    card.addEventListener("mouseenter", () => playHudBlip(540, 0.035));
    grid.appendChild(card);
  });
}

function renderServices() {
  const nodesWrap = document.getElementById("constellation-nodes");
  const svg = document.getElementById("constellation-svg");
  const inspector = document.getElementById("skill-inspector");
  const countEl = document.getElementById("loadout-count");
  const chipsEl = document.getElementById("loadout-chips");
  const deployBtn = document.getElementById("deploy-loadout-btn");
  if (!nodesWrap || !svg || !inspector) return;

  let selectedIdx = 0;
  const equipped = new Set(["app-dev"]);

  const renderSvg = () => {
    const cx = 300;
    const cy = 210;
    svg.innerHTML = SERVICES.map((s, idx) => {
      const tx = (s.pos.x / 100) * 600;
      const ty = (s.pos.y / 100) * 420;
      const isEq = equipped.has(s.id);
      const isSel = idx === selectedIdx;
      return `
        <line x1="${cx}" y1="${cy}" x2="${tx}" y2="${ty}" class="conduit-base" />
        <line x1="${cx}" y1="${cy}" x2="${tx}" y2="${ty}" class="conduit-energy${isSel ? " is-active" : ""}${isEq ? " is-equipped" : ""}" />
      `;
    }).join("");
  };

  const renderNodes = () => {
    nodesWrap.innerHTML = SERVICES.map((s, idx) => {
      const isEq = equipped.has(s.id);
      const isSel = idx === selectedIdx;
      return `
        <button
          type="button"
          class="skill-node${isSel ? " is-selected" : ""}${isEq ? " is-equipped" : ""}"
          style="--nx: ${s.pos.x}%; --ny: ${s.pos.y}%;"
          data-skill-idx="${idx}"
          aria-pressed="${isSel}"
        >
          <span class="node-check" aria-hidden="true">✓</span>
          <span class="node-icon-ring" aria-hidden="true">${s.icon}</span>
          <span class="node-name">${s.shortName}</span>
        </button>
      `;
    }).join("");
  };

  const renderInspector = () => {
    const s = SERVICES[selectedIdx];
    const isEq = equipped.has(s.id);
    inspector.innerHTML = `
      <div>
        <div class="inspector-top">
          <div class="inspector-icon" aria-hidden="true">${s.icon}</div>
          <span class="inspector-tier">${s.tier}</span>
        </div>
        <h3 class="inspector-title">${s.title}</h3>
        <p class="inspector-desc">${s.desc}</p>
        <div class="inspector-mastery">
          <div class="mastery-top">
            <span>SKILL MASTERY</span>
            <span>${s.mastery}%</span>
          </div>
          <div class="mastery-track">
            <div class="mastery-fill" style="width: ${s.mastery}%"></div>
          </div>
        </div>
        <ul class="inspector-list">
          ${s.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="inspector-actions">
        <button type="button" class="btn-hud btn-blue btn-equip${isEq ? " is-equipped" : ""}" id="toggle-equip-btn">
          ${isEq ? "✓ Equipped in Loadout" : "+ Equip Skill"}
        </button>
        <button type="button" class="btn-hud btn-ghost" id="next-skill-btn">
          Next Node →
        </button>
      </div>
    `;

    document.getElementById("toggle-equip-btn")?.addEventListener("click", () => {
      if (equipped.has(s.id)) equipped.delete(s.id);
      else equipped.add(s.id);
      playHudBlip(equipped.has(s.id) ? 880 : 520, 0.06);
      updateAll();
    });

    document.getElementById("next-skill-btn")?.addEventListener("click", () => {
      selectedIdx = (selectedIdx + 1) % SERVICES.length;
      playHudBlip(680, 0.045);
      updateAll();
    });
  };

  const renderLoadoutDock = () => {
    if (countEl) countEl.textContent = String(equipped.size);
    const estEl = document.getElementById("loadout-est");
    if (estEl) {
      const n = equipped.size;
      estEl.textContent =
        n === 0
          ? "EST. TIMELINE: SELECT SKILLS"
          : n === 1
            ? "EST. TIMELINE: SPRINT (3–5 DAYS)"
            : n <= 3
              ? "EST. TIMELINE: STUDIO BUILD (1–2 WEEKS)"
              : "EST. TIMELINE: FULL SUITE (2–4 WEEKS)";
    }
    if (!chipsEl) return;

    const list = SERVICES.filter((s) => equipped.has(s.id));
    if (!list.length) {
      chipsEl.innerHTML =
        '<span class="loadout-empty">Click any skill node and hit “+ Equip Skill” to build your custom project brief.</span>';
      return;
    }

    chipsEl.innerHTML = list
      .map((s) => `<span class="loadout-pill">✓ ${s.shortName}</span>`)
      .join("");
  };

  const updateAll = () => {
    renderSvg();
    renderNodes();
    renderInspector();
    renderLoadoutDock();
  };

  nodesWrap.addEventListener("click", (e) => {
    const node = e.target.closest(".skill-node");
    if (!node) return;
    selectedIdx = Number(node.dataset.skillIdx || 0);
    playHudBlip(740, 0.045);
    updateAll();
  });

  if (deployBtn) {
    deployBtn.addEventListener("click", () => {
      const list = SERVICES.filter((s) => equipped.has(s.id));
      const selectEl = document.getElementById("project-type");
      const msgEl = document.getElementById("sender-message");
      if (list.length && selectEl) selectEl.value = list[0].formType;
      if (msgEl) {
        const names = list.length ? list.map((s) => s.title).join(", ") : SERVICES[selectedIdx].title;
        msgEl.value = `Hi Yeto! I equipped this Mission Loadout from your Skill Tree: ${names}.\n\nHere are my project details & timeline:`;
      }
      playHudBlip(920, 0.08, "sine");
      showHudToast("✓ MISSION LOADOUT LOADED INTO CONTACT");
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => msgEl?.focus(), 600);
    });
  }

  updateAll();
}

function renderExperience() {
  const nodesEl = document.getElementById("quest-nodes");
  const stageEl = document.getElementById("quest-stage");
  const fillEl = document.getElementById("quest-rail-fill");
  const tourBtn = document.getElementById("quest-tour-btn");
  const prevBtn = document.getElementById("quest-prev-btn");
  const nextBtn = document.getElementById("quest-next-btn");
  if (!nodesEl || !stageEl) return;

  // Chronological order: 1999 (LVL 01) -> Present (LVL 08)
  const chrono = [...EXPERIENCE].reverse().map((item, idx) => {
    const shortLabels = [
      { year: "1999", short: "Coca-Cola", era: "ROUTE SALES" },
      { year: "2001", short: "Arn Builders", era: "PAYROLL & FIELD" },
      { year: "2003", short: "VECO", era: "UTILITY ADMIN" },
      { year: "2007", short: "Global Connect", era: "HR & ADMIN" },
      { year: "2011", short: "PHILAM AIA", era: "CORPORATE SALES" },
      { year: "2015", short: "Hosaku", era: "CO-FOUNDER" },
      { year: "2024", short: "Cebu Airport", era: "SAP MIGRATION" },
      { year: "2025+", short: "HESREAL 5x", era: "ACTIVE MAIN QUEST" },
    ];
    return {
      ...item,
      lvl: idx + 1,
      year: shortLabels[idx]?.year || item.period.slice(0, 4),
      short: shortLabels[idx]?.short || item.org.split(" ")[0],
      era: shortLabels[idx]?.era || "CAREER ERA",
      xp: Math.round(((idx + 1) / EXPERIENCE.length) * 100),
    };
  });

  let activeIdx = chrono.length - 1; // Start on active current role (2025+ HESREAL)
  let autoTour = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let tourTimer = null;

  const renderTrack = () => {
    const pct = (activeIdx / (chrono.length - 1)) * 100;
    if (fillEl) fillEl.style.width = `${pct}%`;

    nodesEl.innerHTML = chrono
      .map((item, idx) => {
        const isAct = idx === activeIdx;
        const isUnlocked = idx <= activeIdx;
        return `
          <button
            type="button"
            class="quest-node${isUnlocked ? " is-unlocked" : ""}${isAct ? " is-active" : ""}"
            data-quest-idx="${idx}"
            role="tab"
            aria-selected="${isAct}"
          >
            <span class="quest-dot">${String(item.lvl).padStart(2, "0")}</span>
            <span class="quest-year">${item.year}</span>
            <span class="quest-short">${item.short}</span>
          </button>
        `;
      })
      .join("");

    const cur = chrono[activeIdx];
    stageEl.innerHTML = `
      <div>
        <div class="quest-stage-top">
          <span class="quest-lvl-pill">LVL 0${cur.lvl} / 0${chrono.length}</span>
          <span class="quest-era-tag">${cur.era}</span>
        </div>
        <h4 class="quest-stage-role">${cur.role}</h4>
        <p class="quest-stage-org">${cur.org}</p>
        <p class="quest-stage-summary">${cur.summary}</p>
      </div>
      <div class="quest-xp-box">
        <div class="quest-xp-head">
          <span>CAREER XP</span>
          <span>${cur.xp === 100 ? "MAX LVL" : cur.xp + "%"}</span>
        </div>
        <div class="quest-xp-track">
          <div class="quest-xp-fill" style="width: ${cur.xp}%"></div>
        </div>
        <span class="quest-xp-period">${cur.period}</span>
      </div>
    `;
    // Retrigger subtle swap animation
    stageEl.style.animation = "none";
    void stageEl.offsetWidth;
    stageEl.style.animation = "";
  };

  const syncTourBtn = () => {
    if (tourBtn) tourBtn.textContent = autoTour ? "⏸ Pause Tour" : "▶ Auto-Tour";
  };

  const startTour = () => {
    if (tourTimer) clearInterval(tourTimer);
    tourTimer = setInterval(() => {
      if (!autoTour) return;
      activeIdx = (activeIdx + 1) % chrono.length;
      renderTrack();
    }, 4500);
  };

  nodesEl.addEventListener("click", (e) => {
    const btn = e.target.closest(".quest-node");
    if (!btn) return;
    activeIdx = Number(btn.dataset.questIdx || 0);
    autoTour = false;
    syncTourBtn();
    playHudBlip(740, 0.045);
    renderTrack();
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      activeIdx = (activeIdx - 1 + chrono.length) % chrono.length;
      autoTour = false;
      syncTourBtn();
      playHudBlip(640, 0.045);
      renderTrack();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      activeIdx = (activeIdx + 1) % chrono.length;
      autoTour = false;
      syncTourBtn();
      playHudBlip(800, 0.045);
      renderTrack();
    });
  }

  if (tourBtn) {
    tourBtn.addEventListener("click", () => {
      autoTour = !autoTour;
      syncTourBtn();
      playHudBlip(autoTour ? 860 : 540, 0.05);
    });
  }

  renderTrack();
  syncTourBtn();
  startTour();
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-pill");
  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      playHudBlip(760, 0.05);
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderFacecards(btn.dataset.filter || "all");
      initCardTiltAndMagnetics();
    });
  });
}

let synthMode = false;
let synthNodes = null;

function stopAmbientSynth() {
  if (synthNodes) {
    try {
      synthNodes.osc1.stop();
      synthNodes.osc2.stop();
      synthNodes.gain.disconnect();
    } catch {
      // Ignore
    }
    synthNodes = null;
  }
}

function startAmbientSynth() {
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    stopAmbientSynth();
    const gain = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(340, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.018, audioCtx.currentTime);

    const osc1 = audioCtx.createOscillator();
    const osc2 = audioCtx.createOscillator();
    osc1.type = "sine";
    osc2.type = "triangle";
    osc1.frequency.setValueAtTime(110, audioCtx.currentTime);
    osc2.frequency.setValueAtTime(164.81, audioCtx.currentTime);

    osc1.connect(filter);
    osc2.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    osc1.start();
    osc2.start();
    synthNodes = { osc1, osc2, gain };
  } catch {
    // Ignore audio context restrictions
  }
}

function initSfxToggle() {
  const btn = document.getElementById("sfx-toggle");
  const label = document.getElementById("sfx-label");
  if (!btn || !label) return;

  let mode = 0; // 0 = OFF, 1 = SFX ON, 2 = SYNTH+SFX
  btn.addEventListener("click", () => {
    mode = (mode + 1) % 3;
    sfxEnabled = mode >= 1;
    synthMode = mode === 2;
    btn.setAttribute("aria-pressed", String(sfxEnabled));
    btn.classList.toggle("is-synth", synthMode);

    if (mode === 0) {
      label.textContent = "SFX OFF";
      stopAmbientSynth();
      showHudToast("AUDIO MUTED");
    } else if (mode === 1) {
      label.textContent = "SFX ON";
      stopAmbientSynth();
      playHudBlip(880, 0.08, "sine");
      showHudToast("✓ HUD SFX ARMED");
    } else {
      label.textContent = "SYNTH+SFX";
      startAmbientSynth();
      playHudBlip(980, 0.08, "sine");
      showHudToast("♪ AMBIENT SYNTH + SFX LIVE");
    }
  });
}

function initMobileMenu() {
  const toggle = document.querySelector(".menu-toggle");
  const menu = document.getElementById("mobile-menu");
  if (!toggle || !menu) return;

  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open menu");
    menu.hidden = true;
  };

  toggle.addEventListener("click", () => {
    const expanded = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!expanded));
    toggle.setAttribute("aria-label", expanded ? "Open menu" : "Close menu");
    menu.hidden = expanded;
  });

  menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !menu.hidden) {
      closeMenu();
      toggle.focus();
    }
  });
}

function initEarlierRolesToggle() {
  const btn = document.getElementById("toggle-earlier-roles");
  if (!btn) return;

  btn.addEventListener("click", () => {
    playHudBlip(680, 0.05);
    const expanded = btn.getAttribute("aria-expanded") === "true";
    document.querySelectorAll('.exp-card[data-earlier="true"]').forEach((el) => {
      el.classList.toggle("is-hidden", expanded);
    });
    btn.setAttribute("aria-expanded", String(!expanded));
    btn.textContent = expanded ? "+ Show 1999 – 2008 Roles" : "− Hide Earlier Roles";
  });
}

function initDialog() {
  const dialog = document.getElementById("project-dialog");
  const closeBtn = document.getElementById("dialog-close");
  if (!dialog || !closeBtn) return;

  let lastTrigger = null;

  const openProject = (id, trigger) => {
    const project = FEATURED_APPS[id] || BRAND_FACECARDS.find((b) => b.id === id);
    if (!project) return;
    lastTrigger = trigger;
    playHudBlip(720, 0.06);

    document.getElementById("dialog-category").textContent = `${project.categoryLabel} · ${project.year}`;
    document.getElementById("dialog-title").textContent = project.title;
    document.getElementById("dialog-role").textContent = project.role;
    document.getElementById("dialog-summary").textContent = project.summary;
    document.getElementById("dialog-deliverables").innerHTML = project.deliverables
      .map((d) => `<li>${d}</li>`)
      .join("");

    const logoTipEl = document.getElementById("dialog-logo-tip");
    if (project.logoSlotHint) {
      logoTipEl.hidden = false;
      logoTipEl.textContent = `LOGO SLOT: Save your logo at "${project.logoSlotHint}" and set logoImage in app.js to display it on this facecard.`;
    } else {
      logoTipEl.hidden = true;
    }

    const actionsEl = document.getElementById("dialog-actions");
    actionsEl.innerHTML = "";

    if (project.liveUrl) {
      const liveLink = document.createElement("a");
      liveLink.className = "btn-hud btn-blue";
      liveLink.href = project.liveUrl;
      liveLink.target = "_blank";
      liveLink.rel = "noopener noreferrer";
      liveLink.textContent = project.liveLabel || "Visit Live Link ↗";
      actionsEl.appendChild(liveLink);
    }

    const inquireLink = document.createElement("a");
    inquireLink.className = "btn-hud btn-red";
    inquireLink.href = "#contact";
    inquireLink.textContent = "Discuss a Similar Project →";
    inquireLink.addEventListener("click", () => dialog.close());
    actionsEl.appendChild(inquireLink);

    dialog.showModal();
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project-id]");
    if (trigger) openProject(trigger.dataset.projectId, trigger);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      const trigger = event.target.closest(".facecard[data-project-id]");
      if (trigger) {
        event.preventDefault();
        openProject(trigger.dataset.projectId, trigger);
      }
    }
  });

  closeBtn.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  });
}

/* ==========================================================================
   GSAP 3 + ScrollTrigger (GPU-Accelerated Transforms & Opacity Only)
   ========================================================================== */

function initGsapAnimations() {
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const bars = document.querySelectorAll(".bar-fill");

  if (prefersReduced || typeof window.gsap === "undefined") {
    bars.forEach((bar) => {
      bar.style.width = `${bar.dataset.level || 90}%`;
    });
    return;
  }

  const gsap = window.gsap;
  if (window.ScrollTrigger) gsap.registerPlugin(window.ScrollTrigger);

  // Hero entrance timeline
  const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
  heroTl
    .from(".gsap-hero", {
      y: 26,
      opacity: 0,
      duration: 0.7,
      stagger: 0.08,
      clearProps: "transform",
    })
    .from(
      ".gsap-hero-visual",
      {
        x: 32,
        opacity: 0,
        scale: 0.96,
        duration: 0.85,
        clearProps: "transform",
      },
      "-=0.45"
    );

  // 60fps mouse parallax + cursor glow using gsap.quickTo()
  const terminal = document.getElementById("dos-terminal");
  const glow = document.getElementById("cursor-glow");
  if (window.innerWidth >= 900) {
    const px = terminal ? gsap.quickTo(terminal, "x", { duration: 0.45, ease: "power3" }) : null;
    const py = terminal ? gsap.quickTo(terminal, "y", { duration: 0.45, ease: "power3" }) : null;
    const gx = glow ? gsap.quickTo(glow, "x", { duration: 0.35, ease: "power2" }) : null;
    const gy = glow ? gsap.quickTo(glow, "y", { duration: 0.35, ease: "power2" }) : null;

    document.addEventListener("mousemove", (e) => {
      if (gx && gy) {
        gx(e.clientX);
        gy(e.clientY);
      }
      if (px && py) {
        px((e.clientX / window.innerWidth - 0.5) * 16);
        py((e.clientY / window.innerHeight - 0.5) * 12);
      }
    });
  }

  // Scroll-triggered reveals
  if (window.ScrollTrigger) {
    gsap.utils.toArray(".gsap-reveal").forEach((el) => {
      gsap.from(el, {
        y: 28,
        opacity: 0,
        duration: 0.65,
        ease: "power3.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: el,
          start: "top 88%",
          once: true,
        },
      });
    });

    gsap.from(".gsap-service", {
      y: 24,
      opacity: 0,
      duration: 0.55,
      stagger: 0.07,
      ease: "power3.out",
      clearProps: "transform",
      scrollTrigger: {
        trigger: "#services-grid",
        start: "top 86%",
        once: true,
      },
    });

    // Animated stat bars
    bars.forEach((bar) => {
      const target = bar.dataset.level || 90;
      gsap.to(bar, {
        width: `${target}%`,
        duration: 1.0,
        ease: "power3.out",
        scrollTrigger: {
          trigger: "#skill-bars",
          start: "top 88%",
          once: true,
        },
      });
    });
  } else {
    bars.forEach((bar) => {
      bar.style.width = `${bar.dataset.level || 90}%`;
    });
  }
}

/* ==========================================================================
   Interactive 2-Minute Looping MS-DOS Coding Terminal (6 Acts · 120s Loop)
   ========================================================================== */

function initDosTerminal() {
  const outputEl = document.getElementById("dos-output");
  const screenEl = document.getElementById("dos-screen");
  const formEl = document.getElementById("dos-form");
  const inputEl = document.getElementById("dos-input");
  const toggleBtn = document.getElementById("dos-toggle");
  const replayBtn = document.getElementById("dos-replay");
  const actEl = document.getElementById("dos-act");
  const timerEl = document.getElementById("dos-timer");
  const modeEl = document.getElementById("dos-mode");
  const vizCanvas = document.getElementById("dos-viz-canvas");
  const vizMetricEl = document.getElementById("dos-viz-metric");
  if (!outputEl || !screenEl) return;

  // Live pulse energy shared with the coding motion-graphics canvas
  let vizImpulse = 0.45;
  let activeActIndex = 0;

  const triggerVizPulse = (strength = 0.85) => {
    vizImpulse = Math.min(1.5, Math.max(vizImpulse, strength));
  };

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const LOOP_SECONDS = 120;
  let runToken = 0;
  let paused = false;
  let elapsedSec = 0;
  let timerInterval = null;

  const ACTS = [
    {
      label: "ACT 1/6 · HESREAL (2025–NOW)",
      clearBefore: true,
      lines: [
        { text: "YETO-DOS v2.6 // CAREER EXPERIENCE LOG (1999 – PRESENT)", cls: "sys", type: false, pause: 600 },
        { text: "C:\\YETO\\CAREER> load_role --active hesreal-group", cls: "cmd", type: true, speed: 40, pause: 500 },
        { text: "[ACTIVE] Creative Communications Staff · HESREAL Group", cls: "ok", type: false, pause: 500 },
        { text: "PERIOD :: Sep 2025 – Present | Cebu City, Philippines", cls: "dim", type: false, pause: 450 },
        { text: "  ▸ Directing 5 Brands: HESREAL · A-Plus · Rockmaster", cls: "sys", type: false, pause: 480 },
        { text: "    Pump n' Go Fuel Supply · SpaceDepot.ph Real Estate", cls: "sys", type: false, pause: 480 },
        { text: "  ▸ Stack: Canva Pro · CapCut · AI Visuals · Meta Suite", cls: "dim", type: false, pause: 520 },
        { text: "[STATUS] 5/5 Corporate Brand Desks Synced & Publishing", cls: "ok", type: false, pause: 2100 },
      ],
    },
    {
      label: "ACT 2/6 · CEBU AIRPORT SAP",
      clearBefore: true,
      lines: [
        { text: "C:\\YETO\\CAREER> exec sap_migration.bat --cebu-airport", cls: "cmd", type: true, speed: 40, pause: 520 },
        { text: "[PROJECT] S4/HANA SAP Migration Project (May – Aug 2024)", cls: "ok", type: false, pause: 500 },
        { text: "ORG     :: Aboitiz GMR MEGAWIDE Cebu Airport Corp.", cls: "sys", type: false, pause: 500 },
        { text: "  ▸ Enterprise data validation & legacy record auditing", cls: "dim", type: false, pause: 520 },
        { text: "  ▸ Cross-department workflow coordination for SAP cutover", cls: "dim", type: false, pause: 520 },
        { text: "Validating enterprise dataset integrity...", cls: "dim", type: false, pause: 550 },
        { text: "[████████████████████] 100% — SAP Transition Verified", cls: "ok", type: false, pause: 2100 },
      ],
    },
    {
      label: "ACT 3/6 · HOSAKU VENTURE",
      clearBefore: true,
      lines: [
        { text: "C:\\YETO\\CAREER> run venture_log.exe --hosaku", cls: "cmd", type: true, speed: 40, pause: 520 },
        { text: "[VENTURE] Co-Founder / Sales & Marketing Head (2015–2023)", cls: "ok", type: false, pause: 520 },
        { text: "ORG     :: Applied Bio-Solutions Philippines Inc. (Hosaku)", cls: "sys", type: false, pause: 500 },
        { text: "PRODUCT :: Hosaku Microbial Inoculant (Agri-Biotech)", cls: "dim", type: false, pause: 500 },
        { text: "  ▸ Nationwide dealer & agricultural co-op partnerships", cls: "dim", type: false, pause: 500 },
        { text: "  ▸ Field soil-test trials & sustainable farming education", cls: "dim", type: false, pause: 520 },
        { text: "[TROPHY UNLOCKED] ACHIEVEMENT: CO-FOUNDER", cls: "warn", type: false, pause: 2100 },
      ],
    },
    {
      label: "ACT 4/6 · PHILAM LIFE (AIA)",
      clearBefore: true,
      lines: [
        { text: "C:\\YETO\\CAREER> query corporate_sales.db --philam-aia", cls: "cmd", type: true, speed: 40, pause: 520 },
        { text: "[ROLE] Business Development Manager (Sep 2011 – May 2014)", cls: "ok", type: false, pause: 520 },
        { text: "ORG  :: PHILAM Life (AIA Group)", cls: "sys", type: false, pause: 500 },
        { text: "  ▸ Corporate consultative sales & executive presentations", cls: "dim", type: false, pause: 520 },
        { text: "  ▸ Group benefits structuring & policy client retention", cls: "dim", type: false, pause: 520 },
        { text: "[OK] Enterprise Sales & Relationship Module Loaded", cls: "ok", type: false, pause: 2100 },
      ],
    },
    {
      label: "ACT 5/6 · 1999–2008 HISTORY",
      clearBefore: true,
      lines: [
        { text: "C:\\YETO\\CAREER> dir /history 1999..2008", cls: "cmd", type: true, speed: 40, pause: 520 },
        { text: "[2007–2008] Admin / HR Officer · Global Connect eSolutions", cls: "sys", type: false, pause: 520 },
        { text: "            Recruitment, onboarding, 201 files & attendance", cls: "dim", type: false, pause: 450 },
        { text: "[2003–2006] Admin Staff · Visayan Electric Company (VECO)", cls: "sys", type: false, pause: 520 },
        { text: "            Customer account records & corporate ops", cls: "dim", type: false, pause: 450 },
        { text: "[2001–2002] Personnel / Payroll · Arn Builders Contractor", cls: "sys", type: false, pause: 520 },
        { text: "[1999–2001] Junior Sales · Coca-Cola Products Distributor", cls: "ok", type: false, pause: 2100 },
      ],
    },
    {
      label: "ACT 6/6 · EDUCATION & LOOP",
      clearBefore: true,
      lines: [
        { text: "C:\\YETO\\CAREER> compile --degree psychology --yrs 25+", cls: "cmd", type: true, speed: 40, pause: 520 },
        { text: "DEGREE :: BS in Psychology — University of San Carlos", cls: "ok", type: false, pause: 500 },
        { text: "YEARS  :: 1994 – 1999 | Behavioral & Conversion Insight", cls: "dim", type: false, pause: 500 },
        { text: "PROFILE:: Creative Production + Sales + HR + Venture Ops", cls: "sys", type: false, pause: 520 },
        { text: "INBOX  :: yeto.aberasturi@gmail.com | 0926-22-33333", cls: "ok", type: false, pause: 520 },
        { text: "Career log complete. Looping back to ACT 1...", cls: "warn", type: false, pause: 2300 },
      ],
    },
  ];

  const formatTime = (sec) => {
    const clamped = sec % LOOP_SECONDS;
    const m = String(Math.floor(clamped / 60)).padStart(2, "0");
    const s = String(clamped % 60).padStart(2, "0");
    return `${m}:${s} / 02:00`;
  };

  const updateHudStatus = () => {
    if (toggleBtn) toggleBtn.textContent = paused ? "▶ RESUME" : "⏸ PAUSE";
    if (modeEl) modeEl.textContent = paused ? "MODE: INTERACTIVE" : "LOOP: ACTIVE";
    if (timerEl) timerEl.textContent = formatTime(elapsedSec);
  };

  const startClock = () => {
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
      if (!paused) {
        elapsedSec = (elapsedSec + 1) % LOOP_SECONDS;
        if (timerEl) timerEl.textContent = formatTime(elapsedSec);
      }
    }, 1000);
  };

  const waitWhilePaused = async (token) => {
    while (paused && token === runToken) {
      await new Promise((r) => setTimeout(r, 120));
    }
  };

  const sleep = async (ms, token) => {
    const step = 60;
    let remaining = ms;
    while (remaining > 0 && token === runToken) {
      await waitWhilePaused(token);
      if (token !== runToken) return;
      const chunk = Math.min(step, remaining);
      await new Promise((r) => setTimeout(r, chunk));
      remaining -= chunk;
    }
  };

  const appendLine = (text, cls = "dim") => {
    const div = document.createElement("div");
    div.className = `dos-line ${cls}`;
    div.textContent = text;
    outputEl.appendChild(div);
    screenEl.scrollTop = screenEl.scrollHeight;
    return div;
  };

  const runLoop = async () => {
    const token = ++runToken;
    elapsedSec = 0;
    paused = false;
    updateHudStatus();
    startClock();

    if (prefersReduced) {
      outputEl.innerHTML = "";
      ACTS[0].lines.forEach((step) => appendLine(step.text, step.cls));
      return;
    }

    while (token === runToken) {
      for (let actIdx = 0; actIdx < ACTS.length; actIdx++) {
        const act = ACTS[actIdx];
        activeActIndex = actIdx;
        if (token !== runToken) return;
        await waitWhilePaused(token);
        if (token !== runToken) return;

        if (actEl) actEl.textContent = act.label;
        if (vizMetricEl) {
          const labels = [
            "HESREAL 5-BRAND DESK · 2025–NOW",
            "CEBU AIRPORT SAP · 2024",
            "HOSAKU VENTURE · 2015–2023",
            "PHILAM LIFE AIA · 2011–2014",
            "CAREER ROOTS · 1999–2008",
            "USC PSYCHOLOGY · 25+ YRS",
          ];
          vizMetricEl.textContent = labels[actIdx] || "CAREER LOG · 60 FPS";
        }
        if (act.clearBefore) outputEl.innerHTML = "";
        triggerVizPulse(1.2);

        for (const step of act.lines) {
          if (token !== runToken) return;
          await waitWhilePaused(token);
          if (token !== runToken) return;

          if (step.type) {
            const line = appendLine("", step.cls);
            for (let i = 0; i < step.text.length; i++) {
              if (token !== runToken) return;
              await waitWhilePaused(token);
              if (token !== runToken) return;
              line.textContent += step.text[i];
              screenEl.scrollTop = screenEl.scrollHeight;
              triggerVizPulse(0.75);
              if (i % 4 === 0) playHudBlip(740 + (i % 5) * 35, 0.018, "square");
              await sleep(step.speed || 32, token);
            }
          } else {
            appendLine(step.text, step.cls);
            triggerVizPulse(step.cls === "ok" || step.cls === "warn" ? 1.15 : 0.65);
          }

          if (step.pause) await sleep(step.pause, token);
        }
      }
      elapsedSec = 0;
    }
  };

  runLoop();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      paused = !paused;
      playHudBlip(paused ? 520 : 820, 0.05);
      updateHudStatus();
    });
  }

  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      playHudBlip(880, 0.06);
      runLoop();
    });
  }

  const commands = {
    help: [
      { text: "CAREER TERMINAL COMMANDS:", cls: "sys" },
      { text: "  hesreal  — 2025–Present · HESREAL Group (5 Brands)", cls: "dim" },
      { text: "  sap      — 2024 · Cebu Airport S4/HANA SAP Migration", cls: "dim" },
      { text: "  hosaku   — 2015–2023 · Co-Founder, Applied Bio-Solutions", cls: "dim" },
      { text: "  philam   — 2011–2014 · Business Development Manager, AIA", cls: "dim" },
      { text: "  earlier  — 1999–2008 · HR, VECO, Arn Builders, Coca-Cola", cls: "dim" },
      { text: "  contact  — Jump to Transmission Console", cls: "dim" },
      { text: "  resume   — Resume 2-minute career animation loop", cls: "dim" },
      { text: "  clear    — Clear screen", cls: "dim" },
    ],
    hesreal: [
      { text: "[2025–PRESENT] Creative Communications Staff — HESREAL Group", cls: "ok" },
      { text: "5 Brands: HESREAL · A-Plus · Rockmaster · Pump n' Go · SpaceDepot", cls: "sys" },
    ],
    sap: [
      { text: "[MAY–AUG 2024] S4/HANA SAP Migration Project", cls: "ok" },
      { text: "Aboitiz GMR MEGAWIDE Cebu Airport Corporation", cls: "sys" },
    ],
    hosaku: [
      { text: "[2015–2023] Co-Founder / Sales & Marketing Head — Hosaku", cls: "ok" },
      { text: "Navigating to Special Expedition...", cls: "dim" },
    ],
    philam: [
      { text: "[2011–2014] Business Development Manager — PHILAM Life (AIA)", cls: "ok" },
      { text: "Corporate consultative sales, group benefits & executive pitches", cls: "dim" },
    ],
    earlier: [
      { text: "[2007–2008] Admin / HR Officer — Global Connect eSolutions", cls: "sys" },
      { text: "[2003–2006] Admin Staff — Visayan Electric Company (VECO)", cls: "sys" },
      { text: "[2001–2002] Personnel / Payroll — Arn Builders Contractor", cls: "sys" },
      { text: "[1999–2001] Junior Sales — Coca-Cola Products Distributor", cls: "ok" },
    ],
    contact: [
      { text: "[INBOX] yeto.aberasturi@gmail.com | 0926-22-33333", cls: "ok" },
    ],
  };

  const executeCommand = (raw) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;
    playHudBlip(760, 0.05);
    triggerVizPulse(1.35);

    if (cmd === "resume" || cmd === "play") {
      paused = false;
      updateHudStatus();
      appendLine("[AUTO-LOOP RESUMED]", "ok");
      return;
    }

    // Pause auto-loop while user explores interactively
    if (!paused) {
      paused = true;
      updateHudStatus();
    }

    if (cmd === "overdrive") {
      appendLine("[EASTER EGG] OVERDRIVE MODE ENGAGED!!", "ok");
      window.triggerYetoOverdrive?.();
      window.unlockYetoTrophy?.("TERMINAL HACKER");
      return;
    }

    if (cmd === "matrix") {
      window.toggleYetoMatrix?.();
      appendLine("[VISUAL] Matrix Code-Rain toggled!", "ok");
      window.unlockYetoTrophy?.("TERMINAL HACKER");
      return;
    }

    if (cmd === "xray") {
      window.toggleYetoXray?.();
      appendLine("[DESIGN] Blueprint X-Ray Wireframe Mode toggled!", "sys");
      return;
    }

    if (cmd === "clear" || cmd === "cls") {
      outputEl.innerHTML = "";
      return;
    }

    appendLine(`C:\\YETO\\CAREER> ${raw}`, "cmd");

    if (commands[cmd]) {
      commands[cmd].forEach((l) => appendLine(l.text, l.cls));
      if (cmd === "hesreal") document.getElementById("facecard-grid")?.scrollIntoView({ behavior: "smooth" });
      if (cmd === "hosaku") document.getElementById("hosaku")?.scrollIntoView({ behavior: "smooth" });
      if (cmd === "sap" || cmd === "philam" || cmd === "earlier") {
        document.getElementById("experience-list")?.scrollIntoView({ behavior: "smooth" });
      }
      if (cmd === "contact") document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    } else {
      appendLine(`Unknown command "${raw}". Try 'help' or click a chip below.`, "warn");
    }
  };

  if (inputEl) {
    inputEl.addEventListener("focus", () => {
      if (!paused) {
        paused = true;
        updateHudStatus();
      }
    });
  }

  if (formEl && inputEl) {
    formEl.addEventListener("submit", (event) => {
      event.preventDefault();
      const val = inputEl.value.trim();
      inputEl.value = "";
      executeCommand(val);
    });
  }

  document.querySelectorAll(".dos-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      executeCommand(chip.dataset.cmd || "help");
    });
  });

  // Real-time 60fps Coding Telemetry Visualizer (Waveform + Module Bars + Orbital Radar)
  if (vizCanvas && !prefersReduced) {
    const vctx = vizCanvas.getContext("2d");
    const wavePoints = new Array(52).fill(0.3);
    const bars = new Array(10).fill(0.25);
    let angle = 0;
    let frame = 0;

    const resizeViz = () => {
      const rect = vizCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vizCanvas.width = Math.max(280, Math.floor(rect.width * dpr));
      vizCanvas.height = Math.max(84, Math.floor(rect.height * dpr));
      vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeViz();
    window.addEventListener("resize", resizeViz);

    const drawViz = () => {
      const W = vizCanvas.clientWidth || 500;
      const H = vizCanvas.clientHeight || 92;
      frame++;

      // Smoothly decay impulse
      vizImpulse = Math.max(paused ? 0.12 : 0.25, vizImpulse * 0.94);

      if (frame % 2 === 0) {
        wavePoints.shift();
        const noise =
          0.22 +
          Math.sin(frame * 0.14 + activeActIndex) * 0.12 +
          Math.random() * 0.28 * vizImpulse;
        wavePoints.push(Math.min(0.95, Math.max(0.08, noise)));
      }

      for (let i = 0; i < bars.length; i++) {
        const target =
          0.18 +
          Math.abs(Math.sin(frame * 0.08 + i * 0.7 + activeActIndex)) *
          0.55 *
          Math.min(1.2, vizImpulse + 0.25);
        bars[i] += (target - bars[i]) * 0.18;
      }

      angle += paused ? 0.008 : 0.032;

      vctx.clearRect(0, 0, W, H);

      // Subtle telemetry grid
      vctx.strokeStyle = "rgba(59, 130, 246, 0.1)";
      vctx.lineWidth = 1;
      for (let x = 24; x < W; x += 28) {
        vctx.beginPath();
        vctx.moveTo(x, 0);
        vctx.lineTo(x, H);
        vctx.stroke();
      }
      for (let y = 22; y < H; y += 22) {
        vctx.beginPath();
        vctx.moveTo(0, y);
        vctx.lineTo(W, y);
        vctx.stroke();
      }

      // 1. Left Zone: Scrolling Compiler Waveform Area Chart
      const waveW = W * 0.52;
      const stepX = waveW / (wavePoints.length - 1);

      const grad = vctx.createLinearGradient(0, 8, 0, H);
      grad.addColorStop(0, "rgba(37, 99, 255, 0.42)");
      grad.addColorStop(1, "rgba(37, 99, 255, 0.02)");

      vctx.beginPath();
      vctx.moveTo(0, H);
      wavePoints.forEach((v, idx) => {
        const x = idx * stepX;
        const y = H - 8 - v * (H - 20);
        vctx.lineTo(x, y);
      });
      vctx.lineTo(waveW, H);
      vctx.closePath();
      vctx.fillStyle = grad;
      vctx.fill();

      vctx.beginPath();
      wavePoints.forEach((v, idx) => {
        const x = idx * stepX;
        const y = H - 8 - v * (H - 20);
        if (idx === 0) vctx.moveTo(x, y);
        else vctx.lineTo(x, y);
      });
      vctx.strokeStyle = vizImpulse > 0.95 ? "#FF2A3B" : "#5C8DFF";
      vctx.lineWidth = 2;
      vctx.stroke();

      // Active cursor dot on waveform tip
      const tipY = H - 8 - wavePoints[wavePoints.length - 1] * (H - 20);
      vctx.beginPath();
      vctx.arc(waveW, tipY, 3.2, 0, Math.PI * 2);
      vctx.fillStyle = "#4ADE80";
      vctx.fill();

      // 2. Middle Zone: Animated Code-Module Bar Spectrum
      const barStart = waveW + 14;
      const barZoneW = W * 0.27;
      const barGap = 4;
      const barW = Math.max(4, (barZoneW - barGap * (bars.length - 1)) / bars.length);

      bars.forEach((val, idx) => {
        const bx = barStart + idx * (barW + barGap);
        const bh = Math.max(6, val * (H - 22));
        const by = H - 8 - bh;

        vctx.fillStyle = idx % 4 === 0 ? "rgba(255, 42, 59, 0.85)" : "rgba(37, 99, 255, 0.82)";
        vctx.fillRect(bx, by, barW, bh);

        vctx.fillStyle = "#4ADE80";
        vctx.fillRect(bx, by - 2.5, barW, 2);
      });

      // 3. Right Zone: Rotating Cyber Deployment Radar Ring
      const cx = W - Math.max(38, W * 0.1);
      const cy = H / 2;
      const r = Math.min(28, H * 0.34);

      vctx.beginPath();
      vctx.arc(cx, cy, r, 0, Math.PI * 2);
      vctx.strokeStyle = "rgba(92, 141, 255, 0.24)";
      vctx.lineWidth = 2;
      vctx.stroke();

      vctx.beginPath();
      vctx.arc(cx, cy, r, angle, angle + Math.PI * 1.15);
      vctx.strokeStyle = "#5C8DFF";
      vctx.lineWidth = 2.6;
      vctx.stroke();

      vctx.beginPath();
      vctx.arc(cx, cy, r - 6, -angle * 1.4, -angle * 1.4 + Math.PI * 0.7);
      vctx.strokeStyle = "#FF2A3B";
      vctx.lineWidth = 2;
      vctx.stroke();

      // Orbiting packet dot
      const ox = cx + Math.cos(angle * 1.8) * (r + 4);
      const oy = cy + Math.sin(angle * 1.8) * (r + 4);
      vctx.beginPath();
      vctx.arc(ox, oy, 2.6, 0, Math.PI * 2);
      vctx.fillStyle = "#4ADE80";
      vctx.fill();

      // Center % readout
      const pct = Math.min(99, Math.round(74 + vizImpulse * 18));
      vctx.fillStyle = "#F8FAFC";
      vctx.font = "700 10px 'JetBrains Mono', monospace";
      vctx.textAlign = "center";
      vctx.textBaseline = "middle";
      vctx.fillText(`${pct}%`, cx, cy);

      requestAnimationFrame(drawViz);
    };

    requestAnimationFrame(drawViz);
  }
}

/* ==========================================================================
   1-Minute Looping Java Visual Coding Animation (HandyPlay Showcase)
   ========================================================================== */

function initJavaShowcaseAnimation() {
  const linesEl = document.getElementById("java-code-lines");
  const editorBody = document.getElementById("java-editor-body");
  const timerEl = document.getElementById("java-timer");
  const msgEl = document.getElementById("java-console-msg");
  const toggleBtn = document.getElementById("java-toggle");
  const restartBtn = document.getElementById("java-restart");
  const tabs = document.querySelectorAll(".java-tab");
  const nodes = [
    document.getElementById("flow-node-0"),
    document.getElementById("flow-node-1"),
    document.getElementById("flow-node-2"),
    document.getElementById("flow-node-3"),
  ];
  if (!linesEl || !editorBody) return;

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const TOTAL_SEC = 60;
  let token = 0;
  let paused = false;
  let elapsed = 0;
  let clock = null;

  const SCENES = [
    {
      tab: 0,
      node: 0,
      status: "Compiling HandyPlayEngine.java...",
      code: [
        "// Phase 1/4: Core Therapy Platform Architecture",
        "public class HandyPlayEngine {",
        "  private final String app = \"handyplaytherapy.com\";",
        "  private final int activeModules = 4;",
        "  public void boot() {",
        "    System.out.println(\"[JAVA 21] TherapyOS Ready\");",
        "  }",
        "}",
      ],
    },
    {
      tab: 1,
      node: 1,
      status: "javac SessionScheduler.java -> Bytecode OK",
      code: [
        "// Phase 2/4: Real-Time Therapy Slot Scheduler",
        "public record TherapySlot(String therapist, String time) {}",
        "public class SessionScheduler {",
        "  public List<TherapySlot> syncCalendar(String clinic) {",
        "    return Slots.stream().filter(s -> s.isOpen()).toList();",
        "  }",
        "}",
      ],
    },
    {
      tab: 2,
      node: 2,
      status: "JVM 21 Runtime -> ParentPortalService LIVE",
      code: [
        "// Phase 3/4: Live Parent Portal Progress API",
        "@Service",
        "public class ParentPortalService {",
        "  public ProgressDTO publishUpdate(String childId) {",
        "    return ProgressDTO.ok(childId, \"Session Complete\");",
        "  }",
        "}",
      ],
    },
    {
      tab: 3,
      node: 3,
      status: "BUILD SUCCESS -> handyplaytherapy.com [200 OK]",
      code: [
        "// Phase 4/4: Automated PDF & DOCX Clinical Reports",
        "public class ReportExporter {",
        "  public byte[] exportClinicalReport(String sessionId) {",
        "    return DocBuilder.create(sessionId).toPdfAndDocx();",
        "  }",
        "}",
        "// Loop complete — restarting 1-minute Java cycle...",
      ],
    },
  ];

  const highlightJava = (line) => {
    const esc = line
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    if (esc.trim().startsWith("//")) return `<span class="j-com">${esc}</span>`;
    return esc
      .replace(/(".*?")/g, '<span class="j-str">$1</span>')
      .replace(/(@\w+)/g, '<span class="j-ann">$1</span>')
      .replace(
        /\b(public|private|final|class|record|void|return|int|byte)\b/g,
        '<span class="j-kw">$1</span>'
      )
      .replace(
        /\b(String|List|System|HandyPlayEngine|TherapySlot|SessionScheduler|ParentPortalService|ProgressDTO|ReportExporter|DocBuilder|Slots)\b/g,
        '<span class="j-type">$1</span>'
      );
  };

  const fmt = (s) => `00:${String(s % TOTAL_SEC).padStart(2, "0")} / 01:00`;

  const setActiveTab = (idx) => {
    tabs.forEach((t, i) => t.classList.toggle("is-active", i === idx));
  };

  const setActiveNode = (idx) => {
    nodes.forEach((n, i) => {
      if (n) n.classList.toggle("is-active", i <= idx);
    });
  };

  const waitPause = async (t) => {
    while (paused && t === token) await new Promise((r) => setTimeout(r, 120));
  };

  const sleep = async (ms, t) => {
    let rem = ms;
    while (rem > 0 && t === token) {
      await waitPause(t);
      if (t !== token) return;
      const chunk = Math.min(60, rem);
      await new Promise((r) => setTimeout(r, chunk));
      rem -= chunk;
    }
  };

  const startLoop = async () => {
    const t = ++token;
    elapsed = 0;
    paused = false;
    if (toggleBtn) toggleBtn.textContent = "⏸";
    if (timerEl) timerEl.textContent = fmt(0);

    if (clock) clearInterval(clock);
    clock = setInterval(() => {
      if (!paused) {
        elapsed = (elapsed + 1) % TOTAL_SEC;
        if (timerEl) timerEl.textContent = fmt(elapsed);
      }
    }, 1000);

    if (prefersReduced) {
      linesEl.innerHTML = SCENES[0].code
        .map(
          (l, i) =>
            `<div class="java-line"><span class="java-ln">${String(i + 1).padStart(2, "0")}</span><span class="java-code">${highlightJava(l)}</span></div>`
        )
        .join("");
      return;
    }

    while (t === token) {
      for (const scene of SCENES) {
        if (t !== token) return;
        await waitPause(t);
        if (t !== token) return;

        setActiveTab(scene.tab);
        setActiveNode(scene.node);
        if (msgEl) msgEl.textContent = scene.status;
        linesEl.innerHTML = "";

        for (let lineIdx = 0; lineIdx < scene.code.length; lineIdx++) {
          const rawLine = scene.code[lineIdx];
          const row = document.createElement("div");
          row.className = "java-line";
          row.innerHTML = `<span class="java-ln">${String(lineIdx + 1).padStart(2, "0")}</span><span class="java-code"></span>`;
          linesEl.appendChild(row);
          const codeSpan = row.querySelector(".java-code");

          for (let c = 1; c <= rawLine.length; c++) {
            if (t !== token) return;
            await waitPause(t);
            if (t !== token) return;
            const partial = rawLine.slice(0, c);
            codeSpan.innerHTML = `${highlightJava(partial)}<span class="java-caret"></span>`;
            editorBody.scrollTop = editorBody.scrollHeight;
            await sleep(32, t);
          }

          codeSpan.innerHTML = highlightJava(rawLine);
          await sleep(220, t);
        }

        // Hold completed Java file briefly before transitioning to next phase
        await sleep(3400, t);
      }
      elapsed = 0;
    }
  };

  startLoop();

  if (toggleBtn) {
    toggleBtn.addEventListener("click", () => {
      paused = !paused;
      toggleBtn.textContent = paused ? "▶" : "⏸";
      playHudBlip(paused ? 520 : 800, 0.05);
    });
  }

  if (restartBtn) {
    restartBtn.addEventListener("click", () => {
      playHudBlip(880, 0.05);
      startLoop();
    });
  }
}

/* ==========================================================================
   Hosaku Agri-Biotech: Live Soil Microbiology & Sprout Bio-Scope Canvas
   ========================================================================== */

function initHosakuMicrobeAnimation() {
  const canvas = document.getElementById("hosaku-microbe-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  let W = 300;
  let H = 168;
  let t = 0;
  let pointer = { x: -100, y: -100, active: false };

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(240, rect.width || 300);
    H = Math.max(150, rect.height || 168);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  // Beneficial microbes (bacilli rods + nitrogen-fixing cocci)
  const microbes = Array.from({ length: 22 }, (_, i) => ({
    x: Math.random() * W,
    y: H * 0.44 + Math.random() * (H * 0.52),
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.35,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.025,
    rod: i % 2 === 0,
    size: 4 + Math.random() * 4.5,
    phase: Math.random() * Math.PI * 2,
  }));

  // Rising bio-nutrient sparks absorbed by roots
  const nutrients = Array.from({ length: 14 }, () => ({
    x: W * 0.25 + Math.random() * (W * 0.5),
    y: H * 0.55 + Math.random() * (H * 0.45),
    speed: 0.35 + Math.random() * 0.5,
    r: 1.4 + Math.random() * 1.4,
  }));

  canvas.addEventListener("mousemove", (e) => {
    const rect = canvas.getBoundingClientRect();
    pointer.x = e.clientX - rect.left;
    pointer.y = e.clientY - rect.top;
    pointer.active = true;
  });

  canvas.addEventListener("mouseleave", () => {
    pointer.active = false;
  });

  const drawFrame = () => {
    t += 0.028;
    const soilY = H * 0.45;
    const cx = W * 0.5;

    ctx.clearRect(0, 0, W, H);

    // Subtle soil horizon gradient
    const soilGrad = ctx.createLinearGradient(0, soilY, 0, H);
    soilGrad.addColorStop(0, "rgba(16, 60, 38, 0.55)");
    soilGrad.addColorStop(1, "rgba(5, 18, 12, 0.92)");
    ctx.fillStyle = soilGrad;
    ctx.fillRect(0, soilY, W, H - soilY);

    // Glowing soil surface line
    ctx.beginPath();
    ctx.moveTo(0, soilY);
    ctx.lineTo(W, soilY);
    ctx.strokeStyle = "rgba(74, 222, 128, 0.35)";
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Living root network below soil
    const roots = [
      [cx, soilY, cx - 22, soilY + 26, cx - 44, soilY + 54],
      [cx, soilY, cx - 8, soilY + 34, cx - 18, soilY + 68],
      [cx, soilY, cx + 10, soilY + 32, cx + 22, soilY + 66],
      [cx, soilY, cx + 26, soilY + 24, cx + 48, soilY + 52],
    ];
    roots.forEach(([x0, y0, x1, y1, x2, y2], idx) => {
      const sway = Math.sin(t * 0.9 + idx) * 2;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x1 + sway, y1, x2 + sway * 1.4, y2);
      ctx.strokeStyle = "rgba(134, 239, 172, 0.36)";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    });

    // Animated swaying crop sprout above soil
    const tipSway = Math.sin(t * 1.2) * 5;
    ctx.beginPath();
    ctx.moveTo(cx, soilY + 2);
    ctx.quadraticCurveTo(cx + tipSway * 0.4, soilY - 26, cx + tipSway, soilY - 48);
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 2.6;
    ctx.lineCap = "round";
    ctx.stroke();

    // Left leaf
    ctx.beginPath();
    ctx.moveTo(cx + tipSway * 0.45, soilY - 22);
    ctx.quadraticCurveTo(cx - 22 + tipSway * 0.5, soilY - 36, cx - 26 + tipSway * 0.6, soilY - 18);
    ctx.quadraticCurveTo(cx - 12 + tipSway * 0.4, soilY - 14, cx + tipSway * 0.45, soilY - 22);
    ctx.fillStyle = "rgba(74, 222, 128, 0.85)";
    ctx.fill();

    // Right leaf
    ctx.beginPath();
    ctx.moveTo(cx + tipSway * 0.65, soilY - 30);
    ctx.quadraticCurveTo(cx + 22 + tipSway * 0.7, soilY - 45, cx + 28 + tipSway * 0.8, soilY - 26);
    ctx.quadraticCurveTo(cx + 12 + tipSway * 0.6, soilY - 22, cx + tipSway * 0.65, soilY - 30);
    ctx.fillStyle = "rgba(134, 239, 172, 0.92)";
    ctx.fill();

    // Nutrient sparks rising toward roots
    nutrients.forEach((p) => {
      p.y -= p.speed;
      p.x += (cx - p.x) * 0.008;
      if (p.y < soilY + 2) {
        p.y = H - 6;
        p.x = W * 0.18 + Math.random() * (W * 0.64);
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(250, 204, 21, 0.8)";
      ctx.fill();
    });

    // Swimming beneficial microbes (bacilli + cocci)
    microbes.forEach((m) => {
      if (pointer.active) {
        const dx = pointer.x - m.x;
        const dy = Math.max(soilY + 8, pointer.y) - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 8 && dist < 110) {
          m.vx += (dx / dist) * 0.03;
          m.vy += (dy / dist) * 0.03;
        }
      }

      m.vx *= 0.99;
      m.vy *= 0.99;
      m.x += m.vx + Math.sin(t + m.phase) * 0.14;
      m.y += m.vy + Math.cos(t * 0.8 + m.phase) * 0.1;
      m.angle += m.spin;

      if (m.x < 10) { m.x = 10; m.vx *= -1; }
      if (m.x > W - 10) { m.x = W - 10; m.vx *= -1; }
      if (m.y < soilY + 10) { m.y = soilY + 10; m.vy *= -1; }
      if (m.y > H - 10) { m.y = H - 10; m.vy *= -1; }

      const pulse = 0.72 + Math.sin(t * 2 + m.phase) * 0.25;

      ctx.save();
      ctx.translate(m.x, m.y);
      ctx.rotate(m.angle);

      if (m.rod) {
        // Capsule-shaped beneficial bacillus microbe
        const rw = m.size * 2.1;
        const rh = m.size * 0.85;
        ctx.beginPath();
        ctx.roundRect(-rw / 2, -rh / 2, rw, rh, rh / 2);
        ctx.fillStyle = `rgba(74, 222, 128, ${0.28 * pulse})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(134, 239, 172, ${0.85 * pulse})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Inner nucleus dot
        ctx.beginPath();
        ctx.arc(rw * 0.16, 0, rh * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = "#4ade80";
        ctx.fill();
      } else {
        // Spherical nitrogen-fixing microbe
        ctx.beginPath();
        ctx.arc(0, 0, m.size * 0.65, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(52, 211, 153, ${0.26 * pulse})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(92, 240, 180, ${0.82 * pulse})`;
        ctx.lineWidth = 1.1;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, m.size * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = "#86efac";
        ctx.fill();
      }

      ctx.restore();
    });

    if (!prefersReduced) requestAnimationFrame(drawFrame);
  };

  // Interactive 6-Pillar Founder Field-Log Tabs (Hosaku Dossier)
  const PILLARS = [
    {
      title: "1. Co-Founder / Entrepreneurship",
      body: "Helped establish commercial direction and brand positioning against entrenched multinational competitors.",
    },
    {
      title: "2. Sales Leadership",
      body: "Pitched Hosaku to cooperatives, agricultural dealers, and plantation heads nationwide.",
    },
    {
      title: "3. Product Education",
      body: "Demystified microbial technology and soil microbiology into practical language for everyday farmers.",
    },
    {
      title: "4. Business Development",
      body: "Sourced new regional markets, provincial distributors, and long-term agricultural trade partnerships.",
    },
    {
      title: "5. Relationship Building & Field Work",
      body: "Hands-on field execution — soil test trials and direct farm visits, not just office slide decks.",
    },
    {
      title: "6. Entrepreneurial Grit",
      body: "Competed strategically and built lasting grower loyalty with agile, resourceful execution through 2023.",
    },
  ];

  const pillarTabs = document.querySelectorAll("#hosaku-pillar-tabs .pillar-tab");
  const pillarReadout = document.getElementById("hosaku-pillar-readout");
  pillarTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.pillar || 0);
      const item = PILLARS[idx];
      if (!item) return;
      playHudBlip(760, 0.045);
      pillarTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      if (pillarReadout) {
        pillarReadout.innerHTML = `<strong>${item.title}</strong><p>${item.body}</p>`;
      }
    });
  });

  drawFrame();
}

/* ==========================================================================
   5 Awwwards-Inspired UI/UX Upgrades
   1. Live HUD Theme Switcher | 2. Scroll Minimap | 3. 3D Tilt & Magnetics
   4. Command Palette (Ctrl+K) | 5. Quick Mission Brief Presets
   ========================================================================== */

function initThemeSwitcher() {
  const dots = document.querySelectorAll(".theme-dot");
  if (!dots.length) return;

  const applyTheme = (theme) => {
    document.documentElement.setAttribute("data-hud-theme", theme);
    dots.forEach((d) => d.classList.toggle("is-active", d.dataset.theme === theme));
    try {
      localStorage.setItem("yeto-hud-theme", theme);
    } catch {
      // Ignore storage errors
    }
  };

  try {
    const saved = localStorage.getItem("yeto-hud-theme");
    if (saved) applyTheme(saved);
  } catch {
    // Ignore
  }

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      playHudBlip(840, 0.05);
      const t = dot.dataset.theme || "blue";
      applyTheme(t);
      showHudToast(`✓ HUD THEME: ${t.toUpperCase()}`);
    });
  });
}

function initHudMinimap() {
  const fill = document.getElementById("minimap-fill");
  const nodes = document.querySelectorAll(".minimap-node");
  if (!fill || !nodes.length) return;

  const sections = Array.from(nodes)
    .map((n) => document.getElementById(n.dataset.section || ""))
    .filter(Boolean);

  const onScroll = () => {
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    fill.style.height = `${pct}%`;

    let currentId = "top";
    for (const sec of sections) {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.4) currentId = sec.id;
    }
    nodes.forEach((n) => n.classList.toggle("is-active", n.dataset.section === currentId));
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

function initCardTiltAndMagnetics() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.innerWidth < 900) return;

  // 3D Holographic Spotlight Tilt on Facecards & Service Cards
  document.querySelectorAll(".facecard, .service-card").forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = "1";

    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -7;
      const ry = ((x / rect.width) - 0.5) * 7;
      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // Subtle magnetic pull on primary CTA pills
  document.querySelectorAll(".btn-hud.btn-red, .btn-hud.btn-blue").forEach((btn) => {
    if (btn.dataset.magBound) return;
    btn.dataset.magBound = "1";

    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
      btn.style.transform = `translate3d(${dx}px, ${dy}px, 0)`;
    });

    btn.addEventListener("mouseleave", () => {
      btn.style.transform = "";
    });
  });
}

function initCommandPalette() {
  const dialog = document.getElementById("cmd-dialog");
  const trigger = document.getElementById("cmd-trigger");
  const closeBtn = document.getElementById("cmd-close");
  const searchEl = document.getElementById("cmd-search");
  const listEl = document.getElementById("cmd-list");
  if (!dialog || !searchEl || !listEl) return;

  const actions = [
    { label: "Jump to HandyPlay Therapy App", tag: "APP", run: () => document.getElementById("work")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Launch handyplaytherapy.com", tag: "LIVE", run: () => window.open("https://handyplaytherapy.com", "_blank", "noopener") },
    { label: "Jump to Hosaku Agri-Biotech Venture", tag: "VENTURE", run: () => document.getElementById("hosaku")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to 5-Brand Logo Facecards", tag: "BRANDS", run: () => document.getElementById("facecard-grid")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Services & Skill Tree", tag: "SKILLS", run: () => document.getElementById("services")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to About Yeto & Loadout", tag: "ABOUT", run: () => document.getElementById("about")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Jump to Contact Transmission Console", tag: "CONTACT", run: () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }) },
    { label: "Copy Email (yeto.aberasturi@gmail.com)", tag: "COPY", run: () => document.getElementById("copy-email-btn")?.click() },
    { label: "Switch HUD Theme: Cyber Blue", tag: "THEME", run: () => document.querySelector('.theme-dot[data-theme="blue"]')?.click() },
    { label: "Switch HUD Theme: Matrix Emerald", tag: "THEME", run: () => document.querySelector('.theme-dot[data-theme="emerald"]')?.click() },
    { label: "Switch HUD Theme: Crimson Arcade", tag: "THEME", run: () => document.querySelector('.theme-dot[data-theme="crimson"]')?.click() },
    { label: "Toggle HUD Sound Effects (SFX)", tag: "AUDIO", run: () => document.getElementById("sfx-toggle")?.click() },
    { label: "Toggle Blueprint X-Ray Wireframe (Shift+X)", tag: "X-RAY", run: () => window.toggleYetoXray?.() },
    { label: "Toggle Matrix Code-Rain Mode (Shift+M)", tag: "MATRIX", run: () => window.toggleYetoMatrix?.() },
    { label: "Open Design System & Brand Kit", tag: "TOKENS", run: () => document.getElementById("open-brandkit-btn")?.click() },
    { label: "Launch Overdrive Confetti (Shift+O)", tag: "FUN", run: () => window.triggerYetoOverdrive?.() },
  ];

  let selectedIdx = 0;
  let filtered = actions;

  const render = (q = "") => {
    const query = q.trim().toLowerCase();
    filtered = query
      ? actions.filter((a) => a.label.toLowerCase().includes(query) || a.tag.toLowerCase().includes(query))
      : actions;
    selectedIdx = 0;

    listEl.innerHTML = filtered
      .map(
        (a, i) => `
          <li class="cmd-item${i === 0 ? " is-selected" : ""}" data-idx="${i}" role="option">
            <span>${a.label}</span>
            <span class="cmd-item-tag">${a.tag}</span>
          </li>
        `
      )
      .join("");
  };

  const open = () => {
    playHudBlip(800, 0.05);
    searchEl.value = "";
    render("");
    dialog.showModal();
    searchEl.focus();
  };

  const execute = (idx) => {
    const item = filtered[idx];
    if (!item) return;
    dialog.close();
    item.run();
  };

  if (trigger) trigger.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", () => dialog.close());

  document.addEventListener("keydown", (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (dialog.open) dialog.close();
      else open();
    }
  });

  searchEl.addEventListener("input", () => render(searchEl.value));
  searchEl.addEventListener("keydown", (e) => {
    if (!filtered.length) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      selectedIdx = (selectedIdx + 1) % filtered.length;
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      selectedIdx = (selectedIdx - 1 + filtered.length) % filtered.length;
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(selectedIdx);
      return;
    } else {
      return;
    }
    listEl.querySelectorAll(".cmd-item").forEach((el, i) => {
      el.classList.toggle("is-selected", i === selectedIdx);
    });
  });

  listEl.addEventListener("click", (e) => {
    const item = e.target.closest(".cmd-item");
    if (item) execute(Number(item.dataset.idx));
  });

  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
}

function initMissionPresets() {
  const chips = document.querySelectorAll(".preset-chip");
  const selectEl = document.getElementById("project-type");
  const msgEl = document.getElementById("sender-message");
  if (!chips.length || !selectEl || !msgEl) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      playHudBlip(760, 0.05);
      chips.forEach((c) => c.classList.remove("is-picked"));
      chip.classList.add("is-picked");
      if (chip.dataset.type) selectEl.value = chip.dataset.type;
      if (chip.dataset.brief) msgEl.value = chip.dataset.brief;
      msgEl.focus();
    });
  });
}

function initLogoKeycapAnimation() {
  const brandMark = document.querySelector(".brand-mark");
  const keycaps = Array.from(document.querySelectorAll(".brand-mark .keycap"));
  if (!brandMark || keycaps.length !== 6) return;

  let isAnimating = false;

  // Create a random derangement (every tile moves to a different slot in the 3x2 grid)
  const makeDerangement = (n) => {
    const arr = Array.from({ length: n }, (_, i) => i);
    for (let attempt = 0; attempt < 20; attempt++) {
      for (let i = n - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
      if (arr.every((val, idx) => val !== idx)) return arr;
    }
    // Guaranteed fallback rotation if random didn't derange
    return arr.map((_, i) => (i + 2) % n);
  };

  brandMark.addEventListener("click", (event) => {
    if (window.scrollY < 40) event.preventDefault();
    if (isAnimating) return;
    isAnimating = true;

    // Snapshot original slot centers in the 3x2 formation
    const baseRects = keycaps.map((cap) => cap.getBoundingClientRect());
    const perm1 = makeDerangement(6);
    const perm2 = makeDerangement(6);

    const deltaFor = (i, targetIdx) => ({
      dx: baseRects[targetIdx].left - baseRects[i].left,
      dy: baseRects[targetIdx].top - baseRects[i].top,
    });

    playHudBlip(680, 0.055, "square");

    if (typeof window.gsap !== "undefined") {
      const gsap = window.gsap;
      const tl = gsap.timeline({
        onComplete: () => {
          isAnimating = false;
        },
      });

      // Shuffle 1: interchange blocks cleanly inside the 3x2 grid formation
      tl.to(keycaps, {
        x: (i) => deltaFor(i, perm1[i]).dx,
        y: (i) => deltaFor(i, perm1[i]).dy,
        scale: 0.94,
        duration: 0.34,
        ease: "power2.inOut",
        stagger: 0.02,
      })
        // Shuffle 2: second crisp in-formation interchange
        .to(
          keycaps,
          {
            x: (i) => deltaFor(i, perm2[i]).dx,
            y: (i) => deltaFor(i, perm2[i]).dy,
            scale: 1,
            duration: 0.36,
            ease: "power2.inOut",
            stagger: 0.02,
            onStart: () => playHudBlip(780, 0.05, "square"),
          },
          "+=0.14"
        )
        // Return smoothly back to original Y E T / O A ↗ formation
        .to(
          keycaps,
          {
            x: 0,
            y: 0,
            scale: 1,
            duration: 0.52,
            ease: "back.out(1.5)",
            stagger: 0.025,
            onStart: () => playHudBlip(940, 0.06, "triangle"),
          },
          "+=0.28"
        );
    } else {
      keycaps.forEach((cap, i) => {
        const { dx, dy } = deltaFor(i, perm1[i]);
        cap.style.transition = "transform 0.34s cubic-bezier(0.22, 1, 0.36, 1)";
        cap.style.transform = `translate(${dx}px, ${dy}px)`;
      });
      setTimeout(() => {
        keycaps.forEach((cap) => {
          cap.style.transition = "transform 0.45s cubic-bezier(0.34, 1.56, 0.64, 1)";
          cap.style.transform = "translate(0, 0)";
        });
        setTimeout(() => {
          isAnimating = false;
        }, 460);
      }, 480);
    }
  });
}

/* ==========================================================================
   About Yeto (Character Loadout) — 5 Out-of-the-Box Features
   1. Live Cebu Clock | 2. Player Stance Switcher | 3. RPG 5-Axis Radar Chart
   4. Save Contact (.vcf) | 5. Psychology × Design Perks
   ========================================================================== */

function initAboutLoadoutFeatures() {
  // 1. Live Cebu City (PHT / UTC+8) Clock
  const clockEl = document.getElementById("cebu-clock");
  if (clockEl) {
    const updateClock = () => {
      try {
        const now = new Date();
        const str = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Manila",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        clockEl.textContent = `${str} PHT`;
      } catch {
        clockEl.textContent = "UTC+8 PHT";
      }
    };
    updateClock();
    setInterval(updateClock, 15000);
  }

  // 2. Player Stance Switcher + Radar Sync
  const STANCES = {
    creative: {
      headline: "Graphic editor, web designer, and creative strategist built for real business results.",
      copy1:
        "I lead multi-brand visual content and Meta Business Suite operations for five companies under <strong>HESREAL Group of Companies</strong> — spanning heavy equipment rental, 24/7 towing, sand & aggregates, bulk commercial diesel, and commercial warehouse leasing.",
      copy2:
        "Backed by years in entrepreneurship (Co-Founder of <strong>Applied Bio-Solutions / Hosaku</strong>), corporate sales, business development, HR, and enterprise SAP migration — grounded in a <strong>BS in Psychology</strong> from the University of San Carlos.",
      tools: ["Canva Pro", "CapCut Reels", "Meta Business Suite", "AI Image Prompting", "Photo Restoration"],
      stats: [96, 95, 90, 94, 92],
    },
    developer: {
      headline: "Building fast, interactive web apps and full-stack digital experiences from design to deploy.",
      copy1:
        "I design and code responsive web applications — including <strong>HandyPlay Therapy</strong> (React 19, TypeScript, Tailwind CSS, Supabase, Firebase, and Netlify Functions) — combining graphic-director polish with clean front-end engineering.",
      copy2:
        "Hands-on across HTML/CSS/JS, GSAP motion systems, interactive canvas graphics, GitHub version control, DNS routing, and continuous Netlify deployments.",
      tools: ["React 19", "TypeScript", "Tailwind CSS", "Supabase", "GSAP Motion", "Netlify + GitHub"],
      stats: [91, 88, 96, 90, 90],
    },
    founder: {
      headline: "Entrepreneurial grit meets corporate sales, HR operations, and enterprise project delivery.",
      copy1:
        "Co-founded <strong>Applied Bio-Solutions Philippines Inc. (Hosaku)</strong>, leading product positioning, farmer education, and nationwide distributor partnerships from 2015 to 2023.",
      copy2:
        "Also supported the <strong>S4/HANA SAP Migration</strong> at Cebu International Airport (2024) and managed corporate consultative sales at <strong>PHILAM Life (AIA Group)</strong> — connecting creative ideas directly to revenue.",
      tools: ["Venture Strategy", "Consultative Sales", "SAP Migration Ops", "Dealer Networks", "Client Retention"],
      stats: [90, 93, 86, 98, 96],
    },
  };

  let targetStats = [...STANCES.creative.stats];
  let currentStats = [...STANCES.creative.stats];

  const headlineEl = document.getElementById("stance-headline");
  const copy1El = document.getElementById("stance-copy-1");
  const copy2El = document.getElementById("stance-copy-2");
  const toolsEl = document.getElementById("stance-tools");
  const stanceBtns = document.querySelectorAll(".stance-btn");

  // Cyber-Cipher text decode animation for stance headline transitions
  let decodeTimer = null;
  const decodeHeadline = (targetText) => {
    if (!headlineEl) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      headlineEl.textContent = targetText;
      return;
    }
    if (decodeTimer) clearInterval(decodeTimer);
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#*+";
    let iter = 0;
    decodeTimer = setInterval(() => {
      headlineEl.textContent = targetText
        .split("")
        .map((ch, idx) => {
          if (ch === " " || ch === "." || ch === ",") return ch;
          if (idx < iter) return targetText[idx];
          return glyphs[Math.floor(Math.random() * glyphs.length)];
        })
        .join("");
      iter += 2.6;
      if (iter >= targetText.length) {
        headlineEl.textContent = targetText;
        clearInterval(decodeTimer);
        decodeTimer = null;
      }
    }, 18);
  };

  const applyStance = (key, animate = false) => {
    const s = STANCES[key] || STANCES.creative;
    if (headlineEl) {
      if (animate) decodeHeadline(s.headline);
      else headlineEl.textContent = s.headline;
    }
    if (copy1El) copy1El.innerHTML = s.copy1;
    if (copy2El) copy2El.innerHTML = s.copy2;
    if (toolsEl) {
      toolsEl.innerHTML = s.tools.map((t) => `<span class="stance-tool-pill">${t}</span>`).join("");
    }
    targetStats = [...s.stats];
    stanceBtns.forEach((b) => {
      const active = b.dataset.stance === key;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", String(active));
    });
  };

  applyStance("creative", false);
  stanceBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      playHudBlip(760, 0.05);
      applyStance(btn.dataset.stance || "creative", true);
    });
  });

  // 3. 5-Axis RPG Attribute Radar Chart + Radar/Bars Toggle
  const radarView = document.getElementById("radar-view");
  const barsView = document.getElementById("skill-bars");
  const viewPills = document.querySelectorAll(".view-pill");
  viewPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      playHudBlip(700, 0.045);
      const isRadar = pill.dataset.statView === "radar";
      viewPills.forEach((p) => p.classList.toggle("is-active", p === pill));
      if (radarView) radarView.classList.toggle("is-hidden", !isRadar);
      if (barsView) {
        barsView.classList.toggle("is-hidden", isRadar);
        if (!isRadar) {
          barsView.querySelectorAll(".bar-fill").forEach((b) => {
            b.style.width = `${b.dataset.level || 90}%`;
          });
        }
      }
    });
  });

  const radarCanvas = document.getElementById("rpg-radar-canvas");
  const radarProofEl = document.getElementById("radar-proof");
  if (radarCanvas) {
    const rctx = radarCanvas.getContext("2d");
    const labels = ["DESIGN", "META", "CODE", "STRATEGY", "PSYCH"];
    const proofs = [
      "DESIGN: Brand systems, catalogs, posters, CapCut reels & AI visuals.",
      "META: 5 active HESREAL corporate pages synced via Meta Business Suite.",
      "CODE: HandyPlay Therapy (React 19, TypeScript, Supabase, Netlify).",
      "STRATEGY: Co-Founder (Hosaku) + Corporate Sales (PHILAM AIA).",
      "PSYCH: BS Psychology (USC) applied to hierarchy, trust & conversion.",
    ];
    let pulsePhase = 0;
    let hoveredAxis = -1;
    let vertexCoords = [];

    radarCanvas.addEventListener("mousemove", (e) => {
      const rect = radarCanvas.getBoundingClientRect();
      const mx = e.clientX - rect.left;
      const my = e.clientY - rect.top;
      let nearest = -1;
      let minDist = 42;
      vertexCoords.forEach((pt, idx) => {
        const d = Math.hypot(mx - pt.x, my - pt.y);
        if (d < minDist) {
          minDist = d;
          nearest = idx;
        }
      });
      if (nearest !== hoveredAxis) {
        hoveredAxis = nearest;
        if (radarProofEl) {
          radarProofEl.textContent =
            hoveredAxis >= 0 ? proofs[hoveredAxis] : "Hover any radar vertex to inspect live proof.";
        }
        if (hoveredAxis >= 0) playHudBlip(780 + hoveredAxis * 35, 0.03);
      }
    });

    radarCanvas.addEventListener("mouseleave", () => {
      hoveredAxis = -1;
      if (radarProofEl) radarProofEl.textContent = "Hover any radar vertex to inspect live proof.";
    });

    const drawRadar = () => {
      const rect = radarCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.max(240, rect.width || 300);
      const H = Math.max(200, rect.height || 225);
      if (radarCanvas.width !== Math.floor(W * dpr) || radarCanvas.height !== Math.floor(H * dpr)) {
        radarCanvas.width = Math.floor(W * dpr);
        radarCanvas.height = Math.floor(H * dpr);
      }
      rctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      rctx.clearRect(0, 0, W, H);

      pulsePhase += 0.04;
      for (let i = 0; i < 5; i++) {
        currentStats[i] += (targetStats[i] - currentStats[i]) * 0.12;
      }

      const cx = W / 2;
      const cy = H / 2 + 6;
      const maxR = Math.min(W, H) * 0.34;
      const accent = getComputedStyle(document.documentElement).getPropertyValue("--blue-bright").trim() || "#5C8DFF";

      // Concentric pentagon rings
      [0.33, 0.66, 1].forEach((scale) => {
        rctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
          const x = cx + Math.cos(a) * maxR * scale;
          const y = cy + Math.sin(a) * maxR * scale;
          if (i === 0) rctx.moveTo(x, y);
          else rctx.lineTo(x, y);
        }
        rctx.closePath();
        rctx.strokeStyle = "rgba(148, 163, 184, 0.18)";
        rctx.lineWidth = 1;
        rctx.stroke();
      });

      // Axis spokes + labels
      vertexCoords = [];
      for (let i = 0; i < 5; i++) {
        const a = -Math.PI / 2 + (i * Math.PI * 2) / 5;
        const ex = cx + Math.cos(a) * maxR;
        const ey = cy + Math.sin(a) * maxR;
        rctx.beginPath();
        rctx.moveTo(cx, cy);
        rctx.lineTo(ex, ey);
        rctx.strokeStyle = i === hoveredAxis ? "#4ADE80" : "rgba(148, 163, 184, 0.14)";
        rctx.lineWidth = i === hoveredAxis ? 2 : 1;
        rctx.stroke();

        const lx = cx + Math.cos(a) * (maxR + 22);
        const ly = cy + Math.sin(a) * (maxR + 18);
        rctx.fillStyle = i === hoveredAxis ? "#4ADE80" : "#cbd5e1";
        rctx.font = "700 9.5px 'JetBrains Mono', monospace";
        rctx.textAlign = "center";
        rctx.textBaseline = "middle";
        rctx.fillText(`${labels[i]} ${Math.round(currentStats[i])}`, lx, ly);

        const vr = (currentStats[i] / 100) * maxR;
        vertexCoords.push({ x: cx + Math.cos(a) * vr, y: cy + Math.sin(a) * vr });
      }

      // Filled stat polygon
      rctx.beginPath();
      vertexCoords.forEach((pt, i) => {
        if (i === 0) rctx.moveTo(pt.x, pt.y);
        else rctx.lineTo(pt.x, pt.y);
      });
      rctx.closePath();
      rctx.fillStyle = "rgba(37, 99, 255, 0.24)";
      rctx.fill();
      rctx.strokeStyle = accent;
      rctx.lineWidth = 2.2;
      rctx.stroke();

      // Glowing vertices
      vertexCoords.forEach((pt, i) => {
        const isHot = i === hoveredAxis;
        rctx.beginPath();
        rctx.arc(pt.x, pt.y, (isHot ? 5.2 : 3.2) + Math.sin(pulsePhase + i) * 0.6, 0, Math.PI * 2);
        rctx.fillStyle = isHot ? "#FFFFFF" : i === 2 ? "#FF2A3B" : "#4ADE80";
        rctx.fill();
      });

      requestAnimationFrame(drawRadar);
    };

    requestAnimationFrame(drawRadar);
  }

  // 4. 1-Click Save Contact Card (.vcf)
  const vcardBtn = document.getElementById("download-vcard-btn");
  if (vcardBtn) {
    vcardBtn.addEventListener("click", () => {
      playHudBlip(880, 0.06, "sine");
      const vcf = [
        "BEGIN:VCARD",
        "VERSION:3.0",
        "N:Aberasturi;Jacinto;;Jr.;",
        "FN:Jacinto \"Yeto\" Aberasturi Jr.",
        "TITLE:Creative Director, Graphic Editor & Web/App Developer",
        "TEL;TYPE=CELL:+639262233333",
        "EMAIL;TYPE=INTERNET:yeto.aberasturi@gmail.com",
        "ADR;TYPE=WORK:;;Cebu City;Cebu;;Philippines",
        "URL:https://yeto-portfolio.netlify.app",
        "END:VCARD",
      ].join("\r\n");

      const blob = new Blob([vcf], { type: "text/vcard" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "Yeto_Aberasturi_Contact.vcf";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showHudToast("✓ CONTACT CARD (.VCF) DOWNLOADED");
    });
  }

  // 5. Psychology × Design Unlocked Perks + Live EEG Brainwave Canvas
  const PERKS = {
    hierarchy: {
      text: "Guides eye flow and cognitive load so posters, websites, and apps communicate the main offer in under 3 seconds.",
      tag: "BETA WAVE",
      freq: 0.09,
      amp: 11,
      color: "#5C8DFF",
    },
    trust: {
      text: "Uses clean consistency, clear proof, and visual authority so B2B contractors and everyday customers feel confident reaching out.",
      tag: "ALPHA WAVE",
      freq: 0.045,
      amp: 8,
      color: "#4ADE80",
    },
    copy: {
      text: "Frames headlines and CTAs around real human motivations — turning views into inquiries, calls, and long-term clients.",
      tag: "GAMMA PULSE",
      freq: 0.14,
      amp: 13,
      color: "#FF2A3B",
    },
  };

  let activeEeg = PERKS.hierarchy;
  const perkChips = document.querySelectorAll(".perk-chip");
  const perkText = document.getElementById("psych-perk-text");
  const eegTag = document.getElementById("eeg-mode-tag");

  perkChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      playHudBlip(740, 0.045);
      perkChips.forEach((c) => {
        const active = c === chip;
        c.classList.toggle("is-active", active);
        c.setAttribute("aria-selected", String(active));
      });
      const p = PERKS[chip.dataset.perk];
      if (p) {
        activeEeg = p;
        if (perkText) perkText.textContent = p.text;
        if (eegTag) eegTag.textContent = p.tag;
      }
    });
  });

  const eegCanvas = document.getElementById("psych-eeg-canvas");
  if (eegCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const ectx = eegCanvas.getContext("2d");
    let eegT = 0;
    const drawEeg = () => {
      const rect = eegCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.max(180, rect.width || 260);
      const H = Math.max(40, rect.height || 44);
      if (eegCanvas.width !== Math.floor(W * dpr) || eegCanvas.height !== Math.floor(H * dpr)) {
        eegCanvas.width = Math.floor(W * dpr);
        eegCanvas.height = Math.floor(H * dpr);
      }
      ectx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ectx.clearRect(0, 0, W, H);

      eegT += 0.12;
      ectx.beginPath();
      for (let x = 0; x <= W; x += 2) {
        const envelope = Math.sin((x / W) * Math.PI);
        const y =
          H / 2 +
          Math.sin(x * activeEeg.freq - eegT) * activeEeg.amp * envelope +
          Math.sin(x * activeEeg.freq * 2.1 + eegT * 0.7) * (activeEeg.amp * 0.35) * envelope;
        if (x === 0) ectx.moveTo(x, y);
        else ectx.lineTo(x, y);
      }
      ectx.strokeStyle = activeEeg.color;
      ectx.lineWidth = 1.8;
      ectx.shadowColor = activeEeg.color;
      ectx.shadowBlur = 8;
      ectx.stroke();
      ectx.shadowBlur = 0;

      requestAnimationFrame(drawEeg);
    };
    requestAnimationFrame(drawEeg);
  }
}

/* ==========================================================================
   Next-Level Visual, Animation & Motion Suite (#1 – #8)
   ========================================================================== */

// #1 Cinematic 1.1s CRT Boot Preloader (First Visit Only)
function initCrtPreloader() {
  const el = document.getElementById("crt-preloader");
  if (!el) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    el.remove();
    return;
  }
  try {
    if (sessionStorage.getItem("yeto-boot-seen")) {
      el.remove();
      return;
    }
    sessionStorage.setItem("yeto-boot-seen", "1");
  } catch {
    el.remove();
    return;
  }

  el.hidden = false;
  const dismiss = () => {
    el.classList.add("is-done");
    setTimeout(() => el.remove(), 420);
  };
  el.addEventListener("click", dismiss, { once: true });
  setTimeout(dismiss, 1050);
}

// #2 Custom Contextual Morphing HUD Cursor (Desktop Pointer-Fine)
function initHudCursor() {
  const cursor = document.getElementById("hud-cursor");
  const labelEl = document.getElementById("hud-cursor-label");
  if (!cursor || !labelEl || window.innerWidth < 900) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const setX = window.gsap ? window.gsap.quickTo(cursor, "x", { duration: 0.18, ease: "power3" }) : null;
  const setY = window.gsap ? window.gsap.quickTo(cursor, "y", { duration: 0.18, ease: "power3" }) : null;

  document.addEventListener("mousemove", (e) => {
    cursor.classList.add("is-visible");
    if (setX && setY) {
      setX(e.clientX);
      setY(e.clientY);
    } else {
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    }

    const target = e.target;
    let text = "";
    if (target.closest(".facecard")) text = "VIEW ↗";
    else if (target.closest(".skill-node")) text = "INSPECT";
    else if (target.closest(".brand-mark")) text = "SHUFFLE";
    else if (target.closest(".ba-stage")) text = "DRAG ⇄";
    else if (target.closest(".hosaku-bioscope")) text = "SWARM";

    if (text) {
      cursor.classList.add("has-label");
      labelEl.textContent = text;
    } else {
      cursor.classList.remove("has-label");
      labelEl.textContent = "";
    }
  });

  document.addEventListener("mouseleave", () => cursor.classList.remove("is-visible"));
}

// #5 Interactive Before / After Graphic Editor Slider
function initBeforeAfterSlider() {
  const range = document.getElementById("ba-range");
  const before = document.getElementById("ba-before");
  const divider = document.getElementById("ba-divider");
  if (!range || !before || !divider) return;

  const update = () => {
    const val = Number(range.value);
    before.style.clipPath = `inset(0 ${100 - val}% 0 0)`;
    divider.style.left = `${val}%`;
  };
  range.addEventListener("input", update);
  update();
}

// #8 Interactive Endorsements Hologram Carousel (Editable Real-Quote Slots)
function initEndorsementsCarousel() {
  const stage = document.getElementById("endorsement-stage");
  const prev = document.getElementById("end-prev");
  const next = document.getElementById("end-next");
  if (!stage) return;

  const SLOTS = [
    {
      quote: "“[Editable Endorsement Slot #1 — Add a real quote from a HESREAL Group colleague or manager about your 5-brand creative direction.]”",
      author: "HESREAL GROUP · EDITABLE QUOTE SLOT (EDIT IN APP.JS)",
    },
    {
      quote: "“[Editable Endorsement Slot #2 — Add a real quote from a client or partner on your graphic design, Meta campaigns, or web app builds.]”",
      author: "CLIENT / PARTNER · EDITABLE QUOTE SLOT (EDIT IN APP.JS)",
    },
    {
      quote: "“[Editable Endorsement Slot #3 — Add a real quote from your Hosaku agri-biotech or Cebu Airport SAP Migration collaborators.]”",
      author: "VENTURE / ENTERPRISE · EDITABLE QUOTE SLOT (EDIT IN APP.JS)",
    },
  ];

  let idx = 0;
  const render = () => {
    const s = SLOTS[idx];
    stage.innerHTML = `<p class="end-quote">${s.quote}</p><span class="end-author">${s.author}</span>`;
    stage.style.animation = "none";
    void stage.offsetWidth;
    stage.style.animation = "";
  };

  prev?.addEventListener("click", () => {
    idx = (idx - 1 + SLOTS.length) % SLOTS.length;
    playHudBlip(680, 0.045);
    render();
  });

  next?.addEventListener("click", () => {
    idx = (idx + 1) % SLOTS.length;
    playHudBlip(780, 0.045);
    render();
  });

  render();
}

// #4 Overdrive Easter Egg (Neon Confetti + Synth Fanfare)
function initOverdriveEasterEgg() {
  const canvas = document.getElementById("confetti-canvas");
  const seal = document.getElementById("studio-seal");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");

  const launchOverdrive = () => {
    const W = (canvas.width = window.innerWidth);
    const H = (canvas.height = window.innerHeight);
    const colors = ["#2563FF", "#FF2A3B", "#4ADE80", "#F8FAFC", "#F59E0B"];
    const pieces = Array.from({ length: 90 }, () => ({
      x: W * (0.2 + Math.random() * 0.6),
      y: H * 0.35,
      vx: (Math.random() - 0.5) * 14,
      vy: -6 - Math.random() * 10,
      size: 5 + Math.random() * 6,
      rot: Math.random() * 360,
      vr: (Math.random() - 0.5) * 14,
      color: colors[Math.floor(Math.random() * colors.length)],
      life: 1,
    }));

    showHudToast("⚡ OVERDRIVE MODE ACTIVATED!");
    [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.09, "triangle"), i * 70));

    const tick = () => {
      ctx.clearRect(0, 0, W, H);
      let alive = false;
      pieces.forEach((p) => {
        if (p.life <= 0) return;
        alive = true;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.38;
        p.rot += p.vr;
        p.life -= 0.014;
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.life);
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
        ctx.restore();
      });
      if (alive) requestAnimationFrame(tick);
      else ctx.clearRect(0, 0, W, H);
    };
    requestAnimationFrame(tick);
  };

  window.triggerYetoOverdrive = launchOverdrive;

  if (seal) {
    let clicks = 0;
    let resetT = null;
    seal.addEventListener("click", () => {
      clicks++;
      playHudBlip(640 + clicks * 110, 0.045);
      clearTimeout(resetT);
      if (clicks >= 3) {
        clicks = 0;
        launchOverdrive();
      } else {
        resetT = setTimeout(() => { clicks = 0; }, 1200);
      }
    });
  }
}

// #3 Scroll-Velocity Kinetic Marquee Acceleration & #7 3D Depth Parallax
function initScrollVelocityAndParallax() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const marqueeTrack = document.querySelector(".marquee-track");
  let lastY = window.scrollY;
  let decayTimer = null;

  window.addEventListener(
    "scroll",
    () => {
      const velocity = Math.min(40, Math.abs(window.scrollY - lastY));
      lastY = window.scrollY;
      if (marqueeTrack) {
        const skew = Math.min(8, velocity * 0.25);
        marqueeTrack.style.transform = `skewX(${-skew}deg)`;
        clearTimeout(decayTimer);
        decayTimer = setTimeout(() => {
          marqueeTrack.style.transform = "";
        }, 120);
      }
    },
    { passive: true }
  );

  // GSAP ScrollTrigger depth parallax on ambient glows
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
    window.gsap.to(".hero-ambient-blue", {
      y: 90,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
    });
    window.gsap.to(".hero-ambient-red", {
      y: -70,
      ease: "none",
      scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: 1 },
    });
  }
}

/* ==========================================================================
   Power Features #11 – #20 (Laser Bar, X-Ray, Trophies, Ripples, Matrix,
   Brand Kit, Section Title Decode, Scroll Ring, Keyboard Controls)
   ========================================================================== */

let matrixRainMode = false;

function initPowerFeatures11To20() {
  // #11 Top Laser Scroll Progress + #19 Circular Back-to-Top SVG Ring
  const laserBar = document.getElementById("top-laser-progress");
  const topBtn = document.getElementById("scroll-top-ring");
  const ringFg = document.getElementById("scroll-ring-fg");
  const circumference = 119.38;

  const updateScrollChrome = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const ratio = Math.min(1, Math.max(0, window.scrollY / max));
    if (laserBar) laserBar.style.width = `${ratio * 100}%`;
    if (topBtn) topBtn.hidden = window.scrollY < 320;
    if (ringFg) ringFg.style.strokeDashoffset = String(circumference * (1 - ratio));
  };
  window.addEventListener("scroll", updateScrollChrome, { passive: true });
  updateScrollChrome();

  topBtn?.addEventListener("click", () => {
    playHudBlip(840, 0.05);
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // #12 Blueprint X-Ray Mode
  window.toggleYetoXray = () => {
    const active = document.body.classList.toggle("xray-mode");
    playHudBlip(active ? 900 : 540, 0.06);
    showHudToast(active ? "◆ BLUEPRINT X-RAY MODE: ON" : "BLUEPRINT X-RAY MODE: OFF");
  };

  // #16 Matrix Rain Toggle
  window.toggleYetoMatrix = () => {
    matrixRainMode = !matrixRainMode;
    playHudBlip(matrixRainMode ? 960 : 560, 0.06);
    showHudToast(matrixRainMode ? "▸ MATRIX CODE-RAIN: ENGAGED" : "PARTICLE CONSTELLATION: RESTORED");
  };

  // #13 Visitor Session Achievement Unlocker (5 Collectible Trophies)
  const unlockedTrophies = new Set();
  const trophyEl = document.getElementById("trophy-popup");
  const trophyName = document.getElementById("trophy-name");
  const trophyCount = document.getElementById("trophy-count");
  let trophyTimer = null;

  window.unlockYetoTrophy = (name) => {
    if (unlockedTrophies.has(name) || !trophyEl) return;
    unlockedTrophies.add(name);
    if (trophyName) trophyName.textContent = name;
    if (trophyCount) trophyCount.textContent = String(unlockedTrophies.size);
    trophyEl.hidden = false;
    playHudBlip(980, 0.08, "sine");
    clearTimeout(trophyTimer);
    trophyTimer = setTimeout(() => {
      trophyEl.hidden = true;
    }, 3200);
  };

  document.querySelector(".brand-mark")?.addEventListener("click", () => window.unlockYetoTrophy("LOGO SHUFFLER"));
  document.getElementById("facecard-grid")?.addEventListener("click", () => window.unlockYetoTrophy("BRAND SCOUT"), { once: true });
  document.getElementById("constellation-nodes")?.addEventListener("click", () => window.unlockYetoTrophy("SKILL ARCHITECT"), { once: true });
  document.getElementById("hosaku-microbe-canvas")?.addEventListener("mouseenter", () => window.unlockYetoTrophy("BIO-EXPLORER"), { once: true });
  document.getElementById("dos-form")?.addEventListener("submit", () => window.unlockYetoTrophy("TERMINAL HACKER"), { once: true });

  // #14 Click Shockwave Ripple
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.addEventListener("click", (e) => {
      const ripple = document.createElement("span");
      ripple.className = "click-ripple";
      ripple.style.left = `${e.clientX}px`;
      ripple.style.top = `${e.clientY}px`;
      document.body.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  }

  // #17 Brand Kit Modal & Copyable Swatches
  const bkDialog = document.getElementById("brandkit-dialog");
  document.getElementById("open-brandkit-btn")?.addEventListener("click", () => {
    playHudBlip(780, 0.05);
    bkDialog?.showModal();
  });
  document.getElementById("brandkit-close")?.addEventListener("click", () => bkDialog?.close());
  bkDialog?.addEventListener("click", (e) => { if (e.target === bkDialog) bkDialog.close(); });

  document.querySelectorAll(".swatch-card").forEach((sw) => {
    sw.addEventListener("click", async () => {
      const hex = sw.dataset.hex || "";
      try { await navigator.clipboard.writeText(hex); } catch { /* ignore */ }
      playHudBlip(860, 0.05);
      showHudToast(`✓ COPIED HEX: ${hex}`);
    });
  });

  // #20 Keyboard Controls Modal + Global Shortcuts
  const scDialog = document.getElementById("shortcuts-dialog");
  document.getElementById("open-shortcuts-btn")?.addEventListener("click", () => {
    playHudBlip(780, 0.05);
    scDialog?.showModal();
  });
  document.getElementById("shortcuts-close")?.addEventListener("click", () => scDialog?.close());
  scDialog?.addEventListener("click", (e) => { if (e.target === scDialog) scDialog.close(); });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "?") {
      e.preventDefault();
      if (scDialog?.open) scDialog.close();
      else scDialog?.showModal();
    } else if (e.shiftKey && e.key.toLowerCase() === "x") {
      e.preventDefault();
      window.toggleYetoXray?.();
    } else if (e.shiftKey && e.key.toLowerCase() === "m") {
      e.preventDefault();
      window.toggleYetoMatrix?.();
    } else if (e.shiftKey && e.key.toLowerCase() === "o") {
      e.preventDefault();
      window.triggerYetoOverdrive?.();
    }
  });

  // #18 Scroll-Triggered Section Title Cyber-Decode Reveal
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#";
    const decodeOnce = (el) => {
      const target = el.dataset.origTitle || el.textContent;
      el.dataset.origTitle = target;
      let iter = 0;
      const timer = setInterval(() => {
        el.textContent = target
          .split("")
          .map((ch, idx) => {
            if (ch === " " || ch === "&") return ch;
            if (idx < iter) return target[idx];
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          })
          .join("");
        iter += 1.6;
        if (iter >= target.length) {
          el.textContent = target;
          clearInterval(timer);
        }
      }, 22);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            decodeOnce(entry.target);
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45 }
    );
    document.querySelectorAll(".section-title").forEach((t) => obs.observe(t));
  }
}

/* ==========================================================================
   Lightweight Ambient Cyber-Particle Canvas (+ #16 Matrix Rain Mode)
   ========================================================================== */

function initHudCanvas() {
  const canvas = document.getElementById("hud-canvas");
  if (!canvas || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const ctx = canvas.getContext("2d");
  let w = 0;
  let h = 0;
  let rafId = null;

  const resize = () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  };
  resize();
  window.addEventListener("resize", resize);

  const count = Math.min(36, Math.floor(window.innerWidth / 42));
  const nodes = Array.from({ length: count }, (_, i) => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.35,
    vy: (Math.random() - 0.5) * 0.35,
    r: Math.random() * 1.6 + 0.8,
    red: i % 7 === 0,
  }));

  const matrixChars = "01YETOABERASTURI<>/{}";
  const cols = Math.max(20, Math.floor(window.innerWidth / 28));
  const drops = Array.from({ length: cols }, () => Math.random() * -30);

  const tick = () => {
    if (matrixRainMode) {
      ctx.fillStyle = "rgba(7, 9, 16, 0.16)";
      ctx.fillRect(0, 0, w, h);
      ctx.fillStyle = "rgba(74, 222, 128, 0.55)";
      ctx.font = "700 12px 'JetBrains Mono', monospace";
      for (let i = 0; i < drops.length; i++) {
        const ch = matrixChars[Math.floor(Math.random() * matrixChars.length)];
        ctx.fillText(ch, i * 28, drops[i] * 18);
        if (drops[i] * 18 > h && Math.random() > 0.97) drops[i] = 0;
        drops[i] += 0.45;
      }
      rafId = requestAnimationFrame(tick);
      return;
    }

    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;
      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = n.red ? "rgba(255, 42, 59, 0.75)" : "rgba(92, 141, 255, 0.75)";
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const dx = n.x - m.x;
        const dy = n.y - m.y;
        const dist = dx * dx + dy * dy;
        if (dist < 18000) {
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(37, 99, 255, ${(1 - dist / 18000) * 0.16})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    rafId = requestAnimationFrame(tick);
  };

  tick();

  document.addEventListener("visibilitychange", () => {
    if (document.hidden && rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!document.hidden && !rafId) {
      tick();
    }
  });
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    playHudBlip(820, 0.06);
    const email = btn.dataset.email || "yeto.aberasturi@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = "Copied!";
      showHudToast("✓ EMAIL COPIED TO CLIPBOARD");
      setTimeout(() => {
        btn.textContent = "Copy Email";
      }, 2200);
    } catch {
      btn.textContent = email;
    }
  });
}

function initContactForm() {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("form-status");
  const submitBtn = document.getElementById("submit-btn");
  const sonarStateEl = document.getElementById("sonar-state");
  const signalBars = document.querySelectorAll("#signal-bars span");
  const uplinkReadout = document.getElementById("uplink-readout");
  const uplinkDot = document.getElementById("uplink-dot");
  const txProgress = document.getElementById("tx-progress");
  const txFill = document.getElementById("tx-progress-fill");
  const step1 = document.getElementById("tx-step-1");
  const step2 = document.getElementById("tx-step-2");
  const step3 = document.getElementById("tx-step-3");
  const globeCanvas = document.getElementById("contact-globe-canvas");
  if (!form || !statusEl || !submitBtn) return;

  let globeBoost = 0;

  // Live 60fps 3D Rotating Wireframe Satellite Globe + Global Signal Arcs
  if (globeCanvas && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const gctx = globeCanvas.getContext("2d");
    let rot = 0;
    let pulse = 0;

    // 3D sphere points
    const latLines = [-50, -25, 0, 25, 50];
    const lonCount = 10;
    const hubs = [
      { lat: 10, lon: 124, cebu: true }, // Cebu City, PH
      { lat: 35, lon: 139 }, // Tokyo
      { lat: 1, lon: 103 }, // Singapore
      { lat: 37, lon: -122 }, // San Francisco
      { lat: 51, lon: 0 }, // London
      { lat: -33, lon: 151 }, // Sydney
    ];

    const project = (latDeg, lonDeg, R, cx, cy) => {
      const lat = (latDeg * Math.PI) / 180;
      const lon = ((lonDeg * Math.PI) / 180) + rot;
      const x = R * Math.cos(lat) * Math.sin(lon);
      const y = -R * Math.sin(lat);
      const z = R * Math.cos(lat) * Math.cos(lon);
      return { x: cx + x, y: cy + y, z };
    };

    const drawGlobe = () => {
      const rect = globeCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const W = Math.max(260, rect.width || 440);
      const H = Math.max(160, rect.height || 196);
      if (globeCanvas.width !== Math.floor(W * dpr) || globeCanvas.height !== Math.floor(H * dpr)) {
        globeCanvas.width = Math.floor(W * dpr);
        globeCanvas.height = Math.floor(H * dpr);
      }
      gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gctx.clearRect(0, 0, W, H);

      globeBoost *= 0.94;
      rot += 0.0065 + globeBoost * 0.025;
      pulse += 0.05;

      const cx = W * 0.5;
      const cy = H * 0.52;
      const R = Math.min(W, H) * 0.41;

      // Outer atmospheric glow ring
      const halo = gctx.createRadialGradient(cx, cy, R * 0.65, cx, cy, R * 1.3);
      halo.addColorStop(0, "rgba(37, 99, 255, 0.16)");
      halo.addColorStop(1, "transparent");
      gctx.fillStyle = halo;
      gctx.beginPath();
      gctx.arc(cx, cy, R * 1.3, 0, Math.PI * 2);
      gctx.fill();

      // Sphere outline
      gctx.beginPath();
      gctx.arc(cx, cy, R, 0, Math.PI * 2);
      gctx.strokeStyle = "rgba(92, 141, 255, 0.34)";
      gctx.lineWidth = 1.2;
      gctx.stroke();

      // Latitude rings
      latLines.forEach((latDeg) => {
        gctx.beginPath();
        let started = false;
        for (let a = 0; a <= 360; a += 12) {
          const p = project(latDeg, a, R, cx, cy);
          if (p.z >= -R * 0.15) {
            if (!started) { gctx.moveTo(p.x, p.y); started = true; }
            else gctx.lineTo(p.x, p.y);
          } else {
            started = false;
          }
        }
        gctx.strokeStyle = "rgba(92, 141, 255, 0.18)";
        gctx.lineWidth = 0.9;
        gctx.stroke();
      });

      // Longitude meridians
      for (let i = 0; i < lonCount; i++) {
        const lonDeg = (i * 360) / lonCount;
        gctx.beginPath();
        let started = false;
        for (let lat = -84; lat <= 84; lat += 10) {
          const p = project(lat, lonDeg, R, cx, cy);
          if (p.z >= -R * 0.1) {
            if (!started) { gctx.moveTo(p.x, p.y); started = true; }
            else gctx.lineTo(p.x, p.y);
          } else {
            started = false;
          }
        }
        gctx.strokeStyle = "rgba(92, 141, 255, 0.16)";
        gctx.lineWidth = 0.9;
        gctx.stroke();
      }

      // Signal arcs radiating from Cebu PH to global hubs
      const cebuPt = project(hubs[0].lat, hubs[0].lon, R, cx, cy);
      hubs.forEach((h, idx) => {
        const pt = project(h.lat, h.lon, R, cx, cy);
        if (idx > 0 && cebuPt.z > -R * 0.25 && pt.z > -R * 0.25) {
          const midX = (cebuPt.x + pt.x) / 2;
          const midY = (cebuPt.y + pt.y) / 2 - 22;
          gctx.beginPath();
          gctx.moveTo(cebuPt.x, cebuPt.y);
          gctx.quadraticCurveTo(midX, midY, pt.x, pt.y);
          gctx.strokeStyle = globeBoost > 0.2 ? "rgba(74, 222, 128, 0.75)" : "rgba(92, 141, 255, 0.42)";
          gctx.lineWidth = globeBoost > 0.2 ? 1.8 : 1.1;
          gctx.stroke();

          // Traveling packet along arc
          const t = (pulse * 0.25 + idx * 0.21) % 1;
          const px = (1 - t) * (1 - t) * cebuPt.x + 2 * (1 - t) * t * midX + t * t * pt.x;
          const py = (1 - t) * (1 - t) * cebuPt.y + 2 * (1 - t) * t * midY + t * t * pt.y;
          gctx.beginPath();
          gctx.arc(px, py, 2.2, 0, Math.PI * 2);
          gctx.fillStyle = "#4ADE80";
          gctx.fill();
        }

        if (pt.z > 0) {
          gctx.beginPath();
          gctx.arc(pt.x, pt.y, h.cebu ? 4.2 : 2.6, 0, Math.PI * 2);
          gctx.fillStyle = h.cebu ? "#FF2A3B" : "#4ADE80";
          gctx.fill();

          if (h.cebu) {
            const ringR = 5 + ((pulse * 6) % 14);
            gctx.beginPath();
            gctx.arc(pt.x, pt.y, ringR, 0, Math.PI * 2);
            gctx.strokeStyle = `rgba(255, 42, 59, ${1 - ringR / 19})`;
            gctx.lineWidth = 1.4;
            gctx.stroke();
          }
        }
      });

      requestAnimationFrame(drawGlobe);
    };

    requestAnimationFrame(drawGlobe);
  }

  const updateSignalMeter = () => {
    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const type = form.elements.projectType.value;
    const message = form.elements.message.value.trim();

    const ok1 = name.length >= 2;
    const ok2 = email.includes("@") && email.includes(".");
    const ok3 = message.length >= 8;

    if (step1) step1.classList.toggle("is-done", ok1);
    if (step2) step2.classList.toggle("is-done", ok2);
    if (step3) step3.classList.toggle("is-done", ok3);

    const filled = Number(ok1) + Number(ok2) + Number(ok3);
    const pct = Math.round((filled / 3) * 100);
    const litCount = filled === 0 ? 1 : filled === 1 ? 2 : filled === 2 ? 4 : 5;
    signalBars.forEach((bar, i) => bar.classList.toggle("is-lit", i < litCount));

    globeBoost = Math.min(1, globeBoost + 0.32);

    if (sonarStateEl) {
      sonarStateEl.textContent =
        pct === 100
          ? "SIGNAL LOCKED · 100% READY TO TRANSMIT"
          : `SIGNAL CHARGING · ${pct}% LOCKED`;
    }

    if (uplinkDot) uplinkDot.classList.toggle("is-locked", pct === 100);
    if (uplinkReadout) {
      uplinkReadout.textContent =
        pct === 100
          ? `UPLINK: ${name.toUpperCase()} → YETO [${type.toUpperCase()}] · READY`
          : name
            ? `UPLINK: ${name.toUpperCase()} · COMPLETE FIELDS (${pct}%)`
            : "UPLINK: STANDBY · ENTER BRIEF TO LOCK SIGNAL";
    }
  };

  ["input", "change"].forEach((ev) => form.addEventListener(ev, updateSignalMeter));
  updateSignalMeter();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusEl.className = "form-status";
    statusEl.textContent = "";

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const projectType = form.elements.projectType.value;
    const message = form.elements.message.value.trim();
    const botField = form.elements["bot-field"]?.value || "";

    if (botField) return;

    if (!name || !email || !email.includes("@") || !message) {
      statusEl.classList.add("is-error");
      statusEl.textContent = "Please fill in your name, valid email, and project brief.";
      return;
    }

    submitBtn.disabled = true;
    const originalBtnHtml = submitBtn.innerHTML;
    submitBtn.textContent = "Transmitting...";
    if (txProgress && txFill) {
      txProgress.hidden = false;
      txFill.style.width = "35%";
    }
    if (uplinkReadout) uplinkReadout.textContent = "TRANSMITTING PACKET TO GMAIL RELAY...";

    try {
      const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);

      // Build FormData for FormSubmit direct Gmail relay
      const fd = new FormData(form);
      fd.set("_subject", `New Portfolio Inquiry (${projectType}) — ${name}`);
      fd.set("_replyto", email);
      fd.set("_template", "table");
      fd.set("_captcha", "false");

      const sendFormSubmit = async () => {
        const controller = new AbortController();
        const tid = setTimeout(() => controller.abort(), 25000);
        try {
          const res = await fetch("https://formsubmit.co/ajax/yeto.aberasturi@gmail.com", {
            method: "POST",
            headers: { Accept: "application/json" },
            body: fd,
            signal: controller.signal,
          });
          clearTimeout(tid);
          const data = await res.json().catch(() => ({}));
          return { ok: res.ok, data };
        } catch {
          clearTimeout(tid);
          return { ok: false, data: {} };
        }
      };

      let delivered = false;
      let needsActivate = false;

      if (!isLocal) {
        // Primary on live Netlify: instant native Netlify Forms POST (<300ms, never times out)
        const encoded = new URLSearchParams(new FormData(form)).toString();
        const netlifyRes = await fetch("/", {
          method: "POST",
          headers: { "Content-Type": "application/x-www-form-urlencoded" },
          body: encoded,
        });
        if (txFill) txFill.style.width = "75%";
        if (netlifyRes.ok) delivered = true;

        // Fire FormSubmit Gmail relay in background (never blocks or times out the UI)
        sendFormSubmit().then((fs) => {
          if (fs.ok && String(fs.data?.message || "").toLowerCase().includes("activate")) {
            statusEl.textContent =
              "Saved! Also check yeto.aberasturi@gmail.com to click FormSubmit's one-time activation link.";
          }
        });
      } else {
        // Local preview: await FormSubmit directly
        const fs = await sendFormSubmit();
        if (txFill) txFill.style.width = "85%";
        delivered = fs.ok;
        needsActivate = String(fs.data?.message || "").toLowerCase().includes("activate");
      }

      if (delivered) {
        if (txFill) txFill.style.width = "100%";
        playHudBlip(920, 0.1, "sine");
        statusEl.classList.add("is-success");
        statusEl.textContent = needsActivate
          ? "Check yeto.aberasturi@gmail.com to click FormSubmit's one-time activation link!"
          : "Transmission received! Yeto will reply to your email shortly.";
        showHudToast("✓ TRANSMISSION DELIVERED");
        if (uplinkReadout) uplinkReadout.textContent = "UPLINK COMPLETE · DELIVERED TO YETO ✓";
        form.reset();
        setTimeout(() => {
          if (txProgress && txFill) {
            txProgress.hidden = true;
            txFill.style.width = "0%";
          }
          updateSignalMeter();
        }, 2600);
      } else {
        throw new Error("Delivery failed");
      }
    } catch {
      if (txProgress && txFill) {
        txProgress.hidden = true;
        txFill.style.width = "0%";
      }
      statusEl.classList.add("is-error");
      statusEl.textContent =
        "Could not send right now — click 'Email Yeto Directly ↗' to email immediately.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnHtml;
    }
  });
}
