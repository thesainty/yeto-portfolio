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
    logoImage: "assets/logos/hesreal.jpg",
    logoSlotHint: "",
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
    logoImage: "assets/logos/aplus.jpg",
    logoSlotHint: "",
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
    logoImage: "assets/logos/rockmaster.jpg",
    logoSlotHint: "",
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
    logoImage: "assets/logos/pumpngo.jpg",
    logoSlotHint: "",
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
    logoImage: "assets/logos/spacedepot.jpg",
    logoFullBleed: true,
    logoSlotHint: "",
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

  const safeInit = (fn) => {
    try {
      fn();
    } catch (err) {
      console.warn("[YETO-OS] Module init warning:", fn.name, err);
    }
  };

  safeInit(() => renderFacecards("all"));
  safeInit(renderServices);
  safeInit(renderExperience);
  safeInit(initFilters);
  safeInit(initMobileMenu);
  safeInit(initEarlierRolesToggle);
  safeInit(initDialog);
  safeInit(initCopyEmail);
  safeInit(initContactForm);
  safeInit(initSfxToggle);
  safeInit(initHudCanvas);
  safeInit(initDosTerminal);
  safeInit(initJavaShowcaseAnimation);
  safeInit(initHosakuMicrobeAnimation);
  safeInit(initThemeSwitcher);
  safeInit(initCardTiltAndMagnetics);
  safeInit(initCommandPalette);
  safeInit(initMissionPresets);
  safeInit(initLogoKeycapAnimation);
  safeInit(initAboutLoadoutFeatures);
  safeInit(initGameOsRouter);
  safeInit(initCrtPreloader);
  safeInit(initHudCursor);
  safeInit(initOverdriveEasterEgg);
  safeInit(initPowerFeatures11To20);
  safeInit(initFiveExtraFeatures);
  safeInit(initSevenFinalFeatures);
  safeInit(initSevenAddOns);
  safeInit(initBibleVerseRibbon);
  safeInit(initTenFinalPolish);
  safeInit(initGsapAnimations);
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

function initGameOsRouter() {
  const views = Array.from(document.querySelectorAll(".os-view"));
  const navLinks = Array.from(document.querySelectorAll("[data-nav]"));
  const dockItems = Array.from(document.querySelectorAll("#mobile-dock .dock-item"));
  const aboutTabs = Array.from(document.querySelectorAll(".about-subtab"));
  const aboutPanes = Array.from(document.querySelectorAll(".about-pane"));
  const wipeEl = document.getElementById("cyber-wipe");
  const swipeGlow = document.getElementById("swipe-edge-glow");
  const viewOrder = ["home", "work", "services", "about", "contact"];
  const validViews = new Set(views.map((v) => v.dataset.view));
  let currentView = "home";

  const switchAboutTab = (tabId = "profile") => {
    const normalized = tabId === "journey" ? "experience" : tabId;
    const target = ["profile", "experience", "hosaku"].includes(normalized) ? normalized : "profile";
    document.documentElement.setAttribute("data-about-tab", target);
    aboutTabs.forEach((btn) => {
      const active = btn.dataset.aboutTab === target;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
      if (active && window.innerWidth <= 720) {
        btn.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      }
    });
    aboutPanes.forEach((pane) => {
      pane.classList.toggle("is-active", pane.dataset.aboutPane === target);
    });
    requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
  };

  aboutTabs.forEach((btn) => {
    btn.addEventListener("click", () => {
      playHudBlip(740, 0.045);
      switchAboutTab(btn.dataset.aboutTab);
    });
  });

  const fireCyberWipe = (dir) => {
    if (!wipeEl) return;
    wipeEl.classList.remove("sweep-right", "sweep-left");
    void wipeEl.offsetWidth;
    wipeEl.classList.add(dir >= 0 ? "sweep-right" : "sweep-left");
  };

  const navigate = (rawView, subTab = null, updateHash = true) => {
    const aliasMap = {
      top: "home",
      home: "home",
      work: "work",
      "facecard-grid": "work",
      services: "services",
      about: "about",
      hosaku: "about",
      "experience-list": "about",
      contact: "contact",
    };

    let target = aliasMap[rawView] || (validViews.has(rawView) ? rawView : "home");
    let resolvedSub = subTab;
    if (rawView === "hosaku" && !resolvedSub) resolvedSub = "hosaku";
    if (rawView === "experience-list" && !resolvedSub) resolvedSub = "journey";

    const prevIdx = viewOrder.indexOf(currentView);
    const nextIdx = viewOrder.indexOf(target);
    const dir = nextIdx >= prevIdx ? 1 : -1;
    const changed = target !== currentView;
    currentView = target;

    // #4 Dynamic Ambient Aura per Screen + Mobile Screen Bar Sync
    document.documentElement.setAttribute("data-active-view", target);
    const msbIndex = document.getElementById("msb-index");
    const msbName = document.getElementById("msb-name");
    const screenNames = {
      home: "HOME DECK",
      work: "WORK ARCHIVE",
      services: "3D SKILL REVOLVER",
      about: "ABOUT YETO",
      contact: "ORBITAL COMMS",
    };
    if (msbIndex) msbIndex.textContent = `0${Math.max(1, nextIdx + 1)} / 05`;
    if (msbName) msbName.textContent = screenNames[target] || target.toUpperCase();

    if (changed) {
      fireCyberWipe(dir);
      const dock = document.getElementById("mobile-dock");
      if (dock) {
        dock.classList.add("is-pulsing");
        setTimeout(() => dock.classList.remove("is-pulsing"), 380);
      }
    }

    views.forEach((sec) => {
      const isActive = sec.dataset.view === target;
      sec.classList.remove("enter-from-right", "enter-from-left");
      sec.classList.toggle("is-active", isActive);
      if (isActive && changed) {
        sec.classList.add(dir >= 0 ? "enter-from-right" : "enter-from-left");
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle("is-active", link.dataset.nav === target);
    });

    dockItems.forEach((item) => {
      item.classList.toggle("is-active", item.dataset.dock === target);
    });

    if (target === "about") {
      switchAboutTab(resolvedSub || "profile");
    }

    // Close mobile menu if open
    const mobileMenu = document.getElementById("mobile-menu");
    const menuToggle = document.getElementById("menu-toggle");
    if (mobileMenu && !mobileMenu.hidden) {
      mobileMenu.hidden = true;
      menuToggle?.setAttribute("aria-expanded", "false");
    }

    if (updateHash && window.location.hash !== `#${target}`) {
      try {
        window.history.pushState(null, "", `#${target}`);
      } catch {
        window.location.hash = `#${target}`;
      }
    }

    window.scrollTo(0, 0);

    // #6 Track Explored Screens (5/5 Trophy Celebration)
    if (!window._yetoExplored) window._yetoExplored = new Set();
    window._yetoExplored.add(target);
    const expEl = document.getElementById("footer-explored-pill");
    if (expEl) expEl.textContent = `EXPLORED: ${window._yetoExplored.size}/5`;
    if (window._yetoExplored.size === 5 && !window._yetoFullDeckWon) {
      window._yetoFullDeckWon = true;
      window.unlockYetoTrophy?.("FULL DECK EXPLORER");
      window.triggerYetoOverdrive?.();
    }

    // Re-measure canvases & trigger decode reveal inside the newly visible screen
    requestAnimationFrame(() => {
      window.dispatchEvent(new Event("resize"));
      const activeTitle = document.querySelector(`.os-view[data-view="${target}"] .section-title`);
      if (activeTitle && typeof window.decodeYetoTitle === "function") {
        window.decodeYetoTitle(activeTitle);
      }
    });
  };

  window.navigateYetoView = (view, subTab) => navigate(view, subTab, true);

  // Intercept internal hash links cleanly for instant Game-OS switching + Active Dock Double-Tap Scroll-to-Top
  document.addEventListener("click", (e) => {
    const link = e.target.closest('a[href^="#"]');
    if (!link) return;
    const hash = (link.getAttribute("href") || "").replace(/^#/, "").trim();
    if (!hash) return;
    if (
      validViews.has(hash) ||
      hash === "top" ||
      hash === "hosaku" ||
      hash === "experience-list" ||
      hash === "facecard-grid"
    ) {
      e.preventDefault();
      if (link.closest("#mobile-dock") && hash === currentView) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }
      playHudBlip(760, 0.045);
      navigate(hash, null, true);
    }
  });

  // #2 Keyboard Arrow & Number Navigation (1-5 and Left/Right Arrows)
  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (document.querySelector("dialog[open]") || !document.getElementById("brand-drawer")?.hidden) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;

    if (e.key >= "1" && e.key <= "5") {
      const idx = Number(e.key) - 1;
      if (viewOrder[idx]) {
        e.preventDefault();
        playHudBlip(760 + idx * 35, 0.045);
        navigate(viewOrder[idx], null, true);
      }
    } else if (e.key === "ArrowRight") {
      const idx = (viewOrder.indexOf(currentView) + 1) % viewOrder.length;
      playHudBlip(800, 0.045);
      navigate(viewOrder[idx], null, true);
    } else if (e.key === "ArrowLeft") {
      const idx = (viewOrder.indexOf(currentView) - 1 + viewOrder.length) % viewOrder.length;
      playHudBlip(680, 0.045);
      navigate(viewOrder[idx], null, true);
    }
  });

  // #10 Mobile Swipe-to-Switch Screens
  let touchStartX = 0;
  let touchStartY = 0;
  let touchIgnored = false;
  document.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length !== 1) return;
      touchIgnored = Boolean(
        e.target.closest(
          ".quest-rail-wrap, .skill-revolver-stage, .dos-chips, .filter-bar, .scope-chip-grid, .pillar-tabs, .preset-chips, .about-subtabs, input, textarea, select, canvas, .brand-drawer"
        )
      );
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    },
    { passive: true }
  );

  document.addEventListener(
    "touchend",
    (e) => {
      if (touchIgnored || !e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      if (Math.abs(dx) > 68 && Math.abs(dx) > Math.abs(dy) * 1.55) {
        const cur = viewOrder.indexOf(currentView);
        const next = dx < 0 ? (cur + 1) % viewOrder.length : (cur - 1 + viewOrder.length) % viewOrder.length;
        if (swipeGlow) {
          swipeGlow.classList.remove("glow-left", "glow-right");
          swipeGlow.classList.add(dx < 0 ? "glow-right" : "glow-left");
          setTimeout(() => swipeGlow.classList.remove("glow-left", "glow-right"), 300);
        }
        playHudBlip(dx < 0 ? 800 : 660, 0.045);
        navigate(viewOrder[next], null, true);
      }
    },
    { passive: true }
  );

  // #9 Cebu Radar Ping Live Status Popover
  const radarBtn = document.getElementById("cebu-radar-btn");
  const radarPop = document.getElementById("cebu-radar-popover");
  const radarClock = document.getElementById("radar-pop-clock");
  const radarBookBtn = document.getElementById("radar-book-btn");
  if (radarBtn && radarPop) {
    const syncRadarClock = () => {
      if (!radarClock) return;
      try {
        const str = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Manila",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(new Date());
        radarClock.textContent = `${str} PHT`;
      } catch {
        radarClock.textContent = "UTC+8 PHT";
      }
    };
    syncRadarClock();
    setInterval(syncRadarClock, 15000);

    radarBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const willOpen = radarPop.hidden;
      radarPop.hidden = !willOpen;
      radarBtn.setAttribute("aria-expanded", String(willOpen));
      playHudBlip(willOpen ? 820 : 580, 0.045);
    });

    document.addEventListener("click", (e) => {
      if (!radarPop.hidden && !radarPop.contains(e.target) && !radarBtn.contains(e.target)) {
        radarPop.hidden = true;
        radarBtn.setAttribute("aria-expanded", "false");
      }
    });

    radarBookBtn?.addEventListener("click", () => {
      radarPop.hidden = true;
      radarBtn.setAttribute("aria-expanded", "false");
      playHudBlip(880, 0.055);
      navigate("contact", null, true);
    });
  }

  window.addEventListener("hashchange", () => {
    const hash = (window.location.hash || "#home").replace(/^#/, "");
    navigate(hash, null, false);
  });

  // Boot into URL hash (or default Home screen)
  const initialHash = (window.location.hash || "#home").replace(/^#/, "");
  navigate(initialHash, null, false);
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

    const logoBoxCls = `facecard-logo-box${brand.logoImage ? " has-logo" : ""}${brand.logoFullBleed ? " is-fullbleed" : ""}`;
    card.innerHTML = `
      ${bgHtml}
      <span class="facecard-sheen" aria-hidden="true"></span>
      <div class="${logoBoxCls}">${logoHtml}</div>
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
  const deckWrap = document.getElementById("constellation-nodes");
  const dotsWrap = document.getElementById("revolver-dots");
  const reactorCanvas = document.getElementById("skill-reactor-canvas");
  const prevBtn = document.getElementById("revolver-prev-btn");
  const nextBtn = document.getElementById("revolver-next-btn");
  const scanBtn = document.getElementById("reactor-scan-btn");
  const inspector = document.getElementById("skill-inspector");
  const countEl = document.getElementById("loadout-count");
  const chipsEl = document.getElementById("loadout-chips");
  const deployBtn = document.getElementById("deploy-loadout-btn");
  if (!deckWrap || !inspector) return;

  let selectedIdx = 0;
  let plasmaSurge = 0;
  let autoScan = false;
  let scanTimer = null;
  const equipped = new Set(["app-dev"]);

  // Build 6 sculpted 3D Revolver Cards once (no DOM thrash on spin!)
  deckWrap.innerHTML = SERVICES.map((s, idx) => `
    <article class="revolver-card" data-skill-idx="${idx}" tabindex="0" role="button" aria-label="Select ${s.title}">
      <span class="revolver-card-sheen" aria-hidden="true"></span>
      <span class="revolver-card-watermark" aria-hidden="true">0${idx + 1}</span>
      <div>
        <div class="revolver-card-top">
          <span class="revolver-num">MODULE 0${idx + 1}</span>
          <span class="revolver-eq-badge" data-eq-badge="${s.id}" hidden>✓ EQUIPPED</span>
        </div>
        <div class="revolver-icon-box" aria-hidden="true">${s.icon}</div>
        <span class="revolver-tier">${s.tier}</span>
        <h4 class="revolver-title">${s.shortName}</h4>
      </div>
      <div class="revolver-mastery-row">
        <div class="revolver-bar"><i style="width:${s.mastery}%"></i></div>
        <span class="revolver-pct">${s.mastery}%</span>
      </div>
    </article>
  `).join("");

  if (dotsWrap) {
    dotsWrap.innerHTML = SERVICES.map(
      (s, idx) =>
        `<button type="button" class="revolver-dot" data-dot-idx="${idx}" aria-label="${s.shortName}"></button>`
    ).join("");
  }

  const cards = Array.from(deckWrap.querySelectorAll(".revolver-card"));
  const dots = dotsWrap ? Array.from(dotsWrap.querySelectorAll(".revolver-dot")) : [];

  // 60fps Ambient Plasma Wave & Orbital Rings behind 3D Revolver (pauses when off-screen!)
  if (reactorCanvas) {
    const rctx = reactorCanvas.getContext("2d");
    let t = 0;

    const drawPlasma = () => {
      const activeView = document.documentElement.getAttribute("data-active-view");
      if (activeView === "services") {
        const rect = reactorCanvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const W = Math.max(300, rect.width || 600);
        const H = Math.max(300, rect.height || 468);
        if (reactorCanvas.width !== Math.floor(W * dpr) || reactorCanvas.height !== Math.floor(H * dpr)) {
          reactorCanvas.width = Math.floor(W * dpr);
          reactorCanvas.height = Math.floor(H * dpr);
        }
        rctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        rctx.clearRect(0, 0, W, H);

        t += 0.022;
        plasmaSurge *= 0.91;

        const cx = W * 0.5;
        const cy = H * 0.52;

        // Perspective floor grid waves
        for (let wave = 0; wave < 3; wave++) {
          rctx.beginPath();
          for (let x = 0; x <= W; x += 12) {
            const y =
              cy +
              48 +
              wave * 24 +
              Math.sin(x * 0.015 + t * (1.2 + wave * 0.4) + selectedIdx) * (14 + plasmaSurge * 18);
            if (x === 0) rctx.moveTo(x, y);
            else rctx.lineTo(x, y);
          }
          rctx.strokeStyle =
            wave === 0
              ? `rgba(92, 141, 255, ${0.32 + plasmaSurge * 0.3})`
              : wave === 1
                ? `rgba(74, 222, 128, ${0.24 + plasmaSurge * 0.25})`
                : `rgba(255, 42, 59, ${0.22 + plasmaSurge * 0.25})`;
          rctx.lineWidth = wave === 0 ? 2 : 1.3;
          rctx.stroke();
        }

        // Halo pulse behind center card
        const r = 115 + Math.sin(t * 2) * 8 + plasmaSurge * 28;
        const grad = rctx.createRadialGradient(cx, cy - 10, 10, cx, cy - 10, r);
        grad.addColorStop(0, `rgba(37, 99, 255, ${0.28 + plasmaSurge * 0.25})`);
        grad.addColorStop(0.6, `rgba(255, 42, 59, ${0.09 + plasmaSurge * 0.1})`);
        grad.addColorStop(1, "transparent");
        rctx.fillStyle = grad;
        rctx.beginPath();
        rctx.arc(cx, cy - 10, r, 0, Math.PI * 2);
        rctx.fill();
      }
      requestAnimationFrame(drawPlasma);
    };

    requestAnimationFrame(drawPlasma);
  }

  // GPU-only GSAP 3D Fan / CoverFlow Revolver positioning
  const layoutRevolver = () => {
    const n = SERVICES.length;
    const spread = window.innerWidth < 640 ? 115 : 168;

    cards.forEach((card, idx) => {
      let diff = idx - selectedIdx;
      if (diff > n / 2) diff -= n;
      if (diff < -n / 2) diff += n;

      const abs = Math.abs(diff);
      const isFront = diff === 0;
      const s = SERVICES[idx];
      const isEq = equipped.has(s.id);

      card.classList.toggle("is-front", isFront);
      card.classList.toggle("is-equipped", isEq);
      const badge = card.querySelector(`[data-eq-badge="${s.id}"]`);
      if (badge) badge.hidden = !isEq;

      const x = diff * spread;
      const z = -abs * 135;
      const rotY = Math.max(-46, Math.min(46, diff * -26));
      const scale = isFront ? 1.04 : Math.max(0.7, 1 - abs * 0.14);
      const opacity = abs > 2 ? 0 : isFront ? 1 : Math.max(0.32, 0.82 - abs * 0.24);

      card.style.zIndex = String(20 - abs);
      card.style.pointerEvents = abs > 2 ? "none" : "auto";

      if (window.gsap) {
        window.gsap.to(card, {
          x,
          z,
          rotationY: rotY,
          scale,
          opacity,
          duration: 0.58,
          ease: "power3.out",
          overwrite: "auto",
        });
      } else {
        card.style.transform = `translate3d(${x}px, 0, ${z}px) rotateY(${rotY}deg) scale(${scale})`;
        card.style.opacity = String(opacity);
      }
    });

    dots.forEach((d, idx) => d.classList.toggle("is-active", idx === selectedIdx));
  };

  const spawnXpPopup = (btnEl, text) => {
    if (!btnEl) return;
    const rect = btnEl.getBoundingClientRect();
    const pop = document.createElement("span");
    pop.className = "xp-float-pop";
    pop.textContent = text;
    pop.style.left = `${rect.left + rect.width / 2}px`;
    pop.style.top = `${rect.top}px`;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 980);
  };

  const renderInspector = () => {
    const s = SERVICES[selectedIdx];
    const isEq = equipped.has(s.id);
    const circ = 163.36;
    const offset = circ * (1 - s.mastery / 100);

    inspector.innerHTML = `
      <div>
        <div class="inspector-top">
          <div style="display:flex;align-items:center;gap:0.75rem;">
            <div class="inspector-icon" aria-hidden="true">${s.icon}</div>
            <div>
              <span class="inspector-tier">${s.tier}</span>
              <h3 class="inspector-title" style="margin:0.15rem 0 0;">${s.title}</h3>
            </div>
          </div>
          <div class="inspector-gauge-wrap" aria-label="Skill Mastery ${s.mastery}%">
            <svg class="inspector-gauge-svg" width="64" height="64" viewBox="0 0 64 64">
              <circle cx="32" cy="32" r="26" class="gauge-track"></circle>
              <circle cx="32" cy="32" r="26" class="gauge-fill" style="stroke-dashoffset: ${circ}"></circle>
            </svg>
            <span class="gauge-val">${s.mastery}%</span>
          </div>
        </div>
        <p class="inspector-desc" style="margin-top:0.85rem;">${s.desc}</p>
        <ul class="inspector-list">
          ${s.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </div>
      <div class="inspector-actions">
        <button type="button" class="btn-hud btn-blue btn-equip${isEq ? " is-equipped" : ""}" id="toggle-equip-btn">
          ${isEq ? "✓ Equipped in Loadout" : "+ Equip Skill"}
        </button>
        <button type="button" class="btn-hud btn-ghost" id="next-skill-btn">
          Next Card →
        </button>
      </div>
    `;

    requestAnimationFrame(() => {
      const fill = inspector.querySelector(".gauge-fill");
      if (fill) fill.style.strokeDashoffset = String(offset);
    });

    document.getElementById("toggle-equip-btn")?.addEventListener("click", (ev) => {
      const added = !equipped.has(s.id);
      if (added) equipped.add(s.id);
      else equipped.delete(s.id);
      plasmaSurge = 1.0;
      playHudBlip(added ? 880 : 520, 0.06);
      spawnXpPopup(ev.currentTarget, added ? "+1 SKILL EQUIPPED" : "−1 REMOVED");
      updateAll();
    });

    document.getElementById("next-skill-btn")?.addEventListener("click", () => {
      selectedIdx = (selectedIdx + 1) % SERVICES.length;
      plasmaSurge = 0.75;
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
        '<span class="loadout-empty">Spin the 3D Revolver and hit “+ Equip Skill” to build your custom project brief.</span>';
      return;
    }

    chipsEl.innerHTML = list
      .map((s) => `<span class="loadout-pill">✓ ${s.shortName}</span>`)
      .join("");
  };

  const updateAll = () => {
    layoutRevolver();
    renderInspector();
    renderLoadoutDock();
  };

  deckWrap.addEventListener("click", (e) => {
    const card = e.target.closest(".revolver-card");
    if (!card) return;
    selectedIdx = Number(card.dataset.skillIdx || 0);
    plasmaSurge = 0.9;
    playHudBlip(760, 0.045);
    updateAll();
  });

  dotsWrap?.addEventListener("click", (e) => {
    const dot = e.target.closest(".revolver-dot");
    if (!dot) return;
    selectedIdx = Number(dot.dataset.dotIdx || 0);
    plasmaSurge = 0.8;
    playHudBlip(740, 0.045);
    updateAll();
  });

  prevBtn?.addEventListener("click", () => {
    selectedIdx = (selectedIdx - 1 + SERVICES.length) % SERVICES.length;
    plasmaSurge = 0.75;
    playHudBlip(640, 0.045);
    updateAll();
  });

  nextBtn?.addEventListener("click", () => {
    selectedIdx = (selectedIdx + 1) % SERVICES.length;
    plasmaSurge = 0.75;
    playHudBlip(800, 0.045);
    updateAll();
  });

  scanBtn?.addEventListener("click", () => {
    autoScan = !autoScan;
    scanBtn.classList.toggle("is-on", autoScan);
    scanBtn.textContent = autoScan ? "⏸ SPINNING..." : "▶ AUTO-SPIN";
    playHudBlip(autoScan ? 860 : 540, 0.05);
    if (scanTimer) clearInterval(scanTimer);
    if (autoScan) {
      scanTimer = setInterval(() => {
        selectedIdx = (selectedIdx + 1) % SERVICES.length;
        plasmaSurge = 0.7;
        updateAll();
      }, 2800);
    }
  });

  window.addEventListener("resize", layoutRevolver);

  // Mobile Feature #6: Direct Touch Swipe on 3D Skill Revolver
  let revTouchX = 0;
  deckWrap.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) revTouchX = e.touches[0].clientX;
    },
    { passive: true }
  );
  deckWrap.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches.length) return;
      const dx = e.changedTouches[0].clientX - revTouchX;
      if (Math.abs(dx) > 42) {
        selectedIdx = dx < 0 ? (selectedIdx + 1) % SERVICES.length : (selectedIdx - 1 + SERVICES.length) % SERVICES.length;
        plasmaSurge = 0.85;
        playHudBlip(dx < 0 ? 800 : 660, 0.045);
        updateAll();
      }
    },
    { passive: true }
  );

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
      window.navigateYetoView?.("contact");
      setTimeout(() => msgEl?.focus(), 250);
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
  let autoTour = true;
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
            <span class="quest-cart-top">
              <span class="quest-dot">LVL ${String(item.lvl).padStart(2, "0")}</span>
              <span class="quest-led" aria-hidden="true"></span>
            </span>
            <span class="quest-year">${item.year}</span>
            <span class="quest-short">${item.short}</span>
          </button>
        `;
      })
      .join("");

    const cur = chrono[activeIdx];
    const backTags = {
      "ROUTE SALES": ["Territory Merchandising", "Retail Account Growth", "Stock Auditing"],
      "PAYROLL & FIELD": ["Construction Timekeeping", "DTR Computation", "Statutory Compliance"],
      "UTILITY ADMIN": ["Customer Account Ops", "Corporate Correspondence", "Records Management"],
      "HR & ADMIN": ["Recruitment Screening", "Onboarding & 201 Files", "Shift Tracking"],
      "CORPORATE SALES": ["Consultative Sales", "Group Benefits", "Executive Pitches"],
      "CO-FOUNDER": ["Agri-Biotech Strategy", "Farmer Education", "Nationwide Dealers"],
      "SAP MIGRATION": ["S4/HANA Data Validation", "Legacy Record Audit", "Workflow Cutover"],
      "ACTIVE MAIN QUEST": ["5-Brand Creative Desk", "CapCut & AI Visuals", "Meta Business Suite"],
    }[cur.era] || ["Operations", "Leadership", "Execution"];

    stageEl.innerHTML = `
      <div class="quest-flip-scene" title="Click to flip badge">
        <div class="quest-flip-card" id="quest-flip-card">
          <div class="quest-flip-face quest-flip-front">
            <div>
              <div class="quest-stage-top">
                <span class="quest-lvl-pill">LVL 0${cur.lvl} / 0${chrono.length}</span>
                <span class="quest-era-tag">${cur.era}</span>
                <button type="button" class="quest-flip-btn" id="quest-flip-btn">↻ FLIP BADGE</button>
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
          </div>
          <div class="quest-flip-face quest-flip-back">
            <div class="quest-stage-top">
              <span class="quest-lvl-pill">BADGE DETAILS · ${cur.year}</span>
              <button type="button" class="quest-flip-btn">↻ BACK TO FRONT</button>
            </div>
            <h4 class="quest-stage-role">${cur.org}</h4>
            <div class="quest-back-tags">${backTags.map((t) => `<span>▸ ${t}</span>`).join("")}</div>
            <span class="quest-xp-period">ERA: ${cur.era} · ${cur.period}</span>
          </div>
        </div>
      </div>
    `;

    const flipCard = document.getElementById("quest-flip-card");
    flipCard?.addEventListener("click", () => {
      autoTour = false;
      syncTourBtn();
      flipCard.classList.toggle("is-flipped");
      playHudBlip(820, 0.05);
    });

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
    if (window.innerWidth <= 720) {
      nodesEl.querySelector(".quest-node.is-active")?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
    }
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
  const drawer = document.getElementById("brand-drawer");
  const backdrop = document.getElementById("brand-drawer-backdrop");
  const closeBtn = document.getElementById("drawer-close");
  if (!drawer || !backdrop || !closeBtn) return;

  let lastTrigger = null;

  const closeDrawer = () => {
    drawer.hidden = true;
    backdrop.hidden = true;
    drawer.setAttribute("aria-hidden", "true");
    if (lastTrigger && typeof lastTrigger.focus === "function") lastTrigger.focus();
  };

  const openProject = (id, trigger) => {
    const project = FEATURED_APPS[id] || BRAND_FACECARDS.find((b) => b.id === id);
    if (!project) return;
    lastTrigger = trigger;
    playHudBlip(760, 0.06);

    const accent = project.accent || "#5C8DFF";
    const accentBar = document.getElementById("drawer-accent-bar");
    if (accentBar) accentBar.style.background = accent;

    document.getElementById("drawer-category").textContent = `${project.categoryLabel} · ${project.year}`;
    document.getElementById("drawer-title").textContent = project.title;
    document.getElementById("drawer-role").textContent = project.role;
    document.getElementById("drawer-summary").textContent = project.summary;

    // Render Visual Preview Banner (Backdrop + Real Logo) inside Drawer
    const bannerEl = document.getElementById("drawer-visual-banner");
    if (bannerEl) {
      if (project.backdropImage || project.logoImage) {
        bannerEl.hidden = false;
        bannerEl.innerHTML = `
          ${project.backdropImage ? `<img src="${project.backdropImage}" alt="" class="drawer-visual-bg" loading="lazy" />` : ""}
          ${project.logoImage ? `<img src="${project.logoImage}" alt="${project.title} logo" class="drawer-visual-logo${project.logoFullBleed ? " is-fullbleed" : ""}" />` : ""}
        `;
      } else {
        bannerEl.hidden = true;
        bannerEl.innerHTML = "";
      }
    }
    document.getElementById("drawer-deliverables").innerHTML = project.deliverables
      .map((d) => `<li>${d}</li>`)
      .join("");

    // Click-to-copy brand palette swatches
    const swatchesEl = document.getElementById("drawer-swatches");
    if (swatchesEl) {
      const palette = [accent, "#0B1020", "#F8FAFC"];
      swatchesEl.innerHTML = palette
        .map(
          (hex) =>
            `<button type="button" class="drawer-swatch" data-copy-hex="${hex}"><i style="background:${hex}"></i><span>${hex}</span></button>`
        )
        .join("");
      swatchesEl.querySelectorAll(".drawer-swatch").forEach((sw) => {
        sw.addEventListener("click", async () => {
          const hex = sw.dataset.copyHex || "";
          try { await navigator.clipboard.writeText(hex); } catch { /* ignore */ }
          playHudBlip(880, 0.045);
          showHudToast(`✓ COPIED BRAND HEX: ${hex}`);
        });
      });
    }

    const logoTipEl = document.getElementById("drawer-logo-tip");
    if (project.logoSlotHint) {
      logoTipEl.hidden = false;
      logoTipEl.textContent = `LOGO SLOT: Drop your logo at "${project.logoSlotHint}" and set logoImage in app.js.`;
    } else {
      logoTipEl.hidden = true;
    }

    const actionsEl = document.getElementById("drawer-actions");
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

    const inquireBtn = document.createElement("button");
    inquireBtn.type = "button";
    inquireBtn.className = "btn-hud btn-red";
    inquireBtn.textContent = "Request Similar Campaign →";
    inquireBtn.addEventListener("click", () => {
      closeDrawer();
      const msgEl = document.getElementById("sender-message");
      if (msgEl) {
        msgEl.value = `Hi Yeto! I saw your work on ${project.title} (${project.categoryLabel}) and would love to discuss a similar project:`;
      }
      window.navigateYetoView?.("contact");
      setTimeout(() => msgEl?.focus(), 250);
    });
    actionsEl.appendChild(inquireBtn);

    backdrop.hidden = false;
    drawer.hidden = false;
    drawer.setAttribute("aria-hidden", "false");
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-project-id]");
    if (trigger) openProject(trigger.dataset.projectId, trigger);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !drawer.hidden) {
      closeDrawer();
      return;
    }
    if (event.key === "Enter" || event.key === " ") {
      const trigger = event.target.closest(".facecard[data-project-id]");
      if (trigger) {
        event.preventDefault();
        openProject(trigger.dataset.projectId, trigger);
      }
    }
  });

  closeBtn.addEventListener("click", closeDrawer);
  backdrop.addEventListener("click", closeDrawer);

  // Mobile Feature #3: Swipe-Right to Dismiss Brand Spotlight Drawer
  let drTouchX = 0;
  drawer.addEventListener(
    "touchstart",
    (e) => {
      if (e.touches.length === 1) drTouchX = e.touches[0].clientX;
    },
    { passive: true }
  );
  drawer.addEventListener(
    "touchend",
    (e) => {
      if (!e.changedTouches.length) return;
      if (e.changedTouches[0].clientX - drTouchX > 65) closeDrawer();
    },
    { passive: true }
  );
}

/* ==========================================================================
   GSAP 3 + ScrollTrigger (GPU-Accelerated Transforms & Opacity Only)
   ========================================================================== */

function initGsapAnimations() {
  const prefersReduced = false;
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

  // Keep all stat bars filled immediately for instant Game-OS screen switches
  bars.forEach((bar) => {
    bar.style.width = `${bar.dataset.level || 90}%`;
  });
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
  const vizModeEl = document.getElementById("dos-viz-mode");
  const vizMetricEl = document.getElementById("dos-viz-metric");
  const sweepEl = document.getElementById("dos-crt-sweep");
  const segBtns = Array.from(document.querySelectorAll("#dos-scrubber .dos-seg"));
  if (!outputEl || !screenEl) return;

  const fireCrtGlitch = () => {
    if (sweepEl) {
      sweepEl.classList.remove("is-sweeping");
      void sweepEl.offsetWidth;
      sweepEl.classList.add("is-sweeping");
    }
    screenEl.classList.remove("is-glitch");
    void screenEl.offsetWidth;
    screenEl.classList.add("is-glitch");
  };

  const syncScrubber = (idx) => {
    segBtns.forEach((btn, i) => {
      btn.classList.toggle("is-active", i === idx);
      btn.classList.toggle("is-done", i < idx);
    });
  };

  // Live pulse energy shared with the coding motion-graphics canvas
  let vizImpulse = 0.45;
  let activeActIndex = 0;

  const triggerVizPulse = (strength = 0.85) => {
    vizImpulse = Math.min(1.5, Math.max(vizImpulse, strength));
  };

  const prefersReduced = false;
  const LOOP_SECONDS = 120;
  let runToken = 0;
  let paused = false;
  let elapsedSec = 0;
  let timerInterval = null;

  const ACTS = [
    {
      label: "ACT 1/6 · HESREAL (2025–NOW)",
      vizMode: "ERA 01 // 5-BRAND SIGNAL SYNC",
      vizMetric: "HESREAL 5-BRAND DESK · 2025–NOW",
      clearBefore: true,
      lines: [
        { text: "YETO-DOS v2.6 // CAREER EXPERIENCE LOG (1999 – PRESENT)", cls: "sys", type: false, pause: 450 },
        { text: "C:\\YETO\\CAREER> load_role --active hesreal-group", cls: "cmd", type: true, speed: 34, pause: 350 },
        { progress: "Syncing 5 Corporate Brand Desks", cls: "ok", duration: 900 },
        { text: "[ACTIVE] Creative Communications Staff · HESREAL Group", cls: "ok", type: false, pause: 350 },
        { text: "  ▸ HESREAL · A-Plus · Rockmaster · Pump n' Go · SpaceDepot", cls: "sys", type: false, pause: 420 },
        { text: "  ▸ Stack: Canva Pro · CapCut · AI Visuals · Meta Suite", cls: "dim", type: false, pause: 420 },
        { card: { badge: "✓ VERIFIED · 2025–PRESENT", detail: "5 ACTIVE BRANDS · CEBU PH", accent: "#5C8DFF" }, pause: 2000 },
      ],
    },
    {
      label: "ACT 2/6 · CEBU AIRPORT SAP",
      vizMode: "ERA 02 // ENTERPRISE DATA MATRIX",
      vizMetric: "CEBU AIRPORT SAP · 2024",
      clearBefore: true,
      lines: [
        { text: "C:\\YETO\\CAREER> exec sap_migration.bat --cebu-airport", cls: "cmd", type: true, speed: 34, pause: 350 },
        { progress: "Auditing S4/HANA Legacy Datasets", cls: "sys", duration: 950 },
        { text: "[PROJECT] S4/HANA SAP Migration Project (May – Aug 2024)", cls: "ok", type: false, pause: 380 },
        { text: "ORG     :: Aboitiz GMR MEGAWIDE Cebu Airport Corp.", cls: "sys", type: false, pause: 380 },
        { text: "  ▸ Data validation, legacy auditing & cutover workflow", cls: "dim", type: false, pause: 420 },
        { card: { badge: "✓ CUTOVER VERIFIED · 2024", detail: "MCIA ENTERPRISE SAP S4/HANA", accent: "#22D3EE" }, pause: 2000 },
      ],
    },
    {
      label: "ACT 3/6 · HOSAKU VENTURE",
      vizMode: "ERA 03 // BIO-SOIL PULSE WAVE",
      vizMetric: "HOSAKU VENTURE · 2015–2023",
      clearBefore: true,
      lines: [
        { text: "C:\\YETO\\CAREER> run venture_log.exe --hosaku", cls: "cmd", type: true, speed: 34, pause: 350 },
        { progress: "Deploying Microbial Agri-Tech Network", cls: "ok", duration: 900 },
        { text: "[VENTURE] Co-Founder / Sales & Marketing Head (2015–2023)", cls: "ok", type: false, pause: 380 },
        { text: "ORG     :: Applied Bio-Solutions Philippines Inc. (Hosaku)", cls: "sys", type: false, pause: 380 },
        { text: "  ▸ Nationwide dealer partnerships & farmer soil-test trials", cls: "dim", type: false, pause: 420 },
        { card: { badge: "🏆 ACHIEVEMENT: CO-FOUNDER", detail: "8 YRS · AGRI-BIOTECH VENTURE", accent: "#4ADE80" }, pause: 2000 },
      ],
    },
    {
      label: "ACT 4/6 · PHILAM LIFE (AIA)",
      vizMode: "ERA 04 // EXECUTIVE GROWTH CURVE",
      vizMetric: "PHILAM LIFE AIA · 2011–2014",
      clearBefore: true,
      lines: [
        { text: "C:\\YETO\\CAREER> query corporate_sales.db --philam-aia", cls: "cmd", type: true, speed: 34, pause: 350 },
        { progress: "Compiling Corporate Consultative Portfolio", cls: "warn", duration: 850 },
        { text: "[ROLE] Business Development Manager (Sep 2011 – May 2014)", cls: "ok", type: false, pause: 380 },
        { text: "ORG  :: PHILAM Life (AIA Group)", cls: "sys", type: false, pause: 380 },
        { text: "  ▸ Executive presentations, group benefits & retention", cls: "dim", type: false, pause: 420 },
        { card: { badge: "✓ ENTERPRISE SALES · 2011–2014", detail: "AIA CORPORATE CONSULTATIVE", accent: "#FF2A3B" }, pause: 2000 },
      ],
    },
    {
      label: "ACT 5/6 · 1999–2008 HISTORY",
      vizMode: "ERA 05 // RETRO PHOSPHOR SCOPE",
      vizMetric: "CAREER ROOTS · 1999–2008",
      clearBefore: true,
      lines: [
        { text: "C:\\YETO\\CAREER> dir /history 1999..2008", cls: "cmd", type: true, speed: 34, pause: 350 },
        { text: "[2007–2008] Admin / HR Officer · Global Connect eSolutions", cls: "sys", type: false, pause: 380 },
        { text: "[2003–2006] Admin Staff · Visayan Electric Company (VECO)", cls: "sys", type: false, pause: 380 },
        { text: "[2001–2002] Personnel / Payroll · Arn Builders Contractor", cls: "sys", type: false, pause: 380 },
        { text: "[1999–2001] Junior Sales · Coca-Cola Products Distributor", cls: "ok", type: false, pause: 420 },
        { card: { badge: "✓ 10-YEAR FOUNDATION", detail: "HR · UTILITY · PAYROLL · FMCG", accent: "#4ADE80" }, pause: 2000 },
      ],
    },
    {
      label: "ACT 6/6 · EDUCATION & LOOP",
      vizMode: "ERA 06 // HARMONIC BRAINWAVE",
      vizMetric: "USC PSYCHOLOGY · 25+ YRS",
      clearBefore: true,
      lines: [
        { text: "C:\\YETO\\CAREER> compile --degree psychology --yrs 25+", cls: "cmd", type: true, speed: 34, pause: 350 },
        { progress: "Synthesizing Psychology × Design × Code", cls: "sys", duration: 900 },
        { text: "DEGREE :: BS in Psychology — University of San Carlos", cls: "ok", type: false, pause: 380 },
        { text: "INBOX  :: yeto.aberasturi@gmail.com | 0926-22-33333", cls: "ok", type: false, pause: 420 },
        { card: { badge: "✦ 25+ YEARS · LVL 99 READY", detail: "LOOPING BACK TO ACT 01...", accent: "#FACC15" }, pause: 2200 },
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

  const runLoop = async (startAct = 0) => {
    const token = ++runToken;
    elapsedSec = startAct * 20;
    paused = false;
    updateHudStatus();
    startClock();

    const spinners = ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧"];
    let firstPass = true;

    while (token === runToken) {
      for (let actIdx = firstPass ? startAct : 0; actIdx < ACTS.length; actIdx++) {
        firstPass = false;
        const act = ACTS[actIdx];
        activeActIndex = actIdx;
        if (token !== runToken) return;
        await waitWhilePaused(token);
        if (token !== runToken) return;

        syncScrubber(actIdx);
        fireCrtGlitch();
        if (actEl) actEl.textContent = act.label;
        if (vizModeEl) vizModeEl.textContent = act.vizMode || "ERA SIGNAL";
        if (vizMetricEl) vizMetricEl.textContent = act.vizMetric || "CAREER LOG · 60 FPS";
        if (act.clearBefore) outputEl.innerHTML = "";
        triggerVizPulse(1.35);

        for (const step of act.lines) {
          if (token !== runToken) return;
          await waitWhilePaused(token);
          if (token !== runToken) return;

          if (step.progress) {
            // #2 Live-Filling ASCII Progress Bar + Spinning CLI Loader
            const line = appendLine("", step.cls || "ok");
            const steps = 16;
            const interval = Math.max(38, Math.round((step.duration || 850) / steps));
            for (let k = 1; k <= steps; k++) {
              if (token !== runToken) return;
              await waitWhilePaused(token);
              if (token !== runToken) return;
              const pct = Math.round((k / steps) * 100);
              const bar = "█".repeat(k) + "░".repeat(steps - k);
              const spin = k === steps ? "✓" : spinners[k % spinners.length];
              line.textContent = `${spin} ${step.progress} [${bar}] ${pct}%`;
              screenEl.scrollTop = screenEl.scrollHeight;
              triggerVizPulse(0.95);
              await sleep(interval, token);
            }
          } else if (step.card) {
            // #4 Inline Glowing Verified Era Status Card
            const card = document.createElement("div");
            card.className = "dos-era-card";
            card.style.setProperty("--era-accent", step.card.accent || "#4ADE80");
            card.innerHTML = `<span class="dos-era-badge">${step.card.badge}</span><span class="dos-era-detail">${step.card.detail}</span>`;
            outputEl.appendChild(card);
            screenEl.scrollTop = screenEl.scrollHeight;
            triggerVizPulse(1.4);
          } else if (step.type) {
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

  runLoop(0);

  // #5 Clickable 6-Segment Scrubber Jump
  segBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.actIdx || 0);
      playHudBlip(780 + idx * 35, 0.05);
      runLoop(idx);
    });
  });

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
      if (cmd === "hesreal") window.navigateYetoView?.("work");
      if (cmd === "hosaku") window.navigateYetoView?.("about", "hosaku");
      if (cmd === "sap" || cmd === "philam" || cmd === "earlier") {
        window.navigateYetoView?.("about", "journey");
      }
      if (cmd === "contact") window.navigateYetoView?.("contact");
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

  // Combined 6-Engine Realistic Era Visualizer + Magnetic Morphing Physics Particles
  if (vizCanvas) {
    const vctx = vizCanvas.getContext("2d");
    let t = 0;
    let pointer = { x: -999, y: -999, active: false };

    const resizeViz = () => {
      const rect = vizCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      vizCanvas.width = Math.max(280, Math.floor((rect.width || 500) * dpr));
      vizCanvas.height = Math.max(92, Math.floor((rect.height || 126) * dpr));
      vctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resizeViz();
    window.addEventListener("resize", resizeViz);

    vizCanvas.addEventListener("mousemove", (e) => {
      const r = vizCanvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.active = true;
    });
    vizCanvas.addEventListener("mouseleave", () => {
      pointer.active = false;
    });

    // 72 Magnetic Physics Particles that morph cleanly into each Act's formation
    const particles = Array.from({ length: 72 }, (_, i) => ({
      x: Math.random() * 500,
      y: Math.random() * 126,
      vx: 0,
      vy: 0,
      seed: i,
      r: 1.1 + (i % 3) * 0.55,
    }));

    // Pre-built neural synapse nodes for Act 6
    const neurons = Array.from({ length: 20 }, (_, i) => ({
      nx: 0.08 + ((i * 0.19) % 0.84),
      ny: 0.18 + (((i * 37) % 68) / 100),
      phase: i * 0.7,
    }));

    // Radar blips for Act 2 (Cebu Airport SAP)
    const radarBlips = Array.from({ length: 12 }, (_, i) => ({
      angle: (i * Math.PI * 2) / 12 + (i % 3) * 0.25,
      dist: 0.28 + ((i * 23) % 62) / 100,
      glow: 0,
    }));

    const brandLabels = ["HESREAL", "A-PLUS", "ROCKMASTER", "PUMP N' GO", "SPACEDEPOT"];

    const getMorphTarget = (actIdx, i, W, H, time) => {
      const cx = W * 0.5;
      const cy = H * 0.5;
      const ratio = i / particles.length;

      if (actIdx === 0) {
        // Act 1: 5-Brand Orbital Ring
        const a = ratio * Math.PI * 2 + time * 0.4;
        const rx = W * 0.36;
        const ry = H * 0.34;
        return { x: cx + Math.cos(a) * rx, y: cy + Math.sin(a) * ry };
      }
      if (actIdx === 1) {
        // Act 2: Concentric Airport Radar Rings
        const ring = (i % 3 + 1) / 3;
        const a = ratio * Math.PI * 6 + time * 0.25;
        const r = Math.min(W * 0.38, H * 0.42) * ring;
        return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r };
      }
      if (actIdx === 2) {
        // Act 3: 3D Rotating DNA Double-Helix
        const strand = i % 2 === 0 ? 1 : -1;
        const x = W * 0.08 + ratio * W * 0.84;
        const y = cy + Math.sin(ratio * 10 - time * 2.2) * (H * 0.32) * strand;
        return { x, y };
      }
      if (actIdx === 3) {
        // Act 4: Rising Executive Trajectory Curve
        const x = W * 0.06 + ratio * W * 0.88;
        const y = H * 0.82 - Math.pow(ratio, 1.35) * (H * 0.62) + Math.sin(ratio * 9 + time * 2) * 5;
        return { x, y };
      }
      if (actIdx === 4) {
        // Act 5: Lissajous Harmonic Oscilloscope Curve
        const a = ratio * Math.PI * 2 + time * 0.6;
        return {
          x: cx + Math.sin(a * 3 + time * 0.5) * (W * 0.38),
          y: cy + Math.sin(a * 2) * (H * 0.36),
        };
      }
      // Act 6: Dual Harmonic Brainwave Sphere
      const a = ratio * Math.PI * 2 - time * 0.35;
      const r = Math.min(W, H) * 0.36 + Math.sin(a * 4 + time * 2) * 8;
      return { x: cx + Math.cos(a) * r * 1.6, y: cy + Math.sin(a) * r * 0.85 };
    };

    const drawViz = () => {
      if (document.documentElement.getAttribute("data-active-view") !== "home") {
        requestAnimationFrame(drawViz);
        return;
      }
      const W = vizCanvas.clientWidth || 500;
      const H = vizCanvas.clientHeight || 126;
      const cx = W * 0.5;
      const cy = H * 0.5;

      if (!paused) t += 0.024;
      vizImpulse = Math.max(paused ? 0.1 : 0.22, vizImpulse * 0.93);

      vctx.clearRect(0, 0, W, H);

      // Subtle precision graticule grid
      vctx.strokeStyle = "rgba(92, 141, 255, 0.07)";
      vctx.lineWidth = 1;
      for (let x = 30; x < W; x += 36) {
        vctx.beginPath();
        vctx.moveTo(x, 0);
        vctx.lineTo(x, H);
        vctx.stroke();
      }
      for (let y = 26; y < H; y += 26) {
        vctx.beginPath();
        vctx.moveTo(0, y);
        vctx.lineTo(W, y);
        vctx.stroke();
      }

      const era = activeActIndex % 6;
      let pColor = "#5C8DFF";

      // =====================================================================
      // 6 DEDICATED REALISTIC ERA VISUAL ENGINES
      // =====================================================================
      if (era === 0) {
        // ERA 1: HESREAL 5-Brand 3D Orbital Network
        pColor = "#5C8DFF";
        const rx = W * 0.36;
        const ry = H * 0.31;

        vctx.beginPath();
        vctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
        vctx.strokeStyle = "rgba(92, 141, 255, 0.25)";
        vctx.lineWidth = 1.2;
        vctx.stroke();

        // Central Core Pulse
        const coreR = 11 + Math.sin(t * 3) * 2 + vizImpulse * 4;
        const cg = vctx.createRadialGradient(cx, cy, 2, cx, cy, coreR * 2.4);
        cg.addColorStop(0, "rgba(92, 141, 255, 0.95)");
        cg.addColorStop(0.5, "rgba(255, 42, 59, 0.3)");
        cg.addColorStop(1, "transparent");
        vctx.fillStyle = cg;
        vctx.beginPath();
        vctx.arc(cx, cy, coreR * 2.4, 0, Math.PI * 2);
        vctx.fill();

        for (let b = 0; b < 5; b++) {
          const a = (b * Math.PI * 2) / 5 + t * 0.45;
          const bx = cx + Math.cos(a) * rx;
          const by = cy + Math.sin(a) * ry;
          const depth = 0.65 + (Math.sin(a) + 1) * 0.22;

          // Curved beam from core to brand node
          vctx.beginPath();
          vctx.moveTo(cx, cy);
          vctx.quadraticCurveTo((cx + bx) / 2, (cy + by) / 2 - 14, bx, by);
          vctx.strokeStyle = b % 2 === 0 ? "rgba(92, 141, 255, 0.42)" : "rgba(255, 42, 59, 0.42)";
          vctx.lineWidth = 1.2 * depth;
          vctx.stroke();

          // Traveling sync packet
          const prog = (t * 0.8 + b * 0.2) % 1;
          const px = cx + (bx - cx) * prog;
          const py = cy + (by - cy) * prog;
          vctx.beginPath();
          vctx.arc(px, py, 2.2, 0, Math.PI * 2);
          vctx.fillStyle = "#4ADE80";
          vctx.fill();

          // Brand Node & micro label
          vctx.beginPath();
          vctx.arc(bx, by, 4.2 * depth, 0, Math.PI * 2);
          vctx.fillStyle = b % 2 === 0 ? "#5C8DFF" : "#FF2A3B";
          vctx.fill();

          vctx.fillStyle = `rgba(241, 245, 249, ${0.45 + depth * 0.5})`;
          vctx.font = "700 8px 'JetBrains Mono', monospace";
          vctx.textAlign = "center";
          vctx.fillText(brandLabels[b], bx, by - 8);
        }
      } else if (era === 1) {
        // ERA 2: Cebu Airport SAP — Realistic Air-Traffic & Data Radar Sweep
        pColor = "#22D3EE";
        const R = Math.min(W * 0.22, H * 0.44);
        const rcx = W * 0.28;

        // Concentric range rings + crosshairs
        [0.35, 0.68, 1].forEach((s) => {
          vctx.beginPath();
          vctx.arc(rcx, cy, R * s, 0, Math.PI * 2);
          vctx.strokeStyle = "rgba(34, 211, 238, 0.24)";
          vctx.lineWidth = 1;
          vctx.stroke();
        });
        vctx.beginPath();
        vctx.moveTo(rcx - R, cy); vctx.lineTo(rcx + R, cy);
        vctx.moveTo(rcx, cy - R); vctx.lineTo(rcx, cy + R);
        vctx.strokeStyle = "rgba(34, 211, 238, 0.14)";
        vctx.stroke();

        // Rotating phosphor sweep cone
        const sweepA = (t * 1.9) % (Math.PI * 2);
        for (let slice = 0; slice < 14; slice++) {
          const a0 = sweepA - slice * 0.055;
          const a1 = a0 - 0.06;
          vctx.beginPath();
          vctx.moveTo(rcx, cy);
          vctx.arc(rcx, cy, R, a1, a0);
          vctx.closePath();
          vctx.fillStyle = `rgba(34, 211, 238, ${(1 - slice / 14) * 0.26})`;
          vctx.fill();
        }

        // Bright leading sweep line
        vctx.beginPath();
        vctx.moveTo(rcx, cy);
        vctx.lineTo(rcx + Math.cos(sweepA) * R, cy + Math.sin(sweepA) * R);
        vctx.strokeStyle = "#67E8F9";
        vctx.lineWidth = 1.8;
        vctx.stroke();

        // Target blips lighting up when sweep passes
        radarBlips.forEach((b) => {
          const diff = Math.abs(((sweepA - b.angle + Math.PI * 3) % (Math.PI * 2)) - Math.PI);
          if (diff < 0.16) b.glow = 1;
          b.glow *= 0.96;
          const bx = rcx + Math.cos(b.angle) * R * b.dist;
          const by = cy + Math.sin(b.angle) * R * b.dist;
          vctx.beginPath();
          vctx.arc(bx, by, 2 + b.glow * 2.5, 0, Math.PI * 2);
          vctx.fillStyle = `rgba(103, 232, 249, ${0.22 + b.glow * 0.78})`;
          vctx.fill();
        });

        // Right-side SAP Live Record Stream Telemetry
        const rx0 = W * 0.52;
        vctx.fillStyle = "#67E8F9";
        vctx.font = "700 9px 'JetBrains Mono', monospace";
        vctx.textAlign = "left";
        vctx.fillText("SAP S4/HANA CUTOVER STREAM", rx0, 26);
        for (let row = 0; row < 4; row++) {
          const prog = 0.55 + Math.abs(Math.sin(t * 1.4 + row * 1.1)) * 0.42;
          const y = 42 + row * 19;
          vctx.fillStyle = "rgba(34, 211, 238, 0.14)";
          vctx.fillRect(rx0, y, W * 0.4, 7);
          vctx.fillStyle = row === 3 ? "#4ADE80" : "#22D3EE";
          vctx.fillRect(rx0, y, W * 0.4 * prog, 7);
        }
      } else if (era === 2) {
        // ERA 3: Hosaku Agri-Biotech — 3D Rotating Bioluminescent DNA Helix
        pColor = "#4ADE80";
        const pairs = 22;
        for (let k = 0; k < pairs; k++) {
          const u = k / (pairs - 1);
          const x = W * 0.07 + u * W * 0.86;
          const phase = u * 9 - t * 2.2;
          const y1 = cy + Math.sin(phase) * (H * 0.34);
          const y2 = cy - Math.sin(phase) * (H * 0.34);
          const z = Math.cos(phase);

          // Connecting base-pair rung
          vctx.beginPath();
          vctx.moveTo(x, y1);
          vctx.lineTo(x, y2);
          vctx.strokeStyle = `rgba(74, 222, 128, ${0.18 + (z + 1) * 0.22})`;
          vctx.lineWidth = 1.2;
          vctx.stroke();

          // Strand A & B nucleotide beads
          vctx.beginPath();
          vctx.arc(x, y1, 2.8 + (z + 1) * 1.1, 0, Math.PI * 2);
          vctx.fillStyle = "#4ADE80";
          vctx.fill();

          vctx.beginPath();
          vctx.arc(x, y2, 2.8 + (1 - z) * 1.1, 0, Math.PI * 2);
          vctx.fillStyle = "#FACC15";
          vctx.fill();
        }
      } else if (era === 3) {
        // ERA 4: PHILAM Life AIA — Bloomberg-Style Executive Trajectory + Crosshair
        pColor = "#FF2A3B";
        const scanX = W * 0.1 + ((t * 55) % (W * 0.8));

        const g = vctx.createLinearGradient(0, 12, 0, H);
        g.addColorStop(0, "rgba(255, 42, 59, 0.34)");
        g.addColorStop(1, "rgba(255, 42, 59, 0)");

        vctx.beginPath();
        vctx.moveTo(W * 0.05, H - 10);
        for (let i = 0; i <= 40; i++) {
          const u = i / 40;
          const x = W * 0.05 + u * W * 0.9;
          const y = H * 0.84 - Math.pow(u, 1.35) * (H * 0.64) + Math.sin(u * 10 + t * 2) * 4;
          vctx.lineTo(x, y);
        }
        vctx.lineTo(W * 0.95, H - 10);
        vctx.closePath();
        vctx.fillStyle = g;
        vctx.fill();

        vctx.beginPath();
        for (let i = 0; i <= 40; i++) {
          const u = i / 40;
          const x = W * 0.05 + u * W * 0.9;
          const y = H * 0.84 - Math.pow(u, 1.35) * (H * 0.64) + Math.sin(u * 10 + t * 2) * 4;
          if (i === 0) vctx.moveTo(x, y);
          else vctx.lineTo(x, y);
        }
        vctx.strokeStyle = "#FF2A3B";
        vctx.lineWidth = 2.4;
        vctx.stroke();

        // Moving laser crosshair scanner
        const su = (scanX - W * 0.05) / (W * 0.9);
        const sy = H * 0.84 - Math.pow(Math.max(0, su), 1.35) * (H * 0.64) + Math.sin(su * 10 + t * 2) * 4;
        vctx.beginPath();
        vctx.moveTo(scanX, 8);
        vctx.lineTo(scanX, H - 8);
        vctx.strokeStyle = "rgba(250, 204, 21, 0.45)";
        vctx.setLineDash([3, 3]);
        vctx.stroke();
        vctx.setLineDash([]);

        vctx.beginPath();
        vctx.arc(scanX, sy, 4.5, 0, Math.PI * 2);
        vctx.fillStyle = "#FACC15";
        vctx.fill();
      } else if (era === 4) {
        // ERA 5: 1999–2008 Roots — Authentic Dual-Beam Phosphor Lissajous Oscilloscope
        pColor = "#34D399";
        vctx.beginPath();
        for (let i = 0; i <= 140; i++) {
          const a = (i / 140) * Math.PI * 2;
          const x = cx + Math.sin(a * 3 + t * 1.1) * (W * 0.36);
          const y = cy + Math.sin(a * 2 + t * 0.4) * (H * 0.36);
          if (i === 0) vctx.moveTo(x, y);
          else vctx.lineTo(x, y);
        }
        vctx.strokeStyle = "#34D399";
        vctx.lineWidth = 2;
        vctx.shadowColor = "#34D399";
        vctx.shadowBlur = 10;
        vctx.stroke();
        vctx.shadowBlur = 0;
      } else {
        // ERA 6: USC Psychology — Live Firing 3D Neural Synapse Network
        pColor = "#A78BFA";
        for (let i = 0; i < neurons.length; i++) {
          const a = neurons[i];
          const ax = a.nx * W;
          const ay = a.ny * H + Math.sin(t + a.phase) * 4;
          for (let j = i + 1; j < neurons.length; j++) {
            const b = neurons[j];
            const bx = b.nx * W;
            const by = b.ny * H + Math.sin(t + b.phase) * 4;
            const d = Math.hypot(ax - bx, ay - by);
            if (d < 120) {
              vctx.beginPath();
              vctx.moveTo(ax, ay);
              vctx.lineTo(bx, by);
              vctx.strokeStyle = `rgba(167, 139, 250, ${(1 - d / 120) * 0.36})`;
              vctx.lineWidth = 1;
              vctx.stroke();

              // Action-potential spark firing across axon
              if ((i + j) % 4 === 0) {
                const p = (t * 0.85 + (i + j) * 0.13) % 1;
                vctx.beginPath();
                vctx.arc(ax + (bx - ax) * p, ay + (by - ay) * p, 2.2, 0, Math.PI * 2);
                vctx.fillStyle = "#FACC15";
                vctx.fill();
              }
            }
          }
          vctx.beginPath();
          vctx.arc(ax, ay, 3, 0, Math.PI * 2);
          vctx.fillStyle = "#C4B5FD";
          vctx.fill();
        }
      }

      // =====================================================================
      // MAGNETIC MORPHING PHYSICS PARTICLES LAYER (Reacts to Era + Pointer!)
      // =====================================================================
      particles.forEach((p, idx) => {
        const target = getMorphTarget(era, idx, W, H, t);
        p.vx += (target.x - p.x) * 0.055;
        p.vy += (target.y - p.y) * 0.055;

        if (pointer.active) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 1 && dist < 72) {
            const force = (1 - dist / 72) * 3.4;
            p.vx += (dx / dist) * force;
            p.vy += (dy / dist) * force;
          }
        }

        p.vx *= 0.82;
        p.vy *= 0.82;
        p.x += p.vx;
        p.y += p.vy;

        vctx.beginPath();
        vctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        vctx.fillStyle = idx % 7 === 0 ? "#F8FAFC" : pColor;
        vctx.globalAlpha = 0.72;
        vctx.fill();
      });
      vctx.globalAlpha = 1;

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

  const prefersReduced = false;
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
   Hosaku Agri-Biotech: Interactive Bio-Lab Microscope & Living Soil Simulator
   ========================================================================== */

function initHosakuMicrobeAnimation() {
  const canvas = document.getElementById("hosaku-microbe-canvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const prefersReduced = false;

  const inocBtn = document.getElementById("hosaku-inoculate-btn");
  const resetBtn = document.getElementById("hosaku-reset-btn");
  const countEl = document.getElementById("hosaku-microbe-count");
  const symEl = document.getElementById("hosaku-symbiosis-pct");
  const vitEl = document.getElementById("hosaku-vitality-label");
  const stageEl = document.getElementById("hosaku-stage-pill");

  let W = 360;
  let H = 245;
  let t = 0;
  let growth = 0.28; // 0.28 (Seedling) -> 1.0 (Golden Harvest Bloom)
  let targetGrowth = 0.28;
  let pointer = { x: -100, y: -100, active: false };
  let ripples = [];
  let airSparks = [];

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(260, rect.width || 360);
    H = Math.max(210, rect.height || 245);
    canvas.width = Math.floor(W * dpr);
    canvas.height = Math.floor(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener("resize", resize);

  const makeMicrobe = (i, spawnX = null, spawnY = null) => ({
    x: spawnX !== null ? spawnX : Math.random() * W,
    y: spawnY !== null ? spawnY : H * 0.48 + Math.random() * (H * 0.48),
    vx: (Math.random() - 0.5) * 0.75,
    vy: (Math.random() - 0.5) * 0.55,
    angle: Math.random() * Math.PI * 2,
    spin: (Math.random() - 0.5) * 0.03,
    rod: i % 2 === 0,
    size: 4 + Math.random() * 4.5,
    phase: Math.random() * Math.PI * 2,
  });

  let microbes = Array.from({ length: 20 }, (_, i) => makeMicrobe(i));

  // Rising bio-nutrient sparks absorbed by roots
  const nutrients = Array.from({ length: 18 }, () => ({
    x: W * 0.2 + Math.random() * (W * 0.6),
    y: H * 0.55 + Math.random() * (H * 0.45),
    speed: 0.4 + Math.random() * 0.55,
    r: 1.4 + Math.random() * 1.6,
  }));

  const syncTelemetry = () => {
    const sym = Math.min(99, Math.round(28 + targetGrowth * 71));
    if (countEl) countEl.textContent = String(microbes.length);
    if (symEl) symEl.textContent = `${sym}%`;
    let stage = "STAGE 1 · SEEDLING";
    let vit = "GROWING";
    if (targetGrowth >= 0.92) {
      stage = "STAGE 4 · HARVEST BLOOM ✦";
      vit = "PEAK YIELD";
    } else if (targetGrowth >= 0.68) {
      stage = "STAGE 3 · THRIVING CANOPY";
      vit = "OPTIMAL";
    } else if (targetGrowth >= 0.46) {
      stage = "STAGE 2 · STRONG ROOTS";
      vit = "ACTIVE";
    }
    if (stageEl) stageEl.textContent = stage;
    if (vitEl) vitEl.textContent = vit;
  };
  syncTelemetry();

  const inoculateAt = (x, y) => {
    const soilY = H * 0.46;
    const clampedY = Math.max(soilY + 12, Math.min(H - 12, y));
    ripples.push({ x, y: clampedY, r: 4, alpha: 0.95 });

    // Spawn 7 new beneficial microbes up to a crisp cap of 62
    for (let i = 0; i < 7; i++) {
      if (microbes.length < 62) {
        microbes.push(
          makeMicrobe(
            microbes.length + i,
            x + (Math.random() - 0.5) * 26,
            clampedY + (Math.random() - 0.5) * 18
          )
        );
      }
    }

    // Release floating chlorophyll / oxygen sparkles above the sprout
    for (let k = 0; k < 6; k++) {
      airSparks.push({
        x: W * 0.5 + (Math.random() - 0.5) * 56,
        y: soilY - 18 - Math.random() * 44,
        vy: -0.5 - Math.random() * 0.6,
        alpha: 0.95,
        r: 1.5 + Math.random() * 1.8,
      });
    }

    targetGrowth = Math.min(1.0, targetGrowth + 0.18);
    playHudBlip(760 + Math.round(targetGrowth * 240), 0.06, "sine");
    syncTelemetry();
  };

  canvas.addEventListener("click", (e) => {
    const rect = canvas.getBoundingClientRect();
    inoculateAt(e.clientX - rect.left, e.clientY - rect.top);
  });

  inocBtn?.addEventListener("click", () => {
    inoculateAt(W * (0.28 + Math.random() * 0.44), H * (0.62 + Math.random() * 0.25));
    showHudToast("✦ HOSAKU MICROBES INOCULATED!");
  });

  resetBtn?.addEventListener("click", () => {
    microbes = Array.from({ length: 20 }, (_, i) => makeMicrobe(i));
    targetGrowth = 0.28;
    ripples = [];
    airSparks = [];
    playHudBlip(540, 0.05);
    syncTelemetry();
  });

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
    const view = document.documentElement.getAttribute("data-active-view");
    const sub = document.documentElement.getAttribute("data-about-tab");
    if (view !== "about" || sub !== "hosaku") {
      if (!prefersReduced) requestAnimationFrame(drawFrame);
      return;
    }
    t += 0.028;
    growth += (targetGrowth - growth) * 0.055;
    const soilY = H * 0.48;
    const cx = W * 0.5;

    ctx.clearRect(0, 0, W, H);

    // Subtle atmospheric bioluminescent sky glow above soil
    const skyGrad = ctx.createRadialGradient(cx, soilY - 30, 8, cx, soilY - 25, W * 0.52);
    skyGrad.addColorStop(0, `rgba(74, 222, 128, ${0.12 + growth * 0.16})`);
    skyGrad.addColorStop(1, "transparent");
    ctx.fillStyle = skyGrad;
    ctx.fillRect(0, 0, W, soilY);

    // Rich subterranean soil cross-section gradient
    const soilGrad = ctx.createLinearGradient(0, soilY, 0, H);
    soilGrad.addColorStop(0, "rgba(14, 54, 34, 0.68)");
    soilGrad.addColorStop(1, "rgba(4, 15, 10, 0.96)");
    ctx.fillStyle = soilGrad;
    ctx.fillRect(0, soilY, W, H - soilY);

    // Glowing soil surface line
    ctx.beginPath();
    ctx.moveTo(0, soilY);
    ctx.lineTo(W, soilY);
    ctx.strokeStyle = `rgba(74, 222, 128, ${0.35 + growth * 0.35})`;
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Expanding living root system (scales with growth!)
    const rScale = 0.55 + growth * 0.65;
    const roots = [
      [cx, soilY, cx - 26 * rScale, soilY + 28 * rScale, cx - 58 * rScale, soilY + 62 * rScale],
      [cx, soilY, cx - 10 * rScale, soilY + 38 * rScale, cx - 22 * rScale, soilY + 78 * rScale],
      [cx, soilY, cx + 12 * rScale, soilY + 36 * rScale, cx + 26 * rScale, soilY + 76 * rScale],
      [cx, soilY, cx + 28 * rScale, soilY + 26 * rScale, cx + 60 * rScale, soilY + 60 * rScale],
    ];
    roots.forEach(([x0, y0, x1, y1, x2, y2], idx) => {
      const sway = Math.sin(t * 0.9 + idx) * 2.2;
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.quadraticCurveTo(x1 + sway, y1, x2 + sway * 1.4, y2);
      ctx.strokeStyle = `rgba(134, 239, 172, ${0.28 + growth * 0.36})`;
      ctx.lineWidth = 1.5 + growth * 0.8;
      ctx.stroke();
    });

    // Dynamic Living Crop Stem & Leaves (grows from Seedling -> Golden Harvest Bloom!)
    const stemH = 32 + growth * 62;
    const tipSway = Math.sin(t * 1.25) * (4 + growth * 3);
    const tipX = cx + tipSway;
    const tipY = soilY - stemH;

    ctx.beginPath();
    ctx.moveTo(cx, soilY + 2);
    ctx.quadraticCurveTo(cx + tipSway * 0.4, soilY - stemH * 0.52, tipX, tipY);
    ctx.strokeStyle = "#4ade80";
    ctx.lineWidth = 2.4 + growth * 1.4;
    ctx.lineCap = "round";
    ctx.stroke();

    const drawLeaf = (attachRatio, dir, sizeMult) => {
      const lx = cx + tipSway * attachRatio;
      const ly = soilY - stemH * attachRatio;
      const lw = (20 + growth * 22) * sizeMult;
      const lh = (12 + growth * 14) * sizeMult;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.quadraticCurveTo(lx + dir * lw * 0.85, ly - lh * 1.15, lx + dir * lw, ly + lh * 0.15);
      ctx.quadraticCurveTo(lx + dir * lw * 0.45, ly + lh * 0.45, lx, ly);
      ctx.fillStyle = dir < 0 ? "rgba(74, 222, 128, 0.88)" : "rgba(134, 239, 172, 0.92)";
      ctx.fill();
    };

    drawLeaf(0.46, -1, 0.85);
    drawLeaf(0.62, 1, 0.95);
    if (growth > 0.52) {
      drawLeaf(0.8, -1, 0.78);
      drawLeaf(0.88, 1, 0.72);
    }

    // Stage 4 Golden Harvest Bloom crown at peak vitality!
    if (growth > 0.86) {
      const glowR = 8 + Math.sin(t * 3) * 2.5;
      const bloom = ctx.createRadialGradient(tipX, tipY - 4, 1, tipX, tipY - 4, glowR * 2.2);
      bloom.addColorStop(0, "rgba(250, 204, 21, 0.95)");
      bloom.addColorStop(0.5, "rgba(74, 222, 128, 0.45)");
      bloom.addColorStop(1, "transparent");
      ctx.fillStyle = bloom;
      ctx.beginPath();
      ctx.arc(tipX, tipY - 4, glowR * 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.arc(tipX, tipY - 4, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = "#facc15";
      ctx.fill();
    }

    // Symbiotic mycorrhizal network lines between nearby microbes
    for (let i = 0; i < microbes.length; i++) {
      for (let j = i + 1; j < microbes.length; j++) {
        const dx = microbes[i].x - microbes[j].x;
        const dy = microbes[i].y - microbes[j].y;
        const d2 = dx * dx + dy * dy;
        if (d2 < 2400) {
          ctx.beginPath();
          ctx.moveTo(microbes[i].x, microbes[i].y);
          ctx.lineTo(microbes[j].x, microbes[j].y);
          ctx.strokeStyle = `rgba(74, 222, 128, ${(1 - d2 / 2400) * 0.24})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      }
    }

    // Expanding bioluminescent inoculation ripples
    ripples = ripples.filter((rp) => rp.alpha > 0.03);
    ripples.forEach((rp) => {
      rp.r += 2.2;
      rp.alpha *= 0.93;
      ctx.beginPath();
      ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(74, 222, 128, ${rp.alpha})`;
      ctx.lineWidth = 1.8;
      ctx.stroke();
    });

    // Floating chlorophyll / oxygen sparkles above soil
    airSparks = airSparks.filter((sp) => sp.alpha > 0.03);
    airSparks.forEach((sp) => {
      sp.y += sp.vy;
      sp.alpha *= 0.96;
      ctx.beginPath();
      ctx.arc(sp.x, sp.y, sp.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(134, 239, 172, ${sp.alpha})`;
      ctx.fill();
    });

    // Golden nutrient sparks rising toward roots
    nutrients.forEach((p) => {
      p.y -= p.speed * (0.8 + growth * 0.7);
      p.x += (cx - p.x) * 0.01;
      if (p.y < soilY + 2) {
        p.y = H - 6;
        p.x = W * 0.16 + Math.random() * (W * 0.68);
      }
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(250, 204, 21, 0.85)";
      ctx.fill();
    });

    // Swimming beneficial microbes (bacilli + cocci)
    microbes.forEach((m) => {
      if (pointer.active) {
        const dx = pointer.x - m.x;
        const dy = Math.max(soilY + 8, pointer.y) - m.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 8 && dist < 120) {
          m.vx += (dx / dist) * 0.035;
          m.vy += (dy / dist) * 0.035;
        }
      }

      m.vx *= 0.985;
      m.vy *= 0.985;
      m.x += m.vx + Math.sin(t + m.phase) * 0.16;
      m.y += m.vy + Math.cos(t * 0.8 + m.phase) * 0.12;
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
        const rw = m.size * 2.1;
        const rh = m.size * 0.85;
        ctx.beginPath();
        if (typeof ctx.roundRect === "function") {
          ctx.roundRect(-rw / 2, -rh / 2, rw, rh, rh / 2);
        } else {
          ctx.rect(-rw / 2, -rh / 2, rw, rh);
        }
        ctx.fillStyle = `rgba(74, 222, 128, ${0.3 * pulse})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(134, 239, 172, ${0.88 * pulse})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(rw * 0.16, 0, rh * 0.22, 0, Math.PI * 2);
        ctx.fillStyle = "#4ade80";
        ctx.fill();
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, m.size * 0.65, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(52, 211, 153, ${0.28 * pulse})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(92, 240, 180, ${0.85 * pulse})`;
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
    { label: "Jump to Home / Command Deck", tag: "HOME", run: () => window.navigateYetoView?.("home") },
    { label: "Jump to HandyPlay Therapy App", tag: "APP", run: () => window.navigateYetoView?.("work") },
    { label: "Launch handyplaytherapy.com", tag: "LIVE", run: () => window.open("https://handyplaytherapy.com", "_blank", "noopener") },
    { label: "Jump to Hosaku Agri-Biotech Venture", tag: "VENTURE", run: () => window.navigateYetoView?.("about", "hosaku") },
    { label: "Jump to Experience Journey (1999–Now)", tag: "CAREER", run: () => window.navigateYetoView?.("about", "journey") },
    { label: "Jump to 5-Brand Logo Facecards", tag: "BRANDS", run: () => window.navigateYetoView?.("work") },
    { label: "Jump to Services & Skill Tree", tag: "SKILLS", run: () => window.navigateYetoView?.("services") },
    { label: "Jump to About Yeto & Loadout", tag: "ABOUT", run: () => window.navigateYetoView?.("about", "profile") },
    { label: "Jump to Contact Transmission Console", tag: "CONTACT", run: () => window.navigateYetoView?.("contact") },
    { label: "Replay 15-Second Opening Animation", tag: "INTRO", run: () => window.replayYetoIntro?.() },
    { label: "Share Portfolio / Show QR Code", tag: "QR", run: () => document.getElementById("open-qr-btn")?.click() },
    { label: "Toggle Zen Presentation Mode (Shift+Z)", tag: "ZEN", run: () => window.toggleYetoZen?.() },
    { label: "Toggle Live FPS Telemetry (Shift+F)", tag: "FPS", run: () => window.toggleYetoFps?.() },
    { label: "Open 1-Page Executive Resume (PDF)", tag: "RESUME", run: () => document.getElementById("open-resume-btn")?.click() },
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
      if (document.documentElement.getAttribute("data-active-view") !== "about") {
        requestAnimationFrame(drawRadar);
        return;
      }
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
        "URL:https://yetoaberasturi.com",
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
  if (eegCanvas) {
    const ectx = eegCanvas.getContext("2d");
    let eegT = 0;
    const drawEeg = () => {
      if (document.documentElement.getAttribute("data-active-view") !== "about") {
        requestAnimationFrame(drawEeg);
        return;
      }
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

// Save a clean template of the 15-second splash so it can be replayed anytime
let savedSplashHtml = "";

// #1 Cinematic 15-Second YETO ABERASTURI Opening Screen (Smart First-Visit + On-Demand Replay)
function initCrtPreloader(forceReplay = false) {
  const splash = document.getElementById("opening-splash");
  if (!splash) return;
  if (!savedSplashHtml) savedSplashHtml = splash.outerHTML;

  if (!forceReplay) {
    try {
      if (sessionStorage.getItem("yeto-intro-seen")) {
        splash.remove();
        return;
      }
      sessionStorage.setItem("yeto-intro-seen", "1");
    } catch { /* ignore storage errors */ }
  }

  const canvas = document.getElementById("splash-canvas");
  const caps = Array.from(splash.querySelectorAll(".s-cap"));
  const yetoChars = Array.from(splash.querySelectorAll(".yeto-char"));
  const corners = Array.from(splash.querySelectorAll(".splash-hud-corner"));
  const actBadge = document.getElementById("splash-act-badge");
  const surnameEl = document.getElementById("splash-surname");
  const reelWrap = document.getElementById("splash-reel-wrap");
  const reelText = document.getElementById("splash-reel-text");
  const mottoEl = document.getElementById("splash-motto");
  const laserEl = document.getElementById("splash-laser");
  const laserVEl = document.getElementById("splash-laser-v");
  const shockEl = document.getElementById("splash-shockwave");
  const shock2El = document.getElementById("splash-shockwave-2");
  const fillEl = document.getElementById("splash-progress-fill");
  const pctEl = document.getElementById("splash-pct");
  const timecodeEl = document.getElementById("splash-timecode");
  const statusEl = document.getElementById("splash-status");
  const pauseBtn = document.getElementById("splash-pause-btn");
  const skipBtn = document.getElementById("splash-skip-btn");

  let dismissed = false;
  let paused = false;
  let rafId = null;
  let tl = null;
  let burstEnergy = 0;
  let warpSpeed = 1.8;

  // 60fps 3D Hyperspace Warp Starfield + Orbital Gyro Rings Backdrop
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let W = window.innerWidth;
    let H = window.innerHeight;
    let t = 0;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = Math.floor(W * dpr);
      canvas.height = Math.floor(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener("resize", resize);

    const stars = Array.from({ length: 75 }, (_, i) => ({
      x: (Math.random() - 0.5) * 1400,
      y: (Math.random() - 0.5) * 900,
      z: 80 + Math.random() * 900,
      color: i % 6 === 0 ? "#e8534a" : i % 4 === 0 ? "#5cb883" : "#5c8dff",
    }));

    const drawBackdrop = () => {
      if (dismissed) return;
      if (!paused) {
        t += 0.016;
        burstEnergy *= 0.93;
        warpSpeed += (0.55 - warpSpeed) * 0.012;
      }

      ctx.clearRect(0, 0, W, H);
      const cx = W / 2;
      const cy = H / 2;
      const baseR = Math.min(W, H) * 0.28;

      // 3D Hyperspace Warp Starfield streaking from center
      const speed = (warpSpeed + burstEnergy * 3.8) * 7.5;
      stars.forEach((s) => {
        const prevZ = s.z;
        if (!paused) s.z -= speed;
        if (s.z < 12) {
          s.x = (Math.random() - 0.5) * 1400;
          s.y = (Math.random() - 0.5) * 900;
          s.z = 920;
          return;
        }
        const sx = cx + (s.x / s.z) * 320;
        const sy = cy + (s.y / s.z) * 320;
        const px = cx + (s.x / prevZ) * 320;
        const py = cy + (s.y / prevZ) * 320;
        const alpha = Math.min(0.85, (1 - s.z / 920) * 0.95);

        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = Math.max(1, (1 - s.z / 920) * 2.4);
        ctx.stroke();
      });
      ctx.globalAlpha = 1;

      // Concentric rotating HUD orbital rings
      [0.72, 1.0, 1.32].forEach((mult, idx) => {
        const r = baseR * mult + burstEnergy * 20;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(92, 141, 255, ${0.08 - idx * 0.02 + burstEnergy * 0.14})`;
        ctx.lineWidth = 1;
        ctx.stroke();

        const start = t * (idx % 2 === 0 ? 0.55 : -0.4) + idx * 2;
        ctx.beginPath();
        ctx.arc(cx, cy, r, start, start + Math.PI * 0.42);
        ctx.strokeStyle =
          idx === 1
            ? "rgba(92, 184, 131, 0.44)"
            : idx === 2
              ? "rgba(232, 83, 74, 0.38)"
              : "rgba(92, 141, 255, 0.48)";
        ctx.lineWidth = 2;
        ctx.stroke();
      });

      rafId = requestAnimationFrame(drawBackdrop);
    };
    rafId = requestAnimationFrame(drawBackdrop);
  }

  const dismiss = (skipped = false) => {
    if (dismissed) return;
    dismissed = true;
    if (rafId) cancelAnimationFrame(rafId);
    if (tl) tl.kill();

    if (window.gsap) {
      const splashLogo = document.getElementById("splash-logo");
      const navLogo = document.querySelector(".brand-mark");
      const exitTl = window.gsap.timeline({
        onComplete: () => {
          splash.remove();
          window.dispatchEvent(new Event("resize"));
        },
      });

      // #5 Hero Logo Morph-to-Navbar Ending (when not skipped on desktop)
      if (!skipped && splashLogo && navLogo && window.innerWidth >= 720) {
        const sRect = splashLogo.getBoundingClientRect();
        const nRect = navLogo.getBoundingClientRect();
        const dx = (nRect.left + nRect.width * 0.42) - (sRect.left + sRect.width / 2);
        const dy = (nRect.top + nRect.height / 2) - (sRect.top + sRect.height / 2);
        const scale = Math.max(0.24, Math.min(0.45, nRect.height / Math.max(1, sRect.height)));

        exitTl
          .to([actBadge, reelWrap, mottoEl, ".splash-progress-wrap", ".splash-controls", ...corners], {
            opacity: 0,
            y: 12,
            duration: 0.25,
            ease: "power2.in",
          }, 0)
          .to(splashLogo, {
            x: dx,
            y: dy,
            scale,
            duration: 0.72,
            ease: "power3.inOut",
          }, 0.08)
          .to(splash, {
            opacity: 0,
            duration: 0.38,
            ease: "power2.out",
          }, 0.48);
      } else {
        exitTl.to(splash, {
          opacity: 0,
          scale: 1.04,
          duration: 0.45,
          ease: "power3.inOut",
        });
      }
    } else {
      splash.remove();
      window.dispatchEvent(new Event("resize"));
    }
  };

  skipBtn?.addEventListener("click", () => dismiss(true));
  pauseBtn?.addEventListener("click", () => {
    if (!tl || dismissed) return;
    paused = !paused;
    if (paused) tl.pause();
    else tl.play();
    pauseBtn.textContent = paused ? "RESUME" : "PAUSE";
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !dismissed) dismiss(true);
  });

  if (typeof window.gsap === "undefined") {
    setTimeout(() => dismiss(false), 15000);
    return;
  }

  const gsap = window.gsap;

  // Compute 2 distinct in-formation derangement swaps for the 6 keycaps
  const rects = caps.map((c) => c.getBoundingClientRect());
  const perm1 = [2, 0, 5, 1, 3, 4];
  const perm2 = [4, 5, 1, 2, 0, 3];
  const delta = (i, to) => ({
    dx: rects[to] && rects[i] ? rects[to].left - rects[i].left : 0,
    dy: rects[to] && rects[i] ? rects[to].top - rects[i].top : 0,
  });

  // 6 spatial arrival vectors so keycaps converge from 3D space
  const arrivalVecs = [
    { x: -120, y: -90, rz: -28 },
    { x: 0, y: -120, rz: 14 },
    { x: 120, y: -90, rz: 28 },
    { x: -120, y: 90, rz: -22 },
    { x: 0, y: 120, rz: -16 },
    { x: 120, y: 90, rz: 26 },
  ];

  const decodeSurname = () => {
    if (!surnameEl) return;
    const target = "ABERASTURI";
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let iter = 0;
    const id = setInterval(() => {
      if (dismissed) { clearInterval(id); return; }
      if (paused) return;
      surnameEl.textContent = target
        .split("")
        .map((ch, idx) => (idx < iter ? ch : glyphs[Math.floor(Math.random() * glyphs.length)]))
        .join("");
      iter += 0.45;
      if (iter >= target.length) {
        surnameEl.textContent = target;
        clearInterval(id);
      }
    }, 36);
  };

  const setAct = (label, status) => {
    if (actBadge) actBadge.textContent = label;
    if (statusEl) statusEl.textContent = status;
  };

  const roles = [
    "CREATIVE DIRECTOR",
    "GRAPHIC DESIGNER & EDITOR",
    "WEB & APP DEVELOPER",
    "CO-FOUNDER · HOSAKU AGRI-BIOTECH",
    "25+ YEARS OF CRAFT · CEBU PH",
  ];

  // Master 15.0-Second Premium GSAP Timeline (zero white sheen box, pure GPU transforms)
  tl = gsap.timeline({
    defaults: { ease: "power3.out" },
    onUpdate: () => {
      const p = tl.progress();
      const sec = (p * 15).toFixed(1).padStart(4, "0");
      const pct = Math.round(p * 100);
      if (fillEl) fillEl.style.width = `${pct}%`;
      if (pctEl) pctEl.textContent = `${String(pct).padStart(2, "0")}%`;
      if (timecodeEl) timecodeEl.textContent = `${sec}s / 15.0s`;
    },
    onComplete: () => dismiss(false),
  });

  // =========================================================================
  // ACT 1 (0.0s – 2.5s): True Fullscreen Hyperspace Ignition + Crosshair
  // =========================================================================
  tl.addLabel("act1", 0)
    .to(corners, { opacity: 1, duration: 0.65, stagger: 0.1 }, "act1+=0.15")
    .to(actBadge, { opacity: 1, duration: 0.5 }, "act1+=0.25")
    .fromTo(laserEl, { scaleX: 0, opacity: 0.9 }, { scaleX: 1, opacity: 0.45, duration: 0.8 }, "act1+=0.35")
    .fromTo(laserVEl, { scaleY: 0, opacity: 0.8 }, { scaleY: 1, opacity: 0.35, duration: 0.8 }, "act1+=0.55")
    .to([laserEl, laserVEl], { opacity: 0, duration: 0.6, ease: "power2.out" }, "act1+=1.6");

  // =========================================================================
  // ACT 2 (2.3s – 7.0s): 3D Exploded Spatial Convergence + Double Magnetic Scramble
  // =========================================================================
  tl.addLabel("act2", 2.3)
    .call(() => {
      setAct("ACT 02 // 3D KEYCAP CONVERGENCE", "LOCKING 3×2 KEYCAP MATRIX...");
      burstEnergy = 0.65;
    }, null, "act2")
    .from(
      caps,
      {
        x: (i) => arrivalVecs[i]?.x || 0,
        y: (i) => arrivalVecs[i]?.y || -80,
        rotationZ: (i) => arrivalVecs[i]?.rz || 0,
        rotationX: -72,
        scale: 0.45,
        opacity: 0,
        duration: 0.92,
        stagger: 0.09,
        ease: "back.out(1.65)",
      },
      "act2+=0.1"
    )
    // Magnetic Scramble 1 with 3D Y-flip on accent tiles
    .to(
      caps,
      {
        x: (i) => delta(i, perm1[i]).dx,
        y: (i) => delta(i, perm1[i]).dy,
        rotationY: (i) => (i >= 4 ? 180 : 0),
        scale: 0.93,
        duration: 0.62,
        stagger: 0.035,
        ease: "power2.inOut",
      },
      "act2+=1.6"
    )
    // Magnetic Scramble 2
    .to(
      caps,
      {
        x: (i) => delta(i, perm2[i]).dx,
        y: (i) => delta(i, perm2[i]).dy,
        rotationY: (i) => (i >= 4 ? 360 : 0),
        scale: 0.97,
        duration: 0.62,
        stagger: 0.035,
        ease: "power2.inOut",
      },
      "act2+=2.4"
    )
    // Snap Home + Double Shockwave + Hyperspace Warp Pulse
    .to(
      caps,
      {
        x: 0,
        y: 0,
        rotationY: 0,
        rotationZ: 0,
        scale: 1,
        duration: 0.72,
        stagger: 0.04,
        ease: "back.out(1.75)",
        onStart: () => {
          burstEnergy = 1.15;
          warpSpeed = 2.4;
        },
      },
      "act2+=3.25"
    )
    .fromTo(shockEl, { scale: 0.3, opacity: 0.85 }, { scale: 3.2, opacity: 0, duration: 1.05, ease: "power2.out" }, "act2+=3.4")
    .fromTo(shock2El, { scale: 0.3, opacity: 0.72 }, { scale: 2.6, opacity: 0, duration: 0.95, ease: "power2.out" }, "act2+=3.6");

  // =========================================================================
  // ACT 3 (6.8s – 12.2s): Per-Letter 3D YETO Kinetic Reveal + Tracking ABERASTURI + Reel
  // =========================================================================
  tl.addLabel("act3", 6.8)
    .call(() => setAct("ACT 03 // IDENTITY & CRAFT", "RENDERING BRAND SIGNATURE..."), null, "act3")
    .from(
      yetoChars,
      {
        y: 44,
        rotationX: -78,
        scale: 0.82,
        opacity: 0,
        duration: 0.72,
        stagger: 0.09,
        ease: "back.out(1.6)",
      },
      "act3+=0.05"
    )
    .fromTo(
      surnameEl,
      { opacity: 0, letterSpacing: "0.68em" },
      { opacity: 1, letterSpacing: "0.34em", duration: 0.95, ease: "power3.out", onStart: decodeSurname },
      "act3+=0.48"
    )
    .fromTo(mottoEl, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.65 }, "act3+=1.15")
    .to(reelWrap, { opacity: 1, duration: 0.4 }, "act3+=1.4");

  // 5-Beat Kinetic Discipline Reel with crisp 3D vertical flip
  roles.forEach((role, idx) => {
    const pos = `act3+=${(1.45 + idx * 0.78).toFixed(2)}`;
    tl.to(
      reelText,
      {
        y: -14,
        rotationX: 65,
        opacity: 0,
        duration: 0.18,
        ease: "power2.in",
        onComplete: () => {
          if (reelText) reelText.textContent = role;
        },
      },
      pos
    ).fromTo(
      reelText,
      { y: 14, rotationX: -65, opacity: 0 },
      { y: 0, rotationX: 0, opacity: 1, duration: 0.3, ease: "power3.out" },
      `${pos}+=0.19`
    );
  });

  // =========================================================================
  // ACT 4 (12.2s – 15.0s): Tactile Keyboard Domino Press + Morph Launch
  // =========================================================================
  tl.addLabel("act4", 12.2)
    .call(() => {
      setAct("ACT 04 // SYSTEM READY", "LAUNCHING 5-SCREEN GAME-OS...");
      burstEnergy = 0.9;
    }, null, "act4")
    .to(
      caps,
      {
        y: 5,
        scale: 0.88,
        duration: 0.16,
        stagger: 0.08,
        ease: "power2.in",
      },
      "act4+=0.15"
    )
    .to(
      caps,
      {
        y: -7,
        scale: 1.07,
        duration: 0.22,
        stagger: 0.08,
        ease: "power2.out",
      },
      "act4+=0.31"
    )
    .to(
      caps,
      {
        y: 0,
        scale: 1,
        duration: 0.3,
        stagger: 0.06,
        ease: "back.out(1.6)",
      },
      "act4+=0.65"
    )
    // Hold cleanly to reach full 15.0s before Morph-to-Navbar exit triggers
    .to({}, { duration: 1.45 }, "act4+=1.35");
}

/* ==========================================================================
   Additional 5 Out-of-the-Box Features
   1. Replay 15s Intro | 2. Drag & Drop Brand Logo Live Previewer
   3. Project Scope & Timeline Estimator | 4. Cebu Timezone Overlap Bar
   5. Printable 1-Page Executive Resume Modal
   ========================================================================== */

function initFiveExtraFeatures() {
  // #1 Replay 15s Intro anytime
  window.replayYetoIntro = () => {
    if (!savedSplashHtml) return;
    document.getElementById("opening-splash")?.remove();
    document.body.insertAdjacentHTML("afterbegin", savedSplashHtml);
    playHudBlip(880, 0.06, "sine");
    initCrtPreloader(true);
  };

  document.getElementById("replay-intro-btn")?.addEventListener("click", () => {
    window.replayYetoIntro?.();
  });

  // #2 Drag & Drop Brand Logo Live Previewer on Work Facecards
  const facecardGrid = document.getElementById("facecard-grid");
  if (facecardGrid) {
    facecardGrid.addEventListener("dragover", (e) => {
      const card = e.target.closest(".facecard");
      if (!card) return;
      e.preventDefault();
      card.classList.add("is-drag-over");
    });

    facecardGrid.addEventListener("dragleave", (e) => {
      const card = e.target.closest(".facecard");
      if (card) card.classList.remove("is-drag-over");
    });

    facecardGrid.addEventListener("drop", (e) => {
      const card = e.target.closest(".facecard");
      if (!card) return;
      e.preventDefault();
      card.classList.remove("is-drag-over");
      const file = e.dataTransfer?.files?.[0];
      if (!file || !file.type.startsWith("image/")) {
        showHudToast("DROP A PNG, SVG, OR JPG LOGO IMAGE");
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        const box = card.querySelector(".facecard-logo-box");
        if (box) {
          box.innerHTML = `<img src="${reader.result}" alt="Preview logo" class="facecard-logo-img" />`;
          playHudBlip(920, 0.07, "sine");
          showHudToast(`✓ LIVE LOGO PREVIEW: ${file.name}`);
        }
      };
      reader.readAsDataURL(file);
    });
  }

  // #3 Project Scope & Timeline Estimator
  const scopeChips = document.querySelectorAll("#scope-chip-grid .scope-chip");
  const daysEl = document.getElementById("scope-est-days");
  const summaryEl = document.getElementById("scope-est-summary");
  const attachBtn = document.getElementById("scope-attach-btn");

  if (scopeChips.length) {
    const updateScope = () => {
      let totalDays = 0;
      let rush = false;
      const deliverables = [];

      scopeChips.forEach((chip) => {
        if (!chip.classList.contains("is-selected")) return;
        if (chip.dataset.scope === "rush") {
          rush = true;
        } else {
          totalDays += Number(chip.dataset.days || 0);
        }
        if (chip.dataset.deliverable) deliverables.push(chip.dataset.deliverable);
      });

      if (totalDays === 0) {
        if (daysEl) daysEl.textContent = "Select a Scope";
        if (summaryEl) summaryEl.textContent = "Click any deliverable chip above to estimate your turnaround.";
        return;
      }

      const adj = rush ? Math.max(2, Math.round(totalDays * 0.75)) : totalDays;
      const maxDays = adj + Math.max(2, Math.round(adj * 0.35));
      if (daysEl) daysEl.textContent = `${adj} – ${maxDays} Business Days${rush ? " (RUSH)" : ""}`;
      if (summaryEl) summaryEl.textContent = `Included: ${deliverables.join(" · ")}`;
    };

    scopeChips.forEach((chip) => {
      chip.addEventListener("click", () => {
        chip.classList.toggle("is-selected");
        playHudBlip(chip.classList.contains("is-selected") ? 820 : 560, 0.045);
        updateScope();
      });
    });

    attachBtn?.addEventListener("click", () => {
      const msgEl = document.getElementById("sender-message");
      if (msgEl) {
        msgEl.value = `Hi Yeto! I used your Scope Estimator:\n• Timeline Target: ${daysEl?.textContent || "Flexible"}\n• ${summaryEl?.textContent || ""}\n\nHere are my project details:`;
      }
      playHudBlip(900, 0.07, "sine");
      showHudToast("✓ PROJECT SCOPE ATTACHED TO CONTACT");
      window.navigateYetoView?.("contact");
      setTimeout(() => msgEl?.focus(), 250);
    });

    updateScope();
  }

  // #4 Live Cebu Timezone Overlap Bar on Contact
  const tzBadge = document.getElementById("tz-live-badge");
  const tzPin = document.getElementById("tz-now-pin");
  const tzCebu = document.getElementById("tz-cebu-now");
  const tzLocal = document.getElementById("tz-local-now");
  const tzOffset = document.getElementById("tz-offset-note");

  if (tzBadge && tzPin) {
    const syncTimezone = () => {
      const now = new Date();
      try {
        const cebuParts = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Manila",
          hour: "numeric",
          minute: "2-digit",
          hour12: false,
        }).formatToParts(now);
        const h = Number(cebuParts.find((p) => p.type === "hour")?.value || 12) % 24;
        const m = Number(cebuParts.find((p) => p.type === "minute")?.value || 0);
        const pct = ((h + m / 60) / 24) * 100;
        tzPin.style.left = `${pct}%`;

        const isWorking = h >= 9 && h < 18;
        tzBadge.textContent = isWorking ? "● ONLINE · WORKING HOURS" : "◐ AFTER HOURS · REPLIES 9 AM PHT";
        tzBadge.classList.toggle("is-after", !isWorking);

        if (tzCebu) {
          const cebuStr = new Intl.DateTimeFormat("en-US", {
            timeZone: "Asia/Manila",
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }).format(now);
          tzCebu.textContent = `Cebu: ${cebuStr} PHT`;
        }

        if (tzLocal) {
          const localStr = new Intl.DateTimeFormat("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          }).format(now);
          tzLocal.textContent = `Your Time: ${localStr}`;
        }

        if (tzOffset) {
          const diffHrs = Math.round((-now.getTimezoneOffset() - 480) / 60);
          tzOffset.textContent =
            diffHrs === 0
              ? "Same Timezone (UTC+8)"
              : diffHrs > 0
                ? `You are +${diffHrs}h ahead`
                : `You are ${diffHrs}h behind Cebu`;
        }
      } catch {
        tzBadge.textContent = "UTC+8 · CEBU CITY";
      }
    };
    syncTimezone();
    setInterval(syncTimezone, 30000);
  }

  // #5 Printable 1-Page Executive Resume Card Modal
  const resumeDialog = document.getElementById("resume-dialog");
  document.getElementById("open-resume-btn")?.addEventListener("click", () => {
    playHudBlip(800, 0.05);
    resumeDialog?.showModal();
  });
  document.getElementById("resume-close")?.addEventListener("click", () => resumeDialog?.close());
  resumeDialog?.addEventListener("click", (e) => {
    if (e.target === resumeDialog) resumeDialog.close();
  });
  document.getElementById("print-resume-btn")?.addEventListener("click", () => {
    playHudBlip(880, 0.06);
    window.print();
  });
}

/* ==========================================================================
   7 Final Pre-Deploy Game-OS Features
   1. Cursor Spark Trail | 2. Zen Presentation Mode (Shift+Z)
   3. Share & QR Code Modal | 4. Live FPS Telemetry Pill (Shift+F)
   5. RPG XP Popups (in Revolver) | 6. Deep-Link Uplink Toast
   7. Instant Theme Cycle Shortcut (T key)
   ========================================================================== */

function initSevenFinalFeatures() {
  // #2 Zen Presentation Mode (Shift+Z)
  const zenExit = document.getElementById("zen-exit-pill");
  window.toggleYetoZen = (forceOff = false) => {
    const active = forceOff ? false : !document.body.classList.contains("zen-mode");
    document.body.classList.toggle("zen-mode", active);
    if (zenExit) zenExit.hidden = !active;
    playHudBlip(active ? 900 : 560, 0.055);
    showHudToast(active ? "✦ ZEN PRESENTATION MODE ACTIVE" : "GAME-OS HUD RESTORED");
  };
  zenExit?.addEventListener("click", () => window.toggleYetoZen(true));

  // #3 Share & QR Code Business Card Modal
  const qrDialog = document.getElementById("qr-dialog");
  document.getElementById("open-qr-btn")?.addEventListener("click", () => {
    playHudBlip(800, 0.05);
    qrDialog?.showModal();
  });
  document.getElementById("qr-close")?.addEventListener("click", () => qrDialog?.close());
  qrDialog?.addEventListener("click", (e) => { if (e.target === qrDialog) qrDialog.close(); });
  document.getElementById("qr-copy-url-btn")?.addEventListener("click", async () => {
    const url = "https://yetoaberasturi.com";
    try { await navigator.clipboard.writeText(url); } catch { /* ignore */ }
    playHudBlip(880, 0.05);
    showHudToast("✓ PORTFOLIO URL COPIED");
  });

  // Mobile Feature #5: Native iOS / Android Web Share Sheet
  document.getElementById("qr-native-share-btn")?.addEventListener("click", async () => {
    const shareData = {
      title: "YETO ABERASTURI® — Creative Director & App Developer",
      text: "Check out Yeto Aberasturi's interactive Game-OS portfolio.",
      url: "https://yetoaberasturi.com",
    };
    if (navigator.share) {
      try {
        await navigator.share(shareData);
        return;
      } catch { /* user cancelled */ }
    }
    try { await navigator.clipboard.writeText(shareData.url); } catch { /* ignore */ }
    showHudToast("✓ LINK COPIED (SHARE READY)");
  });

  // Mobile Feature #4: Speed-Dial shortcuts for .vcf & Share QR
  document.getElementById("msd-vcard-btn")?.addEventListener("click", () => {
    document.getElementById("download-vcard-btn")?.click();
  });
  document.getElementById("msd-qr-btn")?.addEventListener("click", () => {
    document.getElementById("open-qr-btn")?.click();
  });

  // Mobile Feature #7: Auto-collapse Scope Estimator details on narrow phones
  if (window.innerWidth <= 720) {
    document.querySelector(".scope-mobile-details")?.removeAttribute("open");
  }

  // Final Feature #1: Floating Mini-Terminal Quick Command Bar (/ key)
  const mtbForm = document.getElementById("mini-terminal-bar");
  const mtbInput = document.getElementById("mtb-input");
  const mtbClose = document.getElementById("mtb-close");

  const closeMtb = () => {
    if (!mtbForm) return;
    mtbForm.hidden = true;
    mtbInput?.blur();
  };

  mtbClose?.addEventListener("click", closeMtb);
  mtbForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const raw = (mtbInput?.value || "").trim().toLowerCase();
    if (mtbInput) mtbInput.value = "";
    closeMtb();
    if (!raw) return;

    if (["home", "work", "skills", "services", "about", "contact"].includes(raw)) {
      window.navigateYetoView?.(raw === "skills" ? "services" : raw);
    } else if (raw === "hosaku") {
      window.navigateYetoView?.("about", "hosaku");
    } else if (raw === "experience" || raw === "journey") {
      window.navigateYetoView?.("about", "experience");
    } else if (raw === "replay" || raw === "intro") {
      window.replayYetoIntro?.();
    } else if (raw === "zen") {
      window.toggleYetoZen?.();
    } else if (raw === "fps") {
      window.toggleYetoFps?.();
    } else if (raw === "xray") {
      window.toggleYetoXray?.();
    } else if (raw === "matrix") {
      window.toggleYetoMatrix?.();
    } else if (raw === "overdrive") {
      window.triggerYetoOverdrive?.();
    } else if (raw.startsWith("theme ")) {
      const th = raw.replace("theme ", "").trim();
      document.querySelector(`.theme-dot[data-theme="${th}"]`)?.click();
    } else {
      showHudToast(`UNKNOWN CMD: "${raw}"`);
    }
  });

  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (e.key === "Escape" && mtbForm && !mtbForm.hidden) {
      closeMtb();
      return;
    }
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "/" && !e.ctrlKey && !e.metaKey && mtbForm) {
      e.preventDefault();
      mtbForm.hidden = false;
      mtbInput?.focus();
      playHudBlip(820, 0.045);
    }
  });

  // Final Feature #2: Brand Moodboard Ambient Glow Sync on Work Facecards
  const auraEl = document.querySelector(".os-ambient-aura");
  const faceGrid = document.getElementById("facecard-grid");
  if (auraEl && faceGrid) {
    faceGrid.addEventListener("mouseover", (e) => {
      const card = e.target.closest(".facecard");
      if (!card) return;
      const accent = card.style.getPropertyValue("--brand-accent");
      if (accent) auraEl.style.setProperty("--aura-a", `${accent}33`);
    });
    faceGrid.addEventListener("mouseleave", () => {
      auraEl.style.removeProperty("--aura-a");
    });
  }

  // Final Feature #3: 3D Flippable Digital Business Card inside QR Modal
  const bizScene = document.getElementById("bizcard-scene");
  const bizInner = document.getElementById("bizcard-inner");
  bizScene?.addEventListener("click", () => {
    bizInner?.classList.toggle("is-flipped");
    playHudBlip(840, 0.05);
  });

  // Final Feature #4: Subtle Mobile Device Gyroscope Parallax
  if (window.innerWidth <= 900 && "DeviceOrientationEvent" in window) {
    window.addEventListener(
      "deviceorientation",
      (ev) => {
        if (ev.gamma === null || ev.beta === null) return;
        const gx = Math.max(-18, Math.min(18, ev.gamma)) * 0.45;
        const gy = Math.max(-18, Math.min(18, ev.beta - 45)) * 0.35;
        if (auraEl) {
          auraEl.style.transform = `translate3d(${gx.toFixed(1)}px, ${gy.toFixed(1)}px, 0)`;
        }
      },
      { passive: true }
    );
  }

  // #4 Live FPS Engine Telemetry Pill (Shift+F)
  const fpsPill = document.getElementById("fps-pill");
  const fpsReadout = document.getElementById("fps-readout");
  let fpsActive = false;
  let frames = 0;
  let lastFpsTs = performance.now();

  const tickFps = (now) => {
    if (!fpsActive) return;
    frames++;
    if (now - lastFpsTs >= 500) {
      const fps = Math.min(120, Math.round((frames * 1000) / (now - lastFpsTs)));
      if (fpsReadout) fpsReadout.textContent = `${fps} FPS`;
      frames = 0;
      lastFpsTs = now;
    }
    requestAnimationFrame(tickFps);
  };

  window.toggleYetoFps = () => {
    fpsActive = !fpsActive;
    if (fpsPill) fpsPill.hidden = !fpsActive;
    playHudBlip(fpsActive ? 860 : 540, 0.05);
    if (fpsActive) {
      frames = 0;
      lastFpsTs = performance.now();
      requestAnimationFrame(tickFps);
      showHudToast("▸ LIVE FPS TELEMETRY ENABLED");
    }
  };

  // #6 Smart Deep-Link Welcome Toast (if visitor arrived directly at #work/#services/#about/#contact)
  const initialHash = (window.location.hash || "").replace(/^#/, "");
  if (["work", "services", "about", "contact"].includes(initialHash)) {
    setTimeout(() => {
      showHudToast(`▸ DIRECT UPLINK: ${initialHash.toUpperCase()} SCREEN`);
    }, 900);
  }

  // #7 Global Shortcuts: Shift+Z (Zen), Shift+F (FPS), T (Theme Cycle), Esc (Exit Zen)
  const themeOrder = ["blue", "emerald", "crimson"];
  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key === "Escape" && document.body.classList.contains("zen-mode")) {
      window.toggleYetoZen(true);
      return;
    }
    if (e.shiftKey && e.key.toLowerCase() === "z") {
      e.preventDefault();
      window.toggleYetoZen();
    } else if (e.shiftKey && e.key.toLowerCase() === "f") {
      e.preventDefault();
      window.toggleYetoFps();
    } else if (!e.shiftKey && !e.ctrlKey && !e.metaKey && e.key.toLowerCase() === "t") {
      const cur = document.documentElement.getAttribute("data-hud-theme") || "blue";
      const next = themeOrder[(themeOrder.indexOf(cur) + 1) % themeOrder.length];
      document.querySelector(`.theme-dot[data-theme="${next}"]`)?.click();
    }
  });

  // #1 Lightweight Neon Cursor Spark Trail (Desktop only, respects reduced motion)
  if (window.innerWidth >= 900 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    let lastSpark = 0;
    document.addEventListener("mousemove", (e) => {
      const now = performance.now();
      if (now - lastSpark < 55) return;
      lastSpark = now;
      const dot = document.createElement("span");
      dot.style.cssText = `
        position:fixed;left:${e.clientX}px;top:${e.clientY}px;width:5px;height:5px;
        border-radius:50%;pointer-events:none;z-index:930;
        background:${Math.random() > 0.35 ? "#5C8DFF" : "#FF2A3B"};
        box-shadow:0 0 8px currentColor;transform:translate(-50%,-50%);
        transition:transform 0.45s ease-out,opacity 0.45s ease-out;
      `;
      document.body.appendChild(dot);
      requestAnimationFrame(() => {
        dot.style.transform = `translate(${(Math.random() - 0.5) * 18}px, ${(Math.random() - 0.5) * 18}px) scale(0.1)`;
        dot.style.opacity = "0";
      });
      setTimeout(() => dot.remove(), 460);
    });
  }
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

function initSevenAddOns() {
  // #1 Floating YETO-AI Creative Brief Assistant
  const aiFab = document.getElementById("yeto-ai-fab");
  const aiPanel = document.getElementById("yeto-ai-panel");
  const aiClose = document.getElementById("yeto-ai-close");
  const aiLog = document.getElementById("yeto-ai-log");
  const aiPrompts = document.getElementById("yeto-ai-prompts");

  const QA = {
    services: {
      q: "Services & Skills",
      a: "Yeto covers Brand Identity, Graphic Design, Meta Campaigns, CapCut/AI Video, and Custom Web & App Development.",
      go: { view: "services", label: "Open 3D Skill Revolver →" },
    },
    handyplay: {
      q: "HandyPlay App",
      a: "HandyPlay Therapy (handyplaytherapy.com) is Yeto's featured full-stack clinical scheduling & parent-portal web app.",
      go: { view: "work", label: "View HandyPlay Showcase →" },
    },
    hosaku: {
      q: "Hosaku Venture",
      a: "Yeto co-founded Applied Bio-Solutions (Hosaku) from 2015–2023, bringing microbial soil inoculants to Filipino farmers nationwide.",
      go: { view: "about", sub: "hosaku", label: "Launch Bio-Lab Simulator →" },
    },
    timeline: {
      q: "Turnaround Time",
      a: "Brand sprints take 3–5 days, landing pages ~1 week, and full custom web apps 2–4 weeks. Try the live Scope Estimator!",
      go: { view: "services", label: "Open Scope Estimator →" },
    },
    hire: {
      q: "How to Hire",
      a: "Reach Yeto directly at yeto.aberasturi@gmail.com, 0926-22-33333, or transmit a project brief via the Contact screen.",
      go: { view: "contact", label: "Go to Contact Console →" },
    },
  };

  aiFab?.addEventListener("click", () => {
    if (!aiPanel) return;
    const open = aiPanel.hidden;
    aiPanel.hidden = !open;
    aiFab.setAttribute("aria-expanded", String(open));
    playHudBlip(open ? 840 : 560, 0.045);
  });

  aiClose?.addEventListener("click", () => {
    if (aiPanel) aiPanel.hidden = true;
    aiFab?.setAttribute("aria-expanded", "false");
  });

  aiPrompts?.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-q]");
    if (!btn || !aiLog) return;
    const item = QA[btn.dataset.q];
    if (!item) return;
    playHudBlip(780, 0.045);

    const uDiv = document.createElement("div");
    uDiv.className = "ai-msg is-user";
    uDiv.textContent = item.q;
    aiLog.appendChild(uDiv);

    const bDiv = document.createElement("div");
    bDiv.className = "ai-msg is-bot";
    bDiv.innerHTML = `<div>${item.a}</div><button type="button" class="ai-jump-btn">${item.go.label}</button>`;
    bDiv.querySelector(".ai-jump-btn")?.addEventListener("click", () => {
      if (aiPanel) aiPanel.hidden = true;
      window.navigateYetoView?.(item.go.view, item.go.sub || null);
    });
    aiLog.appendChild(bDiv);
    aiLog.scrollTop = aiLog.scrollHeight;
  });

  // #2 Live Brand Identity Color Lab
  const VIBES = {
    industrial: {
      tag: "DIRECTION 01 // INDUSTRIAL POWER",
      word: "HEAVY PRECISION",
      desc: "High-contrast steel obsidian, safety crimson, and condensed display type built for logistics & construction fleets.",
      accent: "#FF2A3B",
      bg: "#121626",
      swatches: ["#0B0F1A", "#FF2A3B", "#F59E0B"],
    },
    biotech: {
      tag: "DIRECTION 02 // CLEAN BIOTECH",
      word: "LIVING ECOLOGY",
      desc: "Organic emerald, deep forest slate, and crisp scientific geometry tailored for agri-tech and healthcare brands.",
      accent: "#4ADE80",
      bg: "#091A13",
      swatches: ["#07140E", "#4ADE80", "#FACC15"],
    },
    tech: {
      tag: "DIRECTION 03 // TECH STARTUP",
      word: "KINETIC VELOCITY",
      desc: "Electric cobalt, neon cyan accents, and sleek monospace telemetry crafted for modern SaaS and mobile apps.",
      accent: "#5C8DFF",
      bg: "#0C1530",
      swatches: ["#080D1C", "#2563FF", "#22D3EE"],
    },
    luxury: {
      tag: "DIRECTION 04 // LUXURY MINIMAL",
      word: "QUIET AUTHORITY",
      desc: "Warm ivory, matte obsidian, and restrained champagne gold with editorial spacing for premium hospitality & estates.",
      accent: "#E2C08D",
      bg: "#141210",
      swatches: ["#0B0A09", "#E2C08D", "#F5F2EB"],
    },
  };

  let activeVibe = "industrial";
  const labCard = document.getElementById("lab-preview-card");
  const labTag = document.getElementById("lab-preview-tag");
  const labWord = document.getElementById("lab-preview-word");
  const labDesc = document.getElementById("lab-preview-desc");
  const labSwatches = document.getElementById("lab-swatches");
  const labPresets = document.querySelectorAll("#brand-lab-presets .lab-preset");

  const applyVibe = (key) => {
    const v = VIBES[key] || VIBES.industrial;
    activeVibe = key;
    if (labCard) {
      labCard.style.setProperty("--lab-accent", v.accent);
      labCard.style.setProperty("--lab-bg", v.bg);
    }
    if (labTag) labTag.textContent = v.tag;
    if (labWord) labWord.textContent = v.word;
    if (labDesc) labDesc.textContent = v.desc;
    if (labSwatches) {
      labSwatches.innerHTML = v.swatches
        .map((hex) => `<span><i style="background:${hex}"></i>${hex}</span>`)
        .join("");
    }
    labPresets.forEach((b) => b.classList.toggle("is-active", b.dataset.vibe === key));
  };

  if (labCard) {
    applyVibe("industrial");
    labPresets.forEach((btn) => {
      btn.addEventListener("click", () => {
        playHudBlip(760, 0.045);
        applyVibe(btn.dataset.vibe || "industrial");
      });
    });

    document.getElementById("lab-build-btn")?.addEventListener("click", () => {
      const v = VIBES[activeVibe];
      const msgEl = document.getElementById("sender-message");
      if (msgEl && v) {
        msgEl.value = `Hi Yeto! I loved the "${v.word}" (${v.tag}) brand direction from your Brand Color Lab. Let's build a brand identity with this vibe:`;
      }
      window.navigateYetoView?.("contact");
      setTimeout(() => msgEl?.focus(), 250);
    });
  }

  // #3 Design-to-Code Split Curtain on HandyPlay
  const wcToggle = document.getElementById("toggle-wireframe-curtain");
  const wcBox = document.getElementById("wireframe-curtain-box");
  const wcRange = document.getElementById("wc-range");
  const wcWire = document.getElementById("wc-wireframe");
  const wcDiv = document.getElementById("wc-divider");

  wcToggle?.addEventListener("click", () => {
    if (!wcBox) return;
    wcBox.hidden = !wcBox.hidden;
    playHudBlip(wcBox.hidden ? 560 : 840, 0.05);
  });

  wcRange?.addEventListener("input", () => {
    const v = Number(wcRange.value);
    if (wcWire) wcWire.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
    if (wcDiv) wcDiv.style.left = `${v}%`;
  });

  // #4 Playable 6-Note Pentatonic Keycap Synthesizer
  const synthNotes = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
  const playSynthTone = (freq) => {
    try {
      const ctx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
      audioCtx = ctx;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime);
      gain.gain.setValueAtTime(0.07, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.28);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.28);
    } catch { /* ignore */ }
  };

  const navCaps = Array.from(document.querySelectorAll(".brand-mark .keycap"));
  navCaps.forEach((cap, idx) => {
    cap.addEventListener("mouseenter", () => {
      if (!sfxEnabled) return;
      playSynthTone(synthNotes[idx % synthNotes.length]);
      cap.classList.add("is-synth-hit");
      setTimeout(() => cap.classList.remove("is-synth-hit"), 240);
    });
  });

  // #5 3D Holographic VIP Studio Pass Modal
  const vipDialog = document.getElementById("vip-pass-dialog");
  const vipCard = document.getElementById("vip-card");
  document.getElementById("open-vip-btn")?.addEventListener("click", () => {
    playHudBlip(880, 0.06, "sine");
    vipDialog?.showModal();
  });
  document.getElementById("vip-close")?.addEventListener("click", () => vipDialog?.close());
  vipDialog?.addEventListener("click", (e) => { if (e.target === vipDialog) vipDialog.close(); });

  vipCard?.addEventListener("mousemove", (e) => {
    const r = vipCard.getBoundingClientRect();
    const px = ((e.clientX - r.left) / r.width) * 100;
    const py = ((e.clientY - r.top) / r.height) * 100;
    const rx = ((py / 100) - 0.5) * -14;
    const ry = ((px / 100) - 0.5) * 14;
    vipCard.style.setProperty("--vx", `${px}%`);
    vipCard.style.setProperty("--vy", `${py}%`);
    vipCard.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
  });
  vipCard?.addEventListener("mouseleave", () => {
    vipCard.style.transform = "";
  });

  // #7 1-Click Copy Team Pitch on Contact
  document.getElementById("copy-team-pitch-btn")?.addEventListener("click", async () => {
    const pitch = [
      'Jacinto "Yeto" Aberasturi Jr. — Creative Director, Graphic Designer & App Developer (Cebu City, PH)',
      "• Portfolio: https://yetoaberasturi.com",
      "• Featured Live App: https://handyplaytherapy.com",
      "• Direct: yeto.aberasturi@gmail.com | 0926-22-33333",
    ].join("\n");
    try { await navigator.clipboard.writeText(pitch); } catch { /* ignore */ }
    playHudBlip(880, 0.06);
    showHudToast("✓ TEAM PITCH SUMMARY COPIED");
  });
}

/* ==========================================================================
   Animated Random Bible Verse Header Ribbon (Changes every 5 seconds)
   ========================================================================== */

function initBibleVerseRibbon() {
  const ribbon = document.getElementById("verse-ribbon");
  const track = document.getElementById("verse-track");
  const textEl = document.getElementById("verse-text");
  const refEl = document.getElementById("verse-ref");
  const timerFill = document.getElementById("verse-timer-fill");
  const nextBtn = document.getElementById("verse-next-btn");
  if (!ribbon || !track || !textEl || !refEl) return;

  const VERSES = [
    { text: "“I can do all things through Christ who strengthens me.”", ref: "PHILIPPIANS 4:13" },
    { text: "“For I know the plans I have for you, plans to prosper you and give you hope and a future.”", ref: "JEREMIAH 29:11" },
    { text: "“Trust in the Lord with all your heart and lean not on your own understanding.”", ref: "PROVERBS 3:5" },
    { text: "“Whatever you do, work at it with all your heart, as working for the Lord.”", ref: "COLOSSIANS 3:23" },
    { text: "“Be strong and courageous. Do not be afraid; for the Lord your God will be with you wherever you go.”", ref: "JOSHUA 1:9" },
    { text: "“Those who hope in the Lord will renew their strength. They will soar on wings like eagles.”", ref: "ISAIAH 40:31" },
    { text: "“Commit to the Lord whatever you do, and He will establish your plans.”", ref: "PROVERBS 16:3" },
    { text: "“And we know that in all things God works for the good of those who love Him.”", ref: "ROMANS 8:28" },
    { text: "“The Lord is my shepherd, I lack nothing.”", ref: "PSALM 23:1" },
    { text: "“Let your light shine before others, that they may see your good deeds.”", ref: "MATTHEW 5:16" },
    { text: "“Do everything in love.”", ref: "1 CORINTHIANS 16:14" },
    { text: "“For God has not given us a spirit of fear, but of power, love, and a sound mind.”", ref: "2 TIMOTHY 1:7" },
    { text: "“This is the day the Lord has made; let us rejoice and be glad in it.”", ref: "PSALM 118:24" },
    { text: "“For we are God's handiwork, created in Christ Jesus to do good works.”", ref: "EPHESIANS 2:10" },
    { text: "“May the God of hope fill you with all joy and peace as you trust in Him.”", ref: "ROMANS 15:13" },
    { text: "“God is our refuge and strength, an ever-present help in trouble.”", ref: "PSALM 46:1" },
    { text: "“Do not fear, for I am with you; I will strengthen you and help you.”", ref: "ISAIAH 41:10" },
    { text: "“Delight yourself in the Lord, and He will give you the desires of your heart.”", ref: "PSALM 37:4" },
  ];

  let lastIdx = -1;
  let paused = false;
  let intervalId = null;

  const showRandomVerse = () => {
    let idx = Math.floor(Math.random() * VERSES.length);
    if (idx === lastIdx) idx = (idx + 1) % VERSES.length;
    lastIdx = idx;

    const v = VERSES[idx];
    textEl.textContent = v.text;
    refEl.textContent = v.ref;

    // Restart kinetic drift & 5s timer bar cleanly
    track.style.animation = "none";
    if (timerFill) timerFill.style.animation = "none";
    void track.offsetWidth;
    track.style.animation = "";
    if (timerFill) timerFill.style.animation = "";
  };

  const resetTimer = () => {
    if (intervalId) clearInterval(intervalId);
    intervalId = setInterval(() => {
      if (!paused) showRandomVerse();
    }, 5000);
  };

  ribbon.addEventListener("mouseenter", () => {
    paused = true;
    ribbon.classList.add("is-paused");
  });

  ribbon.addEventListener("mouseleave", () => {
    paused = false;
    ribbon.classList.remove("is-paused");
  });

  ribbon.addEventListener("click", () => {
    playHudBlip(820, 0.045);
    showRandomVerse();
    resetTimer();
  });

  nextBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    playHudBlip(820, 0.045);
    showRandomVerse();
    resetTimer();
  });

  showRandomVerse();
  resetTimer();
}

/* ==========================================================================
   10 Final Pre-Deploy Visual & Animation Features
   ========================================================================== */

function initTenFinalPolish() {
  // #1 Interactive Radial Glass Spotlight on HUD Panels (Desktop)
  if (window.innerWidth >= 900) {
    document.querySelectorAll(".hud-panel, .hosaku-dossier, .scope-estimator, .brand-lab-card").forEach((panel) => {
      panel.addEventListener("mousemove", (e) => {
        const r = panel.getBoundingClientRect();
        panel.style.setProperty("--px", `${e.clientX - r.left}px`);
        panel.style.setProperty("--py", `${e.clientY - r.top}px`);
      });
    });
  }

  // #3 Live Cebu City Sky Mood (Time-of-Day PHT Ambient Tag inside Radar Popover)
  const radarPop = document.getElementById("cebu-radar-popover");
  if (radarPop && !document.getElementById("radar-sky-mood")) {
    const moodEl = document.createElement("span");
    moodEl.id = "radar-sky-mood";
    moodEl.className = "radar-sky-mood";
    const meta = radarPop.querySelector(".radar-pop-meta");
    if (meta) radarPop.insertBefore(moodEl, meta);

    const updateMood = () => {
      try {
        const h = Number(
          new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Manila", hour: "numeric", hour12: false }).format(new Date())
        ) % 24;
        if (h >= 5 && h < 11) moodEl.textContent = "☀ MORNING STUDIO · CEBU SKY";
        else if (h >= 11 && h < 16) moodEl.textContent = "🌤 MIDDAY PEAK · CEBU SKY";
        else if (h >= 16 && h < 19) moodEl.textContent = "🌅 GOLDEN HOUR · CEBU SKY";
        else moodEl.textContent = "🌙 NIGHT OWL CODING · CEBU SKY";
      } catch {
        moodEl.textContent = "✦ CEBU STUDIO · UTC+8";
      }
    };
    updateMood();
    setInterval(updateMood, 60000);
  }

  // #4 Secret Signature Code ("YETO" typed anywhere outside inputs -> Overdrive + Trophy!)
  let secretBuf = "";
  document.addEventListener("keydown", (e) => {
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || tag === "select") return;
    if (e.key.length === 1) {
      secretBuf = (secretBuf + e.key.toLowerCase()).slice(-4);
      if (secretBuf === "yeto") {
        secretBuf = "";
        window.triggerYetoOverdrive?.();
        window.unlockYetoTrophy?.("YETO SIGNATURE CODE");
        showHudToast("✦ SECRET CODE UNLOCKED: YETO SIGNATURE MODE!");
      }
    }
  });

  // #5 Smooth Hero Stat Number Count-Up
  document.querySelectorAll(".hud-stat-val").forEach((el) => {
    const raw = (el.textContent || "").trim();
    const match = raw.match(/^(.*?)(\d+)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr);
    if (!target) return;
    let frame = 0;
    const total = 28;
    const step = () => {
      frame++;
      const eased = 1 - Math.pow(1 - frame / total, 3);
      el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
      if (frame < total) requestAnimationFrame(step);
      else el.textContent = raw;
    };
    requestAnimationFrame(step);
  });

  // #7 Quick-Copy Ripple Feedback on Contact Telemetry Cards
  document.querySelectorAll(".contact-telemetry .tel-box").forEach((box) => {
    box.addEventListener("click", () => {
      box.classList.add("is-copied");
      setTimeout(() => box.classList.remove("is-copied"), 900);
    });
  });

  // #9 Pentatonic Audio Pitch Scale when navigating Command Palette
  const cmdSearch = document.getElementById("cmd-search");
  const cmdScale = [523, 587, 659, 784, 880];
  let cmdTick = 0;
  cmdSearch?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      cmdTick = (cmdTick + 1) % cmdScale.length;
      playHudBlip(cmdScale[cmdTick], 0.035, "sine");
    }
  });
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

  // #18 View-Switch Section Title Cyber-Decode Reveal
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/#";
    window.decodeYetoTitle = (el) => {
      if (!el) return;
      const target = el.dataset.origTitle || el.textContent;
      el.dataset.origTitle = target;
      if (el._decodeTimer) clearInterval(el._decodeTimer);
      let iter = 0;
      el._decodeTimer = setInterval(() => {
        el.textContent = target
          .split("")
          .map((ch, idx) => {
            if (ch === " " || ch === "&") return ch;
            if (idx < iter) return target[idx];
            return glyphs[Math.floor(Math.random() * glyphs.length)];
          })
          .join("");
        iter += 1.8;
        if (iter >= target.length) {
          el.textContent = target;
          clearInterval(el._decodeTimer);
          el._decodeTimer = null;
        }
      }, 20);
    };
  }
}

/* ==========================================================================
   Lightweight Ambient Cyber-Particle Canvas (+ #16 Matrix Rain Mode)
   ========================================================================== */

function initHudCanvas() {
  const canvas = document.getElementById("hud-canvas");
  if (!canvas) return;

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
  if (globeCanvas) {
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
      if (document.documentElement.getAttribute("data-active-view") !== "contact") {
        requestAnimationFrame(drawGlobe);
        return;
      }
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
