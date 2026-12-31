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
let masterVolume = 0.75;
try {
  const sv = Number(localStorage.getItem("yeto-master-vol"));
  if (!Number.isNaN(sv) && sv >= 0 && sv <= 1) masterVolume = sv;
} catch { /* ignore */ }

function playHudBlip(freq = 640, duration = 0.075, type = "sine") {
  if (!sfxEnabled || masterVolume <= 0.01) return;
  try {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    const now = audioCtx.currentTime;
    const dur = Math.max(0.05, duration);

    // Studio-grade dual-harmonic glassy crystal UI pluck (warm + zero harshness)
    const filt = audioCtx.createBiquadFilter();
    filt.type = "lowpass";
    filt.frequency.setValueAtTime(2400, now);
    filt.frequency.exponentialRampToValueAtTime(680, now + dur);

    const master = audioCtx.createGain();
    master.gain.setValueAtTime(0.0008, now);
    master.gain.linearRampToValueAtTime(0.052 * masterVolume, now + 0.008);
    master.gain.exponentialRampToValueAtTime(0.0008, now + dur);

    const osc1 = audioCtx.createOscillator();
    osc1.type = type === "sawtooth" || type === "square" ? "triangle" : "sine";
    osc1.frequency.setValueAtTime(freq, now);
    osc1.frequency.exponentialRampToValueAtTime(freq * 1.03, now + dur);

    const osc2 = audioCtx.createOscillator();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(freq * 1.5, now); // warm harmonic fifth shimmer

    const g2 = audioCtx.createGain();
    g2.gain.setValueAtTime(0.28, now);

    osc1.connect(filt);
    osc2.connect(g2);
    g2.connect(filt);
    filt.connect(master);
    master.connect(audioCtx.destination);

    osc1.start(now);
    osc2.start(now);
    osc1.stop(now + dur + 0.01);
    osc2.stop(now + dur + 0.01);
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
  safeInit(initTenPrePushFeatures);
  safeInit(initVisitorPersonalizationAndCounter);
  safeInit(initSecretEasterEggs);
  safeInit(initPerformanceAndPolish10);
  safeInit(initAudioAndMusicEngine);
  safeInit(initStudioExpansion10);
  safeInit(initPlayer2CommandDeck);
  safeInit(initPlayer2ExpansionPack10);
  safeInit(initLiveIpNewsTicker);
  safeInit(initPlayer2SpecialMoments);
  safeInit(initGameplay10Pack);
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
      if (active) btn.classList.add("is-visited");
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

    // #10 Dynamic Browser Tab Title per Active Screen
    const tabTitles = {
      home: "YETO ABERASTURI® // Creative Director & App Developer",
      work: "YETO® // Work Archive & Brand Roster",
      services: "YETO® // 3D Skill Revolver & Services",
      about: "YETO® // About, Experience & Hosaku",
      contact: "YETO® // Contact & Orbital Comms",
    };
    window._yetoActiveTitle = tabTitles[target] || tabTitles.home;
    document.title = window._yetoActiveTitle;

    if (changed) {
      window.playYetoTabWhoosh?.();
      window.scrollTo(0, 0);
      if (document.activeElement && document.activeElement !== document.body && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
        document.activeElement.blur?.();
      }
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
      window.animateYetoLvl77?.();
    }

    // Track visited portfolio screens for the Strict Terminal Unlock Gate
    if (["work", "services", "about", "contact"].includes(target)) {
      if (!window._yetoVisitedViews) {
        window._yetoVisitedViews = new Set();
        try {
          const saved = JSON.parse(sessionStorage.getItem("yeto-visited-views") || "[]");
          if (Array.isArray(saved)) saved.forEach((v) => window._yetoVisitedViews.add(v));
        } catch { /* ignore */ }
      }
      const hadAll = window._yetoVisitedViews.size >= 4;
      window._yetoVisitedViews.add(target);
      try { sessionStorage.setItem("yeto-visited-views", JSON.stringify([...window._yetoVisitedViews])); } catch { /* ignore */ }
      if (!hadAll && window._yetoVisitedViews.size >= 4) {
        const who = (window._yetoVisitorName || "PLAYER 2").toUpperCase();
        setTimeout(() => {
          window.triggerYetoOverdrive?.();
          showHudToast(`🔓 UNLIMITED TERMINAL PLAY UNLOCKED FOR ${who}! ALL 4 SCREENS EXPLORED!`);
        }, 420);
      }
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
      if (activeTitle && !activeTitle.hasAttribute("data-no-decode") && typeof window.decodeYetoTitle === "function") {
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
    const isStarred = window._yetoShortlist?.has(brand.id);
    card.innerHTML = `
      ${bgHtml}
      <span class="facecard-sheen" aria-hidden="true"></span>
      <button type="button" class="facecard-star${isStarred ? " is-starred" : ""}" data-star-id="${brand.id}" aria-label="Bookmark ${brand.title}" title="Shortlist brand">${isStarred ? "★" : "☆"}</button>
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
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
      requestAnimationFrame(drawPlasmaGated);
    };

    // Speed Fix #1: yield off-tab instead of 60fps spin
    const drawPlasmaGated = (ts) => {
      if (document.hidden || document.documentElement.getAttribute("data-active-view") !== "services") {
        setTimeout(() => requestAnimationFrame(drawPlasmaGated), 500);
        return;
      }
      drawPlasma(ts);
    };
    requestAnimationFrame(drawPlasmaGated);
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

    let endorsedQuests = new Set();
    try {
      const saved = JSON.parse(localStorage.getItem("yeto-endorsed-quests") || "[]");
      if (Array.isArray(saved)) saved.forEach((n) => endorsedQuests.add(Number(n)));
    } catch { /* ignore */ }
    const isEndorsed = endorsedQuests.has(cur.lvl);

    stageEl.innerHTML = `
      <div class="quest-flip-scene" title="Click card to flip badge">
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
            <div class="quest-interact-bar">
              <div class="quest-interact-btns">
                <button type="button" class="quest-action-btn ${isEndorsed ? "is-endorsed" : ""}" id="quest-endorse-btn">
                  ${isEndorsed ? "✓ ENDORSED" : "👏 Endorse Quest"}
                </button>
                <button type="button" class="quest-action-btn is-ask" id="quest-ask-btn">
                  💬 Ask About This Quest →
                </button>
              </div>
              <span class="quest-endorse-meter">ENDORSED: ${endorsedQuests.size}/${chrono.length}</span>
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
            <div class="quest-interact-bar">
              <div class="quest-interact-btns">
                <button type="button" class="quest-action-btn ${isEndorsed ? "is-endorsed" : ""}" id="quest-endorse-btn-back">
                  ${isEndorsed ? "✓ ENDORSED" : "👏 Endorse Quest"}
                </button>
                <button type="button" class="quest-action-btn is-ask" id="quest-ask-btn-back">
                  💬 Ask About This Quest →
                </button>
              </div>
              <span class="quest-endorse-meter">ENDORSED: ${endorsedQuests.size}/${chrono.length}</span>
            </div>
          </div>
        </div>
      </div>
    `;

    const flipCard = document.getElementById("quest-flip-card");
    flipCard?.addEventListener("click", (ev) => {
      if (ev.target.closest(".quest-action-btn")) return;
      autoTour = false;
      syncTourBtn();
      flipCard.classList.toggle("is-flipped");
      playHudBlip(820, 0.05);
    });

    const handleEndorse = (ev) => {
      ev.stopPropagation();
      autoTour = false;
      syncTourBtn();
      const who = (window._yetoVisitorName || "PLAYER 2").toUpperCase();
      if (endorsedQuests.has(cur.lvl)) {
        endorsedQuests.delete(cur.lvl);
        playHudBlip(620, 0.04);
      } else {
        endorsedQuests.add(cur.lvl);
        playHudBlip(940, 0.07, "sine");
        window.triggerYetoOverdrive?.();
        if (endorsedQuests.size >= chrono.length) {
          showHudToast(`🏅 ${who} ENDORSED ALL ${chrono.length} CAREER QUESTS — QUEST MASTER!`);
        } else {
          showHudToast(`👏 ${who} ENDORSED LVL 0${cur.lvl}: ${cur.role.toUpperCase()}!`);
        }
      }
      try { localStorage.setItem("yeto-endorsed-quests", JSON.stringify([...endorsedQuests])); } catch { /* ignore */ }
      renderTrack();
    };

    const handleAskQuest = (ev) => {
      ev.stopPropagation();
      autoTour = false;
      syncTourBtn();
      playHudBlip(860, 0.05);
      const who = window._yetoVisitorName ? `Hi Yeto, this is ${window._yetoVisitorName}!` : "Hi Yeto!";
      window.navigateYetoView?.("contact");
      const msgEl = document.getElementById("sender-message");
      if (msgEl) {
        msgEl.value = `${who} I checked out your LVL 0${cur.lvl} Career Quest (${cur.role} at ${cur.org}, ${cur.period}) and would love to connect about a similar role or project.`;
        msgEl.dispatchEvent(new Event("input", { bubbles: true }));
      }
      showHudToast(`💬 QUEST BRIEF LOADED: ${cur.org.toUpperCase()}`);
    };

    document.getElementById("quest-endorse-btn")?.addEventListener("click", handleEndorse);
    document.getElementById("quest-endorse-btn-back")?.addEventListener("click", handleEndorse);
    document.getElementById("quest-ask-btn")?.addEventListener("click", handleAskQuest);
    document.getElementById("quest-ask-btn-back")?.addEventListener("click", handleAskQuest);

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

  let mode = 0; // 0 = OFF, 1 = SFX ON (background synth drone removed)
  btn.addEventListener("click", () => {
    mode = (mode + 1) % 2;
    sfxEnabled = mode === 1;
    synthMode = false;
    stopAmbientSynth();
    btn.setAttribute("aria-pressed", String(sfxEnabled));
    btn.classList.remove("is-synth");

    if (mode === 0) {
      label.textContent = "SFX OFF";
      showHudToast("AUDIO MUTED");
    } else {
      label.textContent = "SFX ON";
      playHudBlip(880, 0.08, "sine");
      showHudToast("✓ HUD SFX ARMED");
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
        { card: { badge: "✦ 25+ YEARS · LVL 77 READY", detail: "LOOPING BACK TO ACT 01...", accent: "#FACC15" }, pause: 2200 },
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

    // Direct Warp Navigation Commands always allowed (even when locked!)
    if (["work", "skills", "services", "about", "contact", "home"].includes(cmd)) {
      const target = cmd === "skills" ? "services" : cmd;
      const labels = {
        work: "02 WORK (HandyPlay App & 5 Brands)",
        services: "03 SKILLS (3D Revolver & Launch Console)",
        about: "04 ABOUT (Profile, 8 Career Quests & Hosaku Bio-Lab)",
        contact: "05 CONTACT (Transmission Console & Live Visitor Wall)",
        home: "01 HOME DECK",
      };
      appendLine(`C:\\YETO\\CAREER> ${raw}`, "cmd");
      appendLine(`🚀 WARPING TO ${labels[target]}...`, "ok");
      window.navigateYetoView?.(target);
      return;
    }

    // Strict Exploration Gate: 3 free interactive plays, then MUST visit Work, Skills, About & Contact to unlock unlimited play
    const exemptCmds = new Set(["clear", "cls", "help", "resume", "play"]);
    if (!exemptCmds.has(cmd)) {
      if (!window._yetoVisitedViews) {
        window._yetoVisitedViews = new Set();
        try {
          const saved = JSON.parse(sessionStorage.getItem("yeto-visited-views") || "[]");
          if (Array.isArray(saved)) saved.forEach((v) => window._yetoVisitedViews.add(v));
        } catch { /* ignore */ }
      }
      const req = [
        { id: "work", label: "WORK" },
        { id: "services", label: "SKILLS" },
        { id: "about", label: "ABOUT" },
        { id: "contact", label: "CONTACT" },
      ];
      const missing = req.filter((r) => !window._yetoVisitedViews.has(r.id));
      if (missing.length > 0) {
        window._dosFreePlays = (window._dosFreePlays || 0) + 1;
        const missingList = missing.map((m) => m.label).join(", ");
        const visitedCount = 4 - missing.length;
        const statusLine = req
          .map((r) => `${window._yetoVisitedViews.has(r.id) ? "✓" : "○"} ${r.label}`)
          .join("  |  ");

        if (window._dosFreePlays > 3) {
          const who = (window._yetoVisitorName || "EXPLORER").toUpperCase();
          appendLine(`C:\\YETO\\CAREER> ${raw}`, "cmd");
          appendLine(`🔒 TERMINAL PLAY LOCKED, ${who}! You still need to visit: ${missingList}`, "warn");
          appendLine(`   PROGRESS (${visitedCount}/4): ${statusLine}`, "sys");
          appendLine(`   → Type '${missing[0].label.toLowerCase()}' (or click the tabs above) to unlock unlimited play!`, "ok");
          playHudBlip(340, 0.09, "sawtooth");
          return;
        } else {
          const left = 3 - window._dosFreePlays;
          setTimeout(() => {
            appendLine(
              `🧭 TABS LEFT TO VISIT (${visitedCount}/4): ${missingList}  ·  ${left > 0 ? `${left} free terminal ${left === 1 ? "play" : "plays"} left` : "Next command requires exploring those tabs!"}`,
              "sys"
            );
          }, 320);
        }
      }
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

    // #2 Terminal Typing Mini-Game ("game") + All 20 Secret Easter Egg Commands
    const eggCmdMap = {
      akyat: ["⛰️ SUMMIT MODE ENGAGED — TOGETHER, WE RISE!", () => window.triggerYetoSummitEgg?.()],
      arcade: ["🕹️ LAUNCHING SECRET ARCADE: YETO CATCHER 77...", () => window.triggerYetoArcadeEgg?.()],
      sinulog: ["🎉 PIT SENYOR! CEBU FESTIVAL MODE ACTIVATED!", () => window.triggerYetoSinulogEgg?.()],
      psych: ["🧠 LAUNCHING BS PSYCHOLOGY MIND-READER...", () => window.triggerYetoPsychEgg?.()],
      "77": ["🔓 GODMODE CHEAT ACCEPTED! CODE: YETO77 · PRIORITY QUEUE UNLOCKED!", () => window.triggerYetoGodmodeEgg?.()],
      godmode: ["🔓 GODMODE CHEAT ACCEPTED! CODE: YETO77 · PRIORITY QUEUE UNLOCKED!", () => window.triggerYetoGodmodeEgg?.()],
      gravity: ["🌌 ZERO-GRAVITY ORBIT ENGAGED (7s)!", () => window.triggerYetoEggById?.("gravity")],
      "1999": ["📺 BOOTING 1999 CRT PHOSPHOR FLASHBACK (6s)...", () => window.triggerYetoEggById?.("crt1999")],
      harvest: ["🌱 HOSAKU GOLDEN SUPER-HARVEST OVERCHARGE!", () => window.triggerYetoEggById?.("harvest")],
      bless: ["✦ BLESSING CARD MODE ACTIVATED!", () => window.triggerYetoEggById?.("bless")],
      matrix: ["🌧️ NEON MATRIX RAIN ENGAGED (6s)!", () => window.triggerYetoEggById?.("matrix")],
      disco: ["🪩 DISCO SYNTH RAVE MODE (6s)!", () => window.triggerYetoEggById?.("disco")],
      xray: ["🩻 BLUEPRINT X-RAY WIREFRAME (6s)!", () => window.triggerYetoEggById?.("xray")],
      roll: ["🌪️ EXECUTING 360° BARREL ROLL!", () => window.triggerYetoEggById?.("roll")],
      coffee: ["☕ CEBU COFFEE OVERLOAD ACTIVATED!", () => window.triggerYetoEggById?.("coffee")],
      piano: ["🎵 RETRO SYNTH PIANO ACTIVE (KEYS A-K FOR 12s)!", () => window.triggerYetoEggById?.("piano")],
      hireme: ["🕵️ HYPNOSIS PROTOCOL ENGAGED...", () => window.triggerYetoEggById?.("hireme")],
      fireworks: ["🎆 LAUNCHING CEBU FIREWORKS FINALE!", () => window.triggerYetoEggById?.("fireworks")],
      ghost: ["🕶️ STEALTH GHOST CLOAK ACTIVE (6s)!", () => window.triggerYetoEggById?.("ghost")],
      yeto: ["👑 INNER CIRCLE KEY ACCEPTED!", () => window.triggerYetoEggById?.("yeto")],
      eggs: ["🥚 CHECKING SECRET EASTER EGG VAULT...", () => window.showYetoEggVault?.()],
    };
    if (eggCmdMap[cmd]) {
      appendLine(eggCmdMap[cmd][0], "ok");
      eggCmdMap[cmd][1]();
      return;
    }
    if (window.hasYetoExtraEgg?.(cmd)) {
      appendLine(`🥚 SECRET CODE ACCEPTED: ${cmd.toUpperCase()}!`, "ok");
      window.triggerYetoEggById?.(cmd);
      return;
    }
    if (cmd === "game") {
      const words = ["branding", "handyplay", "hosaku", "yeto", "gsap"];
      window._dosGame = { words, idx: 0, start: performance.now() };
      appendLine("══ CYBER TYPING CHALLENGE (5 WORDS) ══", "warn");
      appendLine(`TYPE THIS WORD →  ${words[0].toUpperCase()}`, "ok");
      inputEl?.focus();
      return;
    }

    if (window._dosGame) {
      const g = window._dosGame;
      if (cmd === g.words[g.idx]) {
        g.idx++;
        if (g.idx >= g.words.length) {
          const secsNum = Math.max(0.5, (performance.now() - g.start) / 1000);
          const secs = secsNum.toFixed(1);
          const totalChars = g.words.join("").length;
          const wpm = Math.max(12, Math.round((totalChars / 5) / (secsNum / 60)));
          window._dosGame = null;
          appendLine(`✓ CHALLENGE COMPLETE IN ${secs}s (${wpm} WPM)! TROPHY UNLOCKED!`, "ok");
          window.unlockYetoTrophy?.("SPEED CODER");
          window.recordYetoVisitorWpm?.(wpm);
          window.triggerYetoOverdrive?.();
        } else {
          appendLine(`✓ NICE! NEXT WORD →  ${g.words[g.idx].toUpperCase()}`, "ok");
        }
      } else {
        appendLine(`✗ Missed "${g.words[g.idx]}". Try again or type 'clear' to exit.`, "warn");
      }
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
      // Conversational YETO-OS AI Buddy + Interactive Terminal Commands & Mini-Games
      const visitor = window._yetoVisitorName || "friend";
      const q = cmd;
      const reply = (lines, cls = "ok") => {
        (Array.isArray(lines) ? lines : [lines]).forEach((line) => appendLine(line, cls));
        playHudBlip(820, 0.04, "sine");

        // Smart Auto-Tour Nudge every 3rd terminal interaction so visitors explore Work -> Skills -> About -> Contact
        window._dosCmdCount = (window._dosCmdCount || 0) + 1;
        if (window._dosCmdCount % 3 === 0) {
          const nudges = [
            `🧭 NEXT STOP, ${visitor.toUpperCase()}: Don't miss Yeto's live HandyPlay App & 5 HESREAL brands — type 'work' (or tap WORK above) to explore + unlock hidden Easter eggs!`,
            `🧭 EXPLORE TIP, ${visitor.toUpperCase()}: Want to test the 3D Skill Revolver & 4-Stage Launch Console? Type 'skills' (or tap SKILLS above)!`,
            `🧭 EXPLORE TIP, ${visitor.toUpperCase()}: Check Yeto's 25-Yr Career Quests, BS Psychology Mind-Reader & Hosaku Bio-Lab — type 'about' (or tap ABOUT above)!`,
            `🧭 FINAL STOP, ${visitor.toUpperCase()}: Rate YETO-OS, sign the Live Visitor Wall, or send a brief — type 'contact' (or tap CONTACT above)!`,
          ];
          const idx = Math.floor((window._dosCmdCount / 3) - 1) % nudges.length;
          setTimeout(() => appendLine(nudges[idx], "sys"), 260);
        }
      };

      // Direct Warp Navigation Commands (work | skills | about | contact | home)
      if (["work", "skills", "services", "about", "contact", "home"].includes(q)) {
        const target = q === "skills" ? "services" : q;
        const labels = {
          work: "02 WORK (HandyPlay App & 5 Brands)",
          services: "03 SKILLS (3D Revolver & Launch Console)",
          about: "04 ABOUT (Profile, 8 Career Quests & Hosaku Bio-Lab)",
          contact: "05 CONTACT (Transmission Console & Live Visitor Wall)",
          home: "01 HOME DECK",
        };
        appendLine(`🚀 WARPING TO ${labels[target]}...`, "ok");
        playHudBlip(920, 0.06, "sine");
        window.navigateYetoView?.(target);
        return;
      }

      // Active stateful mini-games (Number Guess & Trivia)
      if (window._dosGuess && /^\d+$/.test(q)) {
        const g = window._dosGuess;
        const n = Number(q);
        g.tries++;
        if (n === g.target) {
          window._dosGuess = null;
          reply(`🎯 BOOM!! ${n} IS CORRECT IN ${g.tries} ${g.tries === 1 ? "TRY" : "TRIES"}, ${visitor.toUpperCase()}!`);
          window.triggerYetoOverdrive?.();
        } else if (n < g.target) {
          reply(`⬆ HIGHER than ${n}! (Try #${g.tries} — or type 'clear' to exit)`, "sys");
        } else {
          reply(`⬇ LOWER than ${n}! (Try #${g.tries} — or type 'clear' to exit)`, "sys");
        }
        return;
      }

      if (window._dosTrivia && ["a", "b", "c"].includes(q)) {
        const t = window._dosTrivia;
        window._dosTrivia = null;
        if (q === t.ans) {
          reply(`✓ CORRECT, ${visitor.toUpperCase()}! ${t.explain}`);
          window.triggerYetoOverdrive?.();
        } else {
          reply(`✗ Close! The answer was ${t.ans.toUpperCase()}. ${t.explain}`, "warn");
        }
        return;
      }

      // Active Hangman mini-game
      if (window._dosHangman && /^[a-z]$/.test(q)) {
        const h = window._dosHangman;
        if (h.guessed.has(q)) {
          reply(`You already tried '${q.toUpperCase()}'! Try another letter.`, "warn");
          return;
        }
        h.guessed.add(q);
        if (!h.word.includes(q)) h.lives--;
        const masked = h.word.split("").map((ch) => (h.guessed.has(ch) ? ch.toUpperCase() : "_")).join(" ");
        if (!masked.includes("_")) {
          window._dosHangman = null;
          reply(`🎉 YOU SOLVED IT: ${h.word.toUpperCase()}! NICE BRAIN, ${visitor.toUpperCase()}!`);
          window.triggerYetoOverdrive?.();
        } else if (h.lives <= 0) {
          window._dosHangman = null;
          reply(`💀 OUT OF LIVES! The word was ${h.word.toUpperCase()}. Type 'hangman' to rematch!`, "warn");
        } else {
          reply(`WORD: ${masked}   |   LIVES: ${"♥".repeat(h.lives)}   |   Type a letter!`, "sys");
        }
        return;
      }

      // Active Turn-Based RPG Boss Battle (with Critical Hits, Defend Shield & 3 Boss Tiers!)
      if (window._dosBattle && ["attack", "heal", "special", "defend"].includes(q)) {
        const b = window._dosBattle;
        let log = "";
        let dmgReduction = 1;
        const isCrit = Math.random() < 0.25;
        if (q === "attack") {
          const base = 15 + Math.floor(Math.random() * 12);
          const dmg = isCrit ? base * 2 : base;
          b.bossHp = Math.max(0, b.bossHp - dmg);
          log = `⚔️ ${visitor.toUpperCase()} slashes ${b.boss} for -${dmg} HP${isCrit ? " 💥 CRITICAL HIT!" : ""}!`;
        } else if (q === "special") {
          const base = 24 + Math.floor(Math.random() * 16);
          const dmg = isCrit ? Math.round(base * 1.6) : base;
          b.bossHp = Math.max(0, b.bossHp - dmg);
          log = `⚡ ${visitor.toUpperCase()} unleashes AKYAT NOVA for -${dmg} HP${isCrit ? " 💥 SUPER CRIT!" : ""}!`;
        } else if (q === "defend") {
          dmgReduction = 0.25;
          const counter = 10 + Math.floor(Math.random() * 8);
          b.bossHp = Math.max(0, b.bossHp - counter);
          log = `🛡️ ${visitor.toUpperCase()} raises Aegis Shield (75% block) & counters for -${counter} HP!`;
        } else {
          const heal = 22 + Math.floor(Math.random() * 10);
          b.hp = Math.min(100, b.hp + heal);
          log = `💚 ${visitor.toUpperCase()} drinks Cebu Coffee (+${heal} HP)!`;
        }
        if (b.bossHp <= 0) {
          window._dosBattle = null;
          reply([log, `🏆 VICTORY!! ${b.boss} DEFEATED BY ${visitor.toUpperCase()}! (+25 XP)`]);
          window.spawnYetoXpFloat?.("+25 XP");
          window.triggerYetoOverdrive?.();
          return;
        }
        const bossDmg = Math.max(2, Math.round((10 + Math.floor(Math.random() * 12)) * dmgReduction));
        b.hp = Math.max(0, b.hp - bossDmg);
        if (b.hp <= 0) {
          window._dosBattle = null;
          reply([log, `🐉 ${b.boss} hits for -${bossDmg} HP... YOU FELL! Type 'battle' to rematch!`], "warn");
        } else {
          reply([log, `🐉 ${b.boss} strikes back (-${bossDmg} HP)!`, `HP: YOU ${b.hp}/100  vs  ${b.boss} ${b.bossHp}/100  → attack | special | defend | heal`], "sys");
        }
        return;
      }

      // Active Memory Sequence Mini-Game ("memory")
      if (window._dosMemory) {
        const expected = window._dosMemory;
        window._dosMemory = null;
        if (q.replace(/\s+/g, "") === expected) {
          reply(`🧠 PERFECT MEMORY, ${visitor.toUpperCase()}! (+20 XP)`);
          window.spawnYetoXpFloat?.("+20 XP");
          window.triggerYetoOverdrive?.();
        } else {
          reply(`✗ Close! The sequence was ${expected.toUpperCase()}. Type 'memory' to try again!`, "warn");
        }
        return;
      }

      // Active Blackjack 21 Mini-Game ("21" / "blackjack")
      if (window._dos21 && ["hit", "stand"].includes(q)) {
        const draw = () => Math.min(10, 1 + Math.floor(Math.random() * 11));
        const g = window._dos21;
        if (q === "hit") {
          const card = draw();
          g.player += card;
          if (g.player > 21) {
            window._dos21 = null;
            reply(`🃏 Drew +${card} → TOTAL ${g.player} (BUST!). Dealer wins — type '21' to replay!`, "warn");
          } else if (g.player === 21) {
            window._dos21 = null;
            reply(`🃏 Drew +${card} → 21 BLACKJACK!! YOU WIN, ${visitor.toUpperCase()}! (+20 XP)`);
            window.spawnYetoXpFloat?.("+20 XP");
            window.triggerYetoOverdrive?.();
          } else {
            reply(`🃏 Drew +${card} → YOUR TOTAL: ${g.player} (Dealer shows ${g.dealerShow}) → type: hit | stand`, "sys");
          }
        } else {
          let dealer = g.dealerShow + draw();
          while (dealer < 17) dealer += draw();
          window._dos21 = null;
          const win = dealer > 21 || g.player > dealer;
          const tie = dealer === g.player;
          reply(
            `🃏 YOU: ${g.player} vs DEALER: ${dealer} → ${tie ? "PUSH (TIE)!" : win ? `YOU WIN, ${visitor.toUpperCase()}! 🏆` : "DEALER WINS!"}`,
            win ? "ok" : "warn"
          );
          if (win) { window.spawnYetoXpFloat?.("+15 XP"); window.triggerYetoOverdrive?.(); }
        }
        return;
      }

      if (q === "memory") {
        const pool = ["a", "b", "c", "d", "7", "9", "x", "z"];
        const seq = Array.from({ length: 4 }, () => pool[Math.floor(Math.random() * pool.length)]).join("");
        window._dosMemory = seq;
        const flashLine = document.createElement("div");
        flashLine.className = "dos-line ok";
        flashLine.textContent = `🧠 MEMORIZE THIS CODE (2.5s):  ${seq.toUpperCase().split("").join(" ")}`;
        outputEl.appendChild(flashLine);
        screenEl.scrollTop = screenEl.scrollHeight;
        setTimeout(() => {
          flashLine.textContent = "🧠 [HIDDEN] Type the 4-character code from memory now!";
          flashLine.className = "dos-line sys";
        }, 2500);
        return;
      } else if (q === "21" || q === "blackjack") {
        const draw = () => Math.min(10, 2 + Math.floor(Math.random() * 10));
        const p = draw() + draw();
        const d = draw();
        window._dos21 = { player: p, dealerShow: d };
        reply([`🃏 BLACKJACK 21 DEALT! YOUR HAND: ${p}  |  DEALER SHOWS: ${d}`, "Type 'hit' to draw or 'stand' to hold!"], "sys");
        return;
      }

      // Extra Interactive Games & Creative Tools
      if (q === "hangman") {
        const words = ["akyat", "hosaku", "cebu", "design", "handyplay", "creative", "spero"];
        const word = words[Math.floor(Math.random() * words.length)];
        window._dosHangman = { word, lives: 6, guessed: new Set() };
        reply([
          "🪢 HANGMAN STARTED! Guess 1 letter at a time (a–z):",
          `WORD: ${"_ ".repeat(word.length).trim()}   |   LIVES: ♥♥♥♥♥♥`,
        ], "sys");
      } else if (q === "battle" || q === "fight") {
        const bosses = ["BUG DRAGON", "SCOPE HYDRA", "DEADLINE TITAN"];
        const boss = bosses[Math.floor(Math.random() * bosses.length)];
        window._dosBattle = { hp: 100, bossHp: 100, boss };
        reply([
          `🐉 WILD ${boss} APPEARED! (BOSS HP: 100 | YOUR HP: 100)`,
          "Choose your move → type: attack | special | defend | heal",
        ], "warn");
      } else if (q.startsWith("morse ")) {
        const map = { a:".-",b:"-...",c:"-.-.",d:"-..",e:".",f:"..-.",g:"--.",h:"....",i:"..",j:".---",k:"-.-",l:".-..",m:"--",n:"-.",o:"---",p:".--.",q:"--.-",r:".-.",s:"...",t:"-",u:"..-",v:"...-",w:".--",x:"-..-",y:"-.--",z:"--..","0":"-----","1":".----","2":"..---","3":"...--","4":"....-","5":".....","6":"-....","7":"--...","8":"---..","9":"----."," ":"/" };
        const txt = raw.slice(6).trim().toLowerCase().slice(0, 40);
        const out = txt.split("").map((c) => map[c] || "").filter(Boolean).join(" ");
        reply(`📡 MORSE → ${out || "Type: morse hello cebu"}`);
      } else if (q.startsWith("reverse ")) {
        const txt = raw.slice(8).trim();
        reply(`🔄 REVERSED → ${txt.split("").reverse().join("")}`);
      } else if (q.startsWith("binary ")) {
        const txt = raw.slice(7).trim().slice(0, 16);
        const bin = txt.split("").map((c) => c.charCodeAt(0).toString(2).padStart(8, "0")).join(" ");
        reply(`01 BINARY → ${bin}`);
      } else if (q === "hack") {
        appendLine("💻 INITIALIZING YETO-OS MAINFRAME BREACH...", "warn");
        setTimeout(() => appendLine("  [33%] Bypassing Cebu coffee firewall...", "dim"), 350);
        setTimeout(() => appendLine("  [77%] Decrypting 25 years of creative craft...", "dim"), 750);
        setTimeout(() => {
          appendLine(`  [100%] ACCESS GRANTED! Secret formula for ${visitor.toUpperCase()}: Empathy + Bold Design + Clean Code!`, "ok");
          playHudBlip(980, 0.08, "sine");
        }, 1200);
      } else if (q === "countdown") {
        appendLine("🚀 LAUNCH SEQUENCE INITIATED...", "warn");
        [3, 2, 1].forEach((n, i) => {
          setTimeout(() => {
            appendLine(`  T-MINUS ${n}...`, "sys");
            playHudBlip(560 + i * 120, 0.07, "triangle");
          }, (i + 1) * 550);
        });
        setTimeout(() => {
          appendLine(`🔥 LIFTOFF!! TOGETHER, WE RISE, ${visitor.toUpperCase()}!`, "ok");
          window.triggerYetoOverdrive?.();
        }, 2300);
      } else if (q === "weather") {
        reply("☀️ CEBU CITY FORECAST: Warm tropical breeze, 100% chance of shipping great ideas! (Psst: type 'snow' to break the weather!)");
      } else if (q.startsWith("pick ")) {
        const opts = raw.slice(5).split(",").map((s) => s.trim()).filter(Boolean);
        if (opts.length < 2) reply("🎯 Give me 2+ choices separated by commas — e.g. pick lechon, sushi, pizza", "warn");
        else reply(`🎯 YETO-OS DECIDES FOR ${visitor.toUpperCase()} → ${opts[Math.floor(Math.random() * opts.length)].toUpperCase()}!`);
      } else if (q === "color" || q === "palette") {
        const randHex = () => "#" + Math.floor(Math.random() * 0xffffff).toString(16).padStart(6, "0").toUpperCase();
        reply(`🎨 FRESH DESIGN PALETTE → ${randHex()}  ·  ${randHex()}  ·  ${randHex()}`);
      } else if (q.startsWith("timer ")) {
        const secs = Math.min(60, Math.max(1, Math.round(Number(q.split(/\s+/)[1]) || 0)));
        if (!secs) reply("⏱️ Try: timer 5 (1 to 60 seconds)", "warn");
        else {
          reply(`⏱️ TIMER SET FOR ${secs}s — I'll chime when time's up, ${visitor}!`, "sys");
          setTimeout(() => {
            appendLine(`⏰ TIME'S UP (${secs}s), ${visitor.toUpperCase()}!`, "ok");
            [784, 1046].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.1, "sine"), i * 120));
          }, secs * 1000);
        }
      } else if (q === "cmds" || q === "menu") {
        reply([
          "══ YETO-OS INTERACTIVE COMMAND MENU (130+ COMMANDS!) ══",
          "  GAMES : game | arcade | guess | trivia | hangman | battle | slots | rps rock",
          "  TOOLS : calc 77*2 | timer 5 | pick a,b,c | color | password | morse hi | binary hi | reverse hi",
          "  FUN   : 8ball <q> | coin | dice | joke | riddle | fact | roast | hype | hack | countdown | ascii | music",
          "  MORE  : Type 'list100' to browse 100 extra commands (DOS, Design, Dev, Cebu, Psych, Faith & Pop Culture)!",
        ], "dim");
      } else if (q === "list100" || q === "allcmds") {
        reply([
          "══ 100 EXTRA TERMINAL COMMANDS ══",
          "  DOS   : ver, tree, pwd, uptime, echo, man, sudo, chmod, reboot, shutdown",
          "  DESIGN: typography, grid, contrast, palette2, whitespace, rgb, cmyk, dpi, golden, minimal",
          "  DEV   : localhost, 404, 500, 200, regex, vim, vscode, npm, stack, commit",
          "  CEBU  : mactan, osmena, colon, bohol, siargao, adobo, halo, jeepney, kuya, boss",
          "  BIZ   : pitch, roi, kpi, funnel, seo, cta, copy, launch, scale, pivot",
          "  PSYCH : dopamine, flow, habit, trust, empathy, bias, focus, memory, persuasion, mindset",
          "  FAITH : pray, grace, faith, peace, joy, courage, discipline, humble, grateful, blessed",
          "  POP   : matrix2, starwars, batman, ironman, goku, naruto, onepiece, zelda, mario, tetris",
          "  GEN   : affirm, tip, challenge, idea, namegen, slogan, emoji, lucky, rate, credits",
          "  INFO  : resume2, cv, linkedin, github, domain, host, stack2, award, mission, vision",
        ], "dim");
      } else if (q === "guess") {
        window._dosGuess = { target: 1 + Math.floor(Math.random() * 50), tries: 0 };
        reply("🎯 NUMBER GUESSING GAME: I picked a number from 1 to 50. Type your guess!", "sys");
      } else if (q === "trivia") {
        const bank = [
          { q: "What does Yeto's Latin motto 'Dum Spiro Spero' mean?", opts: "A) Never stop coding   B) While I breathe, I hope   C) Rise above all", ans: "b", explain: "Dum Spiro Spero = 'While I breathe, I hope.'" },
          { q: "Which Cebu university did Yeto graduate from (BS Psychology)?", opts: "A) University of San Carlos   B) UP Cebu   C) Ateneo", ans: "a", explain: "Yeto earned his BS in Psychology at USC Cebu (1994–1999)!" },
          { q: "What kind of venture was Hosaku (2015–2023)?", opts: "A) Coffee chain   B) Agri-Biotech microbial inoculant   C) Gaming studio", ans: "b", explain: "Applied Bio-Solutions Philippines Inc. (Hosaku) championed soil microbiology!" },
          { q: "What is the brand motto of AKYAT GROUP?", opts: "A) Design Faster   B) Together, We Rise   C) Beyond Limits", ans: "b", explain: "AKYAT GROUP — Design · Code · Multi-Sector. Together, We Rise!" },
        ];
        const pick = bank[Math.floor(Math.random() * bank.length)];
        window._dosTrivia = pick;
        reply([`❓ TRIVIA: ${pick.q}`, pick.opts, "Type A, B, or C to answer!"], "sys");
      } else if (q === "slots" || q === "spin") {
        const reels = ["🔥", "💎", "⚡", "🥭", "👑", "7️⃣"];
        const a = reels[Math.floor(Math.random() * reels.length)];
        const b = reels[Math.floor(Math.random() * reels.length)];
        const c = reels[Math.floor(Math.random() * reels.length)];
        const jackpot = a === b && b === c;
        const pair = a === b || b === c || a === c;
        reply([
          `🎰 [ ${a} | ${b} | ${c} ]`,
          jackpot ? `💰 MEGA JACKPOT, ${visitor.toUpperCase()}!!` : pair ? `✨ NICE PAIR, ${visitor.toUpperCase()}! Spin again!` : "So close! Type 'slots' to spin again!",
        ]);
        if (jackpot) window.triggerYetoOverdrive?.();
      } else if (q === "roast") {
        const roasts = [
          "Opening 47 browser tabs doesn't count as multitasking… okay fine, Yeto does it too. 😅",
          "Still naming files 'Final_FINAL_v3_REAL.png'? We've all been there!",
          "Your code works and nobody knows why — don't touch a single semicolon!",
        ];
        reply(`🔥 ${roasts[Math.floor(Math.random() * roasts.length)]}`);
      } else if (q === "compliment" || q === "hype") {
        const hypes = [
          `${visitor}, you have the exact kind of curiosity that builds legendary things! 🚀`,
          `Not everyone explores a terminal — ${visitor}, you're officially top 1% cool! ✨`,
          `${visitor}, whatever you're working on next is going to crush it. Keep climbing! ⛰️`,
        ];
        reply(`⚡ ${hypes[Math.floor(Math.random() * hypes.length)]}`);
      } else if (q.startsWith("calc ")) {
        const expr = raw.slice(5).trim();
        if (/^[0-9+\-*/().\s]+$/.test(expr)) {
          try {
            const val = Function(`"use strict"; return (${expr});`)();
            reply(`🧮 ${expr} = ${val}`);
          } catch {
            reply("🧮 Invalid math expression — try: calc 77 * 2 + 10", "warn");
          }
        } else {
          reply("🧮 Use numbers & + - * / only — e.g. calc (77 + 23) * 2", "warn");
        }
      } else if (q === "password") {
        const words = ["Cebu", "Akyat", "Yeto", "Mango", "Hosaku", "Summit"];
        const w1 = words[Math.floor(Math.random() * words.length)];
        const w2 = words[Math.floor(Math.random() * words.length)];
        const num = 10 + Math.floor(Math.random() * 89);
        reply(`🔐 STRONG PASSWORD IDEA → ${w1}-${w2}!${num}#77`);
      } else if (q === "riddle") {
        const riddles = [
          { r: "I have keys but no locks, space but no room, and you can enter but can't go outside. What am I?", a: "A KEYBOARD! ⌨️" },
          { r: "The more you take away from me, the bigger I get. What am I?", a: "A HOLE! (or whitespace in clean UI design 😉)" },
          { r: "I speak without a mouth and hear without ears. I have no body, yet I come alive with wind. What am I?", a: "AN ECHO!" },
        ];
        const pick = riddles[Math.floor(Math.random() * riddles.length)];
        window._dosRiddleAns = pick.a;
        reply([`🧩 RIDDLE: ${pick.r}`, "Type 'answer' to reveal!"], "sys");
      } else if (q === "answer") {
        reply(window._dosRiddleAns ? `💡 ANSWER → ${window._dosRiddleAns}` : "Type 'riddle' first to get a brain-teaser!");
      } else if (q === "fact") {
        const facts = [
          "🧠 Psychology Fact: Users form a first impression of a website in just 50 milliseconds (0.05s)!",
          "🏝️ Cebu Fact: Cebu is the oldest city in the Philippines and the birthplace of Sinulog!",
          "🎨 Design Fact: People remember visual hierarchy & color 65% better than plain text alone.",
          "🌱 Soil Fact: A single teaspoon of healthy soil contains more microbes than there are humans on Earth!",
        ];
        reply(facts[Math.floor(Math.random() * facts.length)]);
      } else if (q === "story") {
        reply([
          "📖 YETO'S ORIGIN STORY (1999 → NOW):",
          "  1999: Graduated BS Psychology (USC Cebu) → entered HR, VECO & corporate sales.",
          "  2015: Co-founded Hosaku agri-biotech, championing Filipino farmers nationwide.",
          "  NOW : Creative Director, Graphic Editor & Developer leading 5 brands + AKYAT GROUP ↗",
        ], "dim");
      } else if (q === "ascii") {
        reply([
          " __   _______ _____ ___     _____ _____ ",
          " \\ \\ / / ____|_   _/ _ \\   |___  |___  |",
          "  \\ V /|  _|   | || | | |     / /   / / ",
          "   | | | |___  | || |_| |    / /   / /  ",
          "   |_| |_____| |_| \\___/    /_/   /_/   ",
          "      CEBU CITY, PH · AKYAT GROUP ↗",
        ], "ok");
      } else if (q === "music" || q === "beat") {
        [262, 330, 392, 523, 392, 440, 523, 659].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.09, "triangle"), i * 105));
        reply("🎶 PLAYING YETO-OS RETRO SYNTH GROOVE! (Try 'piano' to play your own notes!)");
      } else if (q.startsWith("rps")) {
        const pick = q.split(/\s+/)[1] || "";
        const valid = ["rock", "paper", "scissors"];
        if (!valid.includes(pick)) {
          reply("PLAY ROCK-PAPER-SCISSORS → type: rps rock | rps paper | rps scissors", "sys");
        } else {
          const bot = valid[Math.floor(Math.random() * 3)];
          const win = (pick === "rock" && bot === "scissors") || (pick === "paper" && bot === "rock") || (pick === "scissors" && bot === "paper");
          const verdict = pick === bot ? "IT'S A TIE!" : win ? `YOU WIN, ${visitor.toUpperCase()}! 🏆` : "YETO-OS WINS! 😎";
          reply([`YOU: ${pick.toUpperCase()}  vs  YETO-OS: ${bot.toUpperCase()}`, `→ ${verdict}`]);
          if (win) window.triggerYetoOverdrive?.();
        }
      } else if (q.startsWith("8ball")) {
        const answers = [
          "Signs point to YES — ship it!",
          "100% yes, and it's going to look awesome.",
          "Ask again after a cup of Cebu coffee ☕",
          "Without a doubt — Dum Spiro Spero!",
          "Better not tell you now… try an Easter egg first 🥚",
          "Outlook is legendary. Go for it!",
        ];
        reply(`🎱 MAGIC 8-BALL → ${answers[Math.floor(Math.random() * answers.length)]}`);
      } else if (q === "coin" || q === "flip coin") {
        const side = Math.random() < 0.5 ? "HEADS 🪙" : "TAILS 🪙";
        reply(`COIN FLIP RESULT → ${side}`);
      } else if (q === "dice" || q === "d20" || q === "roll d20") {
        const n = 1 + Math.floor(Math.random() * 20);
        reply(`🎲 D20 ROLL → ${n}${n === 20 ? " (CRITICAL HIT!!)" : n === 1 ? " (CRITICAL MISS 😅)" : ""}`);
      } else if (q === "dir" || q === "ls") {
        reply([
          " Directory of C:\\YETO\\",
          "  CAREER.EXE     25+ YRS   Graphic Design · Web & App Dev",
          "  AKYAT.GRP      BRAND     Together, We Rise",
          "  HANDYPLAY.APK  LIVE      handyplaytherapy.com",
          "  HOSAKU.BIO     VENTURE   Agri-Biotech Inoculant",
          "  SECRETS.EGG    50 ITEMS  Type 'eggs' to open vault!",
        ], "dim");
      } else if (q === "ping") {
        reply([
          "Pinging yetoaberasturi.com [CEBU-PH-EDGE] with 32 bytes:",
          "Reply from Cebu: time=7ms TTL=77 · Status: READY TO COLLAB!",
        ], "sys");
      } else if (q === "time" || q === "date" || q.includes("what time")) {
        const cebuNow = new Date().toLocaleString("en-PH", { timeZone: "Asia/Manila", dateStyle: "medium", timeStyle: "short" });
        reply(`🕒 CEBU CITY LIVE TIME (PHT): ${cebuNow}`);
      } else if (q === "whoami" || q.includes("who am i") || q.includes("my name")) {
        reply(`YOU ARE: ${visitor.toUpperCase()} · PLAYER 2 IN YETO-OS! (Type 'vip' to view your pass)`);
      } else if (q.includes("joke")) {
        const jokes = [
          "Why did the designer break up with the font? It just wasn't their type. 😄",
          "Why do programmers prefer dark mode? Because light attracts bugs! 🐛",
          "How many graphic editors does it take to change a bulb? Just 1 — after 14 revisions: Final_v2_REAL_FINAL.psd!",
          "My CSS walked into a bar… and overflowed right out the container. 💻",
        ];
        reply(`😄 ${jokes[Math.floor(Math.random() * jokes.length)]}`);
      } else if (q.includes("quote") || q.includes("verse")) {
        const v = document.getElementById("verse-text")?.textContent?.trim() || "Dum Spiro Spero — While I breathe, I hope.";
        reply(`✦ ${v}`);
      } else if (q.includes("clue") || q.includes("hint") || q.includes("secret")) {
        reply("🥚 HINT: Try 'akyat', 'arcade', 'psych', 'piano', 'snow', 'lechon', or click 🥚 0/50 EGGS above!");
      } else if (/(what is your name|who are you|your name|about you|introduce)/.test(q)) {
        reply([
          `Hey ${visitor}! I'm Jacinto "Yeto" Aberasturi Jr. — Creative Director, Graphic Editor & Web/App Developer from Cebu City, PH.`,
          "25+ years of craft across branding, digital marketing, web/app builds, and agri-biotech (Hosaku). Type 'skills' or 'brands'!",
        ]);
      } else if (/^(hi|hello|hey|yo|sup|kumusta|musta|maayong|good morning|good afternoon|good evening)/.test(q)) {
        reply(`Hey ${visitor}! 👋 Welcome to YETO-OS! Ask me anything ("who are you?", "skills", "joke", "rps rock", "8ball", or "eggs").`);
      } else if (/(how are you|kamusta ka)/.test(q)) {
        reply(`Doing great in Cebu City, ${visitor}! Ready to design, code, and build. How's your day going?`);
      } else if (/(where are you|location|from|cebu)/.test(q)) {
        reply(`I'm based in Cebu City, Philippines (UTC+8) — collaborating locally & globally! Type 'cebu' or 'sinulog' for a surprise.`);
      } else if (/(what do you do|skill|service|offer)/.test(q)) {
        reply([
          "CORE LOADOUT: Brand Identity · Graphic Design · Web & App Dev · Meta Campaigns · Short-Form Video & AI Visuals.",
          "Tip: Check the 03 SKILLS tab or click ✦ Match-Maker for a 3-click blueprint!",
        ]);
      } else if (/(brand|portfolio|project|work|client)/.test(q)) {
        reply("LIVE WORK: HandyPlay Therapy App + 5 HESREAL Group Brands (HESREAL, A-Plus, Rockmaster, Pump n' Go, SpaceDepot) + Hosaku! Check 02 WORK.");
      } else if (/(hire|rate|price|cost|collab|book|avail)/.test(q)) {
        reply(`Awesome, ${visitor}! You can email yeto.aberasturi@gmail.com, call 0926-22-33333, or type 'contact' to open the Transmission Console!`);
      } else if (/(email|phone|call|number|facebook|social)/.test(q)) {
        reply([
          "✉ EMAIL: yeto.aberasturi@gmail.com",
          "📞 PHONE: 0926-22-33333",
          "📘 FACEBOOK: facebook.com/Yeto.Ph",
        ], "sys");
      } else if (/(school|college|education|degree|usc|psychology)/.test(q)) {
        reply("🎓 BS in Psychology — University of San Carlos, Cebu City (1994–1999). Psst: type 'psych' for a mind-reading trick!");
      } else if (/(motto|dum spiro|spero)/.test(q)) {
        reply('✦ "Dum Spiro Spero" — Latin for "While I breathe, I hope." (Try typing \'hope\'!)');
      } else if (/(thank|thanks|ty|salamat)/.test(q)) {
        reply(`You're very welcome, ${visitor}! Daghang salamat for hanging out in YETO-OS! 🙏`);
      } else if (/(cool|awesome|nice|amazing|love|wow|galing|astig|fire)/.test(q)) {
        reply(`Appreciate that big time, ${visitor}! 🔥 You've got elite taste — try 'fireworks' or 'arcade'!`);
      } else if (/(are you ai|are you human|are you a robot|bot)/.test(q)) {
        reply(`Half retro MS-DOS, half Cebuano creativity, ${visitor}! Built by Yeto (a very real human in Cebu). 🤖✨`);
      } else if (/(meaning of life|42)/.test(q)) {
        reply(`42 in the universe… and 77 in YETO-OS, ${visitor}! (Try typing '77' 😉)`);
      } else if (/(favorite food|hungry|eat|food)/.test(q)) {
        reply(`Cebu Lechon + Puso + Dried Mangoes, ${visitor}! Type 'lechon' or 'mango' for a snack drop!`);
      } else if (/(bored|play|fun|boredom)/.test(q)) {
        reply("Never be bored here! Try: 'guess', 'trivia', 'slots', 'rps rock', 'arcade', 'piano', or 'riddle'!");
      } else if (/(i love you|love u)/.test(q)) {
        reply(`Aww, sending big respect right back, ${visitor}! 💖 (Try typing 'hearts'!)`);
      } else if (/(good night|sleep|tired)/.test(q)) {
        reply(`Rest well, ${visitor}! Great minds recharge before the next big climb. Dum Spiro Spero! 🌙`);
      } else if (/(bye|goodbye|see you|exit|quit)/.test(q)) {
        reply(`See you soon, ${visitor}! Don't forget to grab your custom VIP Pass ('vip') before you head out! ↗`);
      } else {
        // 100 Extra Interactive Terminal Commands Dictionary
        const extra100 = {
          // 1. DOS & Linux (10)
          ver: "YETO-OS v7.7.0 (Cebu Dark-Mode Edition · Build 2026.12)",
          tree: "C:\\YETO\\ ├── home/ ├── work/ ├── skills/ ├── about/ └── contact/ (100 eggs hidden!)",
          pwd: "/home/cebu/yetoaberasturi.com",
          uptime: "UPTIME: 25+ years of continuous creative & technical craft (0% burnout, 100% grit).",
          echo: `ECHO → Hello ${visitor.toUpperCase()}! Your voice echoes across YETO-OS!`,
          man: "MANUAL: Explore all 5 tabs, hunt 100 Easter eggs, play terminal games, and say hi on Contact!",
          sudo: `Nice try, ${visitor}! You're already VIP Player 2 — no root password needed. 😎`,
          chmod: "chmod 777 creativity.sh → Permissions unlocked for maximum imagination!",
          reboot: "Soft reboot complete! Still looking sharp, {V}!",
          shutdown: "Nice try! YETO-OS never sleeps — Dum Spiro Spero! ⚡",
          // 2. Design & Branding (10)
          typography: "TYPE RULE: Pair 1 bold display font with 1 crisp mono/sans — clarity beats clutter.",
          grid: "GRID RULE: Consistent spacing makes any layout feel 10× more expensive.",
          contrast: "CONTRAST RULE: If the eye doesn't know where to look in 2 seconds, raise the contrast!",
          palette2: "SIGNATURE PALETTE: Deep Space #060913 · Cyber Cobalt #4F7CFF · Emerald #34D399 · AKYAT Coral #D9532F.",
          whitespace: "WHITESPACE: Empty space isn't wasted space — it's oxygen for your message.",
          rgb: "RGB (Red, Green, Blue) — Additive light for screens, apps, and glowing HUDs!",
          cmyk: "CMYK (Cyan, Magenta, Yellow, Key) — Subtractive ink for crisp print catalogs & signage!",
          dpi: "PRINT TIP: Always export print artwork at 300 DPI with bleed marks!",
          golden: "GOLDEN RATIO (1.618): Nature's secret harmony hidden inside great logos & layouts.",
          minimal: "MINIMALISM: Perfection is achieved when there is nothing left to remove.",
          // 3. Web & Dev (10)
          localhost: "127.0.0.1 — There's no place like localhost, {V}! 🏠",
          "404": "404: Boring portfolio not found! You're in YETO-OS!",
          "500": "500 Internal Coffee Error — refilling Cebu espresso... ✓ FIXED!",
          "200": "200 OK — Everything on yetoaberasturi.com is running smooth & fast!",
          regex: "/^[a-z0-9]+$/i — Now you have TWO problems! 😄",
          vim: "How do you exit Vim, {V}? Type :q! (or just stay and play here!)",
          vscode: "VS Code + dark theme + lo-fi beats = peak shipping flow.",
          npm: "npm install awesome-design-and-code → 0 vulnerabilities found!",
          stack: "STACK: HTML5 · Modern CSS · Vanilla JS · GSAP · Canvas 2D · Netlify Edge Functions & Blobs.",
          commit: "git commit -m 'made {V} smile in the terminal'",
          // 4. Cebu & Philippines (10)
          mactan: "🏝️ MACTAN ISLAND: Home of Lapu-Lapu, world-class beaches & MCIA Airport!",
          osmena: "⛰️ OSMEÑA PEAK: Highest peak in Cebu — pure AKYAT energy!",
          colon: "🏛️ COLON STREET: The oldest street in the Philippines, right in downtown Cebu!",
          bohol: "🍫 BOHOL: Just a quick ferry from Cebu — Chocolate Hills & Tarsiers!",
          siargao: "🏄 SIARGAO: Surf capital vibes & island creativity!",
          adobo: "🍲 ADOBO: Every Filipino family has the 'best' recipe — and they're all right!",
          halo: "🍧 HALO-HALO: Mix everything awesome together — just like a multi-disciplinary portfolio!",
          jeepney: "🚌 JEEPNEY: Iconic Filipino street art on wheels — bold colors & community!",
          kuya: "Yes, {V}? Kuya Yeto is ready to help build your next project!",
          boss: "Yes Boss {V}! Ready to design, code, and launch whenever you are!",
          // 5. Business & Marketing (10)
          pitch: "ELEVATOR PITCH: 25+ years uniting graphic design, buyer psychology & clean code under one roof.",
          roi: "ROI TIP: Great branding lowers ad costs because people trust you faster.",
          kpi: "TOP KPI: Does the visitor immediately understand what you do and feel excited to reach out?",
          funnel: "FUNNEL: Attention (Hook) → Trust (Proof) → Desire (Demo) → Action (1-Click Contact).",
          seo: "SEO CHECK: Fast loads, semantic HTML, JSON-LD schema, sitemap.xml & clean meta tags — all live!",
          cta: "CTA RULE: One clear action beats five confusing buttons.",
          copy: "COPYWRITING TIP: Talk about the visitor's outcome, not just your features!",
          launch: "LAUNCH RULE: Ship early, listen closely, iterate fast!",
          scale: "SCALE: Systems + repeatable templates + strong brand identity = effortless growth.",
          pivot: "PIVOT: Changing direction isn't failing — it's upgrading your map with real data.",
          // 6. Psychology & Mind (10)
          dopamine: "🧠 DOPAMINE: Micro-rewards (XP, confetti, Easter eggs) make exploration genuinely joyful!",
          flow: "🌊 FLOW STATE: Challenge matched perfectly with skill — where your best work happens.",
          habit: "🔁 HABIT LOOP: Cue → Routine → Reward. Tiny daily craft compounds into mastery.",
          trust: "🤝 TRUST: Consistency + transparency + real proof beats hype every single time.",
          empathy: "💡 EMPATHY: Great design starts by stepping into your audience's shoes.",
          bias: "🧠 HALO EFFECT: When your website looks world-class, people assume your service is too!",
          focus: "🎯 FOCUS: Say no to 10 good ideas so you can execute 1 legendary one.",
          memory: "🧩 VON RESTORFF EFFECT: The one thing that stands out is the one thing people remember!",
          persuasion: "✨ PERSUASION: Lead with clarity, back it with proof, invite without pressure.",
          mindset: "⛰️ GROWTH MINDSET: Every obstacle is just a steep trail to a better view.",
          // 7. Faith & Motivation (10)
          pray: "🙏 Taking a quiet moment for peace, wisdom, and gratitude today, {V}.",
          grace: "✨ Grace over perfection — keep moving forward with a steady heart, {V}.",
          faith: "🕊️ Faith is taking the first step even when you don't see the whole staircase.",
          peace: "🌿 Wishing you calm, clarity, and deep peace today, {V}.",
          joy: "☀️ Joy is a choice — and you brought great energy to YETO-OS today!",
          courage: "🦁 Courage doesn't mean zero fear — it means shipping anyway!",
          discipline: "⚡ Motivation starts the engine; discipline finishes the race.",
          humble: "🙏 Stay humble in victory, steady in storms, generous with what you know.",
          grateful: "💛 Gratitude turns what we have into more than enough.",
          blessed: "✦ Blessed to be a blessing — wishing favor on everything you build, {V}!",
          // 8. Pop Culture (10)
          matrix2: "💊 Red pill or blue pill, {V}? Take the Emerald pill and explore YETO-OS!",
          starwars: "⚔️ May the Force (and clean CSS) be with you, {V}!",
          batman: "🦇 I'm Batman… just kidding, I'm Yeto — but both love dark mode!",
          ironman: "🦾 JARVIS online. HUD telemetry at 100%, {V}!",
          goku: "🔥 Power level rising… IT'S OVER 9000 (and LVL 77 in YETO-OS)!",
          naruto: "🍥 Believe it, {V}! Never give up on your creative ninja way!",
          onepiece: "🏴‍☠️ Set sail for the Grand Line of great design, Captain {V}!",
          zelda: "🗡️ It's dangerous to go alone! Take this custom VIP Pass ('vip')!",
          mario: "🍄 It's-a me, YETO-OS! Level up your brand today!",
          tetris: "🧱 Dropping clean blocks into place since 1999!",
          // 9. Quick Generators & Fun (10)
          affirm: `✨ AFFIRMATION FOR {V}: You are capable, creative, and right on time for your breakthrough!`,
          tip: "💡 PRO TIP: Check the 02 WORK tab to test the live Brand Identity Color Lab!",
          challenge: "🎯 MINI-CHALLENGE FOR {V}: Beat 77 points in 'arcade' AND defeat the 'battle' Bug Dragon!",
          idea: "💡 PROJECT IDEA: Build an interactive landing page with a mini-game that captures leads!",
          namegen: `✨ BRAND NAME IDEA → ${["NOVA", "KINETIC", "SOLAR", "APEX", "PULSE"][Math.floor(Math.random() * 5)]} ${["LABS", "CRAFT", "STUDIO", "WORKS", "FLOW"][Math.floor(Math.random() * 5)]}`,
          slogan: "📣 SLOGAN GENERATOR → 'Built with Heart. Engineered to Stand Out.'",
          emoji: `🎲 RANDOM EMOJI DROP → ${["🚀", "🔥", "💎", "⚡", "🎨", "🏝️", "👑", "🥚"][Math.floor(Math.random() * 8)]}`,
          lucky: `🍀 LUCKY NUMBER FOR {V} TODAY → ${1 + Math.floor(Math.random() * 99)}`,
          rate: "⭐ Head to 05 CONTACT to rate YETO-OS 1–5 stars and sign the Live Visitor Wall!",
          credits: "🎬 CREDITS: Designed & directed by Jacinto 'Yeto' Aberasturi Jr. (Cebu City, PH) · AKYAT GROUP ↗",
          // 10. Quick Info (10)
          resume2: "📄 Open 04 ABOUT → 01 Profile & Stats to print/save Yeto's 1-Page Executive Summary!",
          cv: "📄 25+ years: HESREAL (5 Brands), MCIA SAP, Hosaku Co-Founder, AIA/PHILAM, VECO, Coca-Cola.",
          linkedin: "🔗 Connect via yetoaberasturi.com or facebook.com/Yeto.Ph!",
          github: "🐙 Source hosted on GitHub (thesainty/yeto-portfolio) & deployed on Netlify Edge.",
          domain: "🌐 OFFICIAL DOMAIN: https://yetoaberasturi.com (HTTPS SSL Secured)",
          host: "⚡ HOSTING: Netlify Global Edge CDN + Serverless Functions + Blobs.",
          stack2: "🛠️ TOOLS: Photoshop, Illustrator, Premiere, Figma, VS Code, HTML/CSS/JS, GSAP, AI Workflows.",
          award: "🏆 GREATEST AWARD: Real client results, lasting partnerships & happy users!",
          mission: "🎯 MISSION: Turn complex ideas into bold, human-centered brands and interactive web experiences.",
          vision: "⛰️ VISION: AKYAT GROUP — Design, Code, Multi-Sector. Together, We Rise!",
        };

        if (extra100[q]) {
          reply(extra100[q].replace(/\{V\}/g, visitor.toUpperCase()));
        } else {
          appendLine(`YETO-OS: Hmm, I didn't catch "${raw}", ${visitor} — try 'cmds', 'list100', 'battle', 'hangman', 'slots', 'trivia', or 'clue'!`, "warn");
        }
      }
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
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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

  // Interactive 4-Stage Studio Pipeline Action Bar (Skills -> Launch Console)
  const chevSteps = Array.from(document.querySelectorAll("#process-pipeline .chev-step"));
  const simBtn = document.getElementById("lc-simulate-stage-btn");
  const lockStageBtn = document.getElementById("lc-lock-stage-btn");
  const sabProgress = document.getElementById("lc-sab-progress");
  const sabHint = document.getElementById("lc-sab-hint");

  if (chevSteps.length && simBtn && lockStageBtn) {
    const stageMeta = [
      { label: "01 · Discover", action: "⚡ Simulate Brand Audit", done: "Brand audit & audience psychology roadmap verified!", brief: "Stage 01 Discover (Brand Audit & Audience Psychology Roadmap)" },
      { label: "02 · Design", action: "🎨 Simulate Design System", done: "Visual identity, typography & interactive UI direction verified!", brief: "Stage 02 Design (Brand System & Interactive UI Design)" },
      { label: "03 · Build", action: "💻 Simulate Code Build", done: "Clean responsive code, motion & performance optimization verified!", brief: "Stage 03 Build (Custom Web/App Development & Motion)" },
      { label: "04 · Launch", action: "🚀 Simulate Live Launch", done: "Custom domain, HTTPS SSL & live deployment checks passed!", brief: "Stage 04 Launch (Live Deployment, Domain & Growth Handoff)" },
    ];
    let activeStage = 0;
    const testedStages = new Set();

    const syncStageBar = () => {
      const m = stageMeta[activeStage] || stageMeta[0];
      const isDone = testedStages.has(activeStage);
      simBtn.textContent = isDone ? `✓ ${m.label} Verified` : m.action;
      if (sabProgress) {
        sabProgress.textContent = testedStages.size >= 4
          ? "✓ ALL 4/4 STAGES READY!"
          : `STAGES TESTED: ${testedStages.size}/4`;
      }
      if (sabHint) {
        sabHint.textContent = isDone ? m.done : `Tap to run a live check on Stage ${m.label}`;
      }
      chevSteps.forEach((b, i) => b.classList.toggle("is-verified", testedStages.has(i)));
    };

    chevSteps.forEach((btn) => {
      btn.addEventListener("click", () => {
        activeStage = Number(btn.dataset.step || 0);
        syncStageBar();
      });
    });

    simBtn.addEventListener("click", () => {
      const m = stageMeta[activeStage] || stageMeta[0];
      testedStages.add(activeStage);
      syncStageBar();
      playHudBlip(820 + activeStage * 65, 0.065, "sine");
      const who = (window._yetoVisitorName || "PLAYER 2").toUpperCase();
      if (testedStages.size >= 4) {
        window.triggerYetoOverdrive?.();
        showHudToast(`🚀 ALL 4 PIPELINE STAGES VERIFIED BY ${who} — READY TO LAUNCH!`);
      } else {
        showHudToast(`✓ ${m.label.toUpperCase()} SIMULATED BY ${who}!`);
      }
    });

    lockStageBtn.addEventListener("click", () => {
      const m = stageMeta[activeStage] || stageMeta[0];
      const who = window._yetoVisitorName ? `Hi Yeto, this is ${window._yetoVisitorName}!` : "Hi Yeto!";
      window.navigateYetoView?.("contact");
      if (msgEl) {
        msgEl.value = `${who} I'd like to start with ${m.brief}. Here's what I'm planning:`;
        msgEl.dispatchEvent(new Event("input", { bubbles: true }));
      }
      playHudBlip(900, 0.05);
      showHudToast(`🔒 LOCKED ${m.label.toUpperCase()} INTO CONTACT BRIEF!`);
    });

    syncStageBar();
  }

  if (!chips.length || !selectEl || !msgEl) return;

  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      playHudBlip(820, 0.055, "sine");
      chips.forEach((c) => c.classList.remove("is-picked"));
      chip.classList.add("is-picked");
      if (chip.dataset.type) selectEl.value = chip.dataset.type;
      if (chip.dataset.brief) {
        const who = window._yetoVisitorName;
        msgEl.value = who ? chip.dataset.brief.replace("Hi Yeto,", `Hi Yeto, this is ${who}!`) : chip.dataset.brief;
        msgEl.dispatchEvent(new Event("input", { bubbles: true }));
      }
      const whoUp = (window._yetoVisitorName || "PLAYER 2").toUpperCase();
      showHudToast(`⚡ QUEST LOCKED FOR ${whoUp}: ${(chip.dataset.type || "MISSION").toUpperCase()}!`);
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

    let lastRadarTs = 0;
    let cachedAccent = "#5C8DFF";
    const drawRadar = (ts = 0) => {
      if (document.hidden || document.documentElement.getAttribute("data-active-view") !== "about") {
        setTimeout(() => requestAnimationFrame(drawRadar), 500);
        return;
      }
      if (ts - lastRadarTs < 33) {
        requestAnimationFrame(drawRadar);
        return;
      }
      lastRadarTs = ts;
      const rect = radarCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const W = Math.max(240, rect.width || 300);
      const H = Math.max(200, rect.height || 225);
      if (radarCanvas.width !== Math.floor(W * dpr) || radarCanvas.height !== Math.floor(H * dpr)) {
        radarCanvas.width = Math.floor(W * dpr);
        radarCanvas.height = Math.floor(H * dpr);
        cachedAccent = getComputedStyle(document.documentElement).getPropertyValue("--blue-bright").trim() || "#5C8DFF";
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
      const accent = cachedAccent;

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
    let lastEegTs = 0;
    const drawEeg = (ts = 0) => {
      if (document.hidden || document.documentElement.getAttribute("data-active-view") !== "about") {
        setTimeout(() => requestAnimationFrame(drawEeg), 500);
        return;
      }
      if (ts - lastEegTs < 33) {
        requestAnimationFrame(drawEeg);
        return;
      }
      lastEegTs = ts;
      const rect = eegCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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
          window.promptYetoVisitorName?.(true);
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

  // #5 Smooth Hero Stat Number Count-Up + Gyro Core 1 -> 77 Count-Up
  const gyroValEl = document.getElementById("gyro-lvl-val");
  const gyroSealEl = document.getElementById("studio-seal");
  let gyroRaf = null;

  window.animateYetoLvl77 = () => {
    if (!gyroValEl) return;
    if (gyroRaf) cancelAnimationFrame(gyroRaf);
    const startTs = performance.now();
    const duration = 1350;
    const step = (now) => {
      const p = Math.min(1, (now - startTs) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      const cur = Math.max(1, Math.round(1 + eased * 76));
      gyroValEl.textContent = String(cur);
      if (p < 1) gyroRaf = requestAnimationFrame(step);
      else gyroValEl.textContent = "77";
    };
    gyroValEl.textContent = "1";
    gyroRaf = requestAnimationFrame(step);
  };

  gyroSealEl?.addEventListener("mouseenter", () => window.animateYetoLvl77?.());

  document.querySelectorAll(".hud-stat-val").forEach((el) => {
    const raw = (el.textContent || "").trim();
    const match = raw.match(/^(.*?)(\d+)(.*)$/);
    if (!match) return;
    const [, prefix, numStr, suffix] = match;
    const target = Number(numStr);
    if (!target) return;
    let frame = 0;
    const total = 42;
    const step = () => {
      frame++;
      const eased = 1 - Math.pow(1 - frame / total, 3);
      const val = Math.max(1, Math.round(1 + (target - 1) * eased));
      el.textContent = `${prefix}${val}${suffix}`;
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
   10 Pre-Push Features
   ========================================================================== */

function initTenPrePushFeatures() {
  // #1 Brand Logo Lightbox Showcase Gallery
  const galDialog = document.getElementById("gallery-dialog");
  const galStage = document.getElementById("gallery-stage");
  const galCounter = document.getElementById("gallery-counter");
  const galItems = BRAND_FACECARDS;
  let galIdx = 0;

  const renderGal = () => {
    const item = galItems[galIdx];
    if (!item || !galStage) return;
    if (galCounter) galCounter.textContent = `BRAND GALLERY · 0${galIdx + 1} / 0${galItems.length}`;
    galStage.innerHTML = `
      <div class="gal-visual">
        ${item.backdropImage ? `<img src="${item.backdropImage}" alt="" class="gal-bg" />` : ""}
        ${item.logoImage ? `<img src="${item.logoImage}" alt="${item.title}" class="gal-logo${item.logoFullBleed ? " is-fullbleed" : ""}" />` : `<span class="facecard-monogram" style="position:relative;z-index:2;font-size:2rem;">${item.monogram}</span>`}
      </div>
      <span class="mono-blue">${item.categoryLabel} · ${item.year}</span>
      <h3 class="gal-title">${item.title}</h3>
      <p class="gal-sub">${item.summary}</p>
    `;
  };

  document.getElementById("open-gallery-btn")?.addEventListener("click", () => {
    galIdx = 0;
    renderGal();
    playHudBlip(820, 0.05);
    galDialog?.showModal();
  });
  document.getElementById("gallery-close")?.addEventListener("click", () => galDialog?.close());
  galDialog?.addEventListener("click", (e) => { if (e.target === galDialog) galDialog.close(); });
  document.getElementById("gallery-prev")?.addEventListener("click", () => {
    galIdx = (galIdx - 1 + galItems.length) % galItems.length;
    playHudBlip(680, 0.045);
    renderGal();
  });
  document.getElementById("gallery-next")?.addEventListener("click", () => {
    galIdx = (galIdx + 1) % galItems.length;
    playHudBlip(780, 0.045);
    renderGal();
  });
  document.getElementById("gallery-inquire")?.addEventListener("click", () => {
    const item = galItems[galIdx];
    galDialog?.close();
    const msgEl = document.getElementById("sender-message");
    if (msgEl && item) msgEl.value = `Hi Yeto! I saw ${item.title} in your Brand Gallery and would love a similar visual system:`;
    window.navigateYetoView?.("contact");
  });

  // #4 Bookmark / Shortlist Projects on Work Facecards
  window._yetoShortlist = new Set();
  const slBar = document.getElementById("shortlist-bar");
  const slText = document.getElementById("shortlist-text");
  const updateShortlist = () => {
    const n = window._yetoShortlist.size;
    if (slBar) slBar.hidden = n === 0;
    if (slText) slText.textContent = `★ ${n} Brand${n === 1 ? "" : "s"} Shortlisted`;
  };

  document.getElementById("facecard-grid")?.addEventListener("click", (e) => {
    const starBtn = e.target.closest(".facecard-star");
    if (!starBtn) return;
    e.stopPropagation();
    const id = starBtn.dataset.starId;
    if (!id) return;
    if (window._yetoShortlist.has(id)) {
      window._yetoShortlist.delete(id);
      starBtn.classList.remove("is-starred");
      starBtn.textContent = "☆";
    } else {
      window._yetoShortlist.add(id);
      starBtn.classList.add("is-starred");
      starBtn.textContent = "★";
    }
    playHudBlip(840, 0.045);
    updateShortlist();
  });

  document.getElementById("shortlist-send-btn")?.addEventListener("click", () => {
    const names = BRAND_FACECARDS.filter((b) => window._yetoShortlist.has(b.id)).map((b) => b.title);
    const msgEl = document.getElementById("sender-message");
    if (msgEl && names.length) {
      msgEl.value = `Hi Yeto! I shortlisted these brand styles from your portfolio: ${names.join(", ")}.\n\nHere is my project brief:`;
    }
    showHudToast("★ SHORTLIST ATTACHED TO CONTACT");
    window.navigateYetoView?.("contact");
  });

  // #3 Interactive 4-Step Kinetic Chevron Conveyor (Auto-Cycles cleanly when on Skills!)
  const ppSteps = Array.from(document.querySelectorAll("#process-pipeline .chev-step"));
  const ppReadout = document.getElementById("pp-readout");
  const PP_COPY = [
    "01 DISCOVER — Brand audit, audience psychology & clear project roadmap.",
    "02 DESIGN — High-impact identity systems, UI mockups & motion prototypes.",
    "03 BUILD — Clean responsive code, Meta campaign assets & interactive apps.",
    "04 LAUNCH — Custom domain, SSL, analytics & continuous growth support.",
  ];
  let ppIdx = 0;
  let ppAuto = true;

  const setPipelineStep = (idx) => {
    ppIdx = idx % PP_COPY.length;
    ppSteps.forEach((b, i) => {
      const act = i === ppIdx;
      b.classList.toggle("is-active", act);
      b.setAttribute("aria-selected", String(act));
    });
    if (ppReadout) ppReadout.textContent = PP_COPY[ppIdx];
  };

  ppSteps.forEach((btn) => {
    btn.addEventListener("click", () => {
      ppAuto = false;
      const idx = Number(btn.dataset.step || 0);
      setPipelineStep(idx);
      playHudBlip(740 + idx * 40, 0.045);
    });
  });

  if (ppSteps.length) {
    setInterval(() => {
      if (!ppAuto) return;
      if (document.documentElement.getAttribute("data-active-view") !== "services") return;
      setPipelineStep((ppIdx + 1) % ppSteps.length);
    }, 3500);
  }

  // #5 HUD Experience Settings Modal
  const setDialog = document.getElementById("settings-dialog");
  document.getElementById("open-settings-btn")?.addEventListener("click", () => {
    playHudBlip(800, 0.05);
    setDialog?.showModal();
  });
  document.getElementById("settings-close")?.addEventListener("click", () => setDialog?.close());
  setDialog?.addEventListener("click", (e) => { if (e.target === setDialog) setDialog.close(); });

  const speedPills = document.querySelectorAll("#motion-speed-pills .set-pill");
  speedPills.forEach((p) => {
    p.addEventListener("click", () => {
      const sp = p.dataset.speed || "normal";
      document.documentElement.setAttribute("data-motion-speed", sp);
      speedPills.forEach((x) => x.classList.toggle("is-active", x === p));
      playHudBlip(780, 0.045);
      showHudToast(`⚙ MOTION SPEED: ${sp.toUpperCase()}`);
    });
  });

  document.querySelectorAll("#settings-theme-pills .set-pill").forEach((p) => {
    p.addEventListener("click", () => {
      document.querySelector(`.theme-dot[data-theme="${p.dataset.setTheme}"]`)?.click();
    });
  });

  document.getElementById("settings-replay-btn")?.addEventListener("click", () => {
    setDialog?.close();
    window.replayYetoIntro?.();
  });
  document.getElementById("settings-sfx-btn")?.addEventListener("click", () => {
    document.getElementById("sfx-toggle")?.click();
  });

  // #6 1-Click Bio + Contact Pack
  document.getElementById("download-bio-pack-btn")?.addEventListener("click", () => {
    document.getElementById("download-vcard-btn")?.click();
    setTimeout(() => document.getElementById("open-resume-btn")?.click(), 220);
  });

  // #8 Brand Lab Raw Idea vs. Yeto System Toggle
  const rawBtn = document.getElementById("lab-raw-toggle");
  const labCard = document.getElementById("lab-preview-card");
  rawBtn?.addEventListener("click", () => {
    if (!labCard) return;
    const isRaw = labCard.classList.toggle("is-raw-mode");
    rawBtn.setAttribute("aria-pressed", String(isRaw));
    rawBtn.textContent = isRaw ? "✦ Back to Yeto System" : "⇄ Compare Raw Idea";
    playHudBlip(isRaw ? 520 : 860, 0.05);
  });

  // #10 Friendly Come-Back Browser Tab Title
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      document.title = "✦ YETO ABERASTURI — Deck Ready";
    } else if (window._yetoActiveTitle) {
      document.title = window._yetoActiveTitle;
    }
  });
}

/* ==========================================================================
   Interactive Visitor Callsign Personalization + Real Unique-IP Counter
   ========================================================================== */

function initVisitorPersonalizationAndCounter() {
  const dialog = document.getElementById("visitor-name-dialog");
  const form = document.getElementById("visitor-name-form");
  const input = document.getElementById("visitor-name-input");
  const skipBtn = document.getElementById("visitor-skip-btn");
  const skipX = document.getElementById("visitor-skip-x");
  const playerPill = document.getElementById("footer-player-pill");
  const visitorPill = document.getElementById("footer-visitor-pill");
  const heroBanner = document.getElementById("hero-visitor-banner");
  const heroBannerText = document.getElementById("hero-visitor-text");
  const heroRoleTag = document.getElementById("hvb-role-tag");
  const heroDeltaTag = document.getElementById("hvb-delta-tag");
  const heroWpmTag = document.getElementById("hvb-wpm-tag");
  const heroRoleTip = document.getElementById("hvb-role-tip");
  const heroEditBtn = document.getElementById("hero-edit-name-btn");
  const contactVisitorName = document.getElementById("contact-visitor-name");
  const raterNameEl = document.getElementById("vl-rater-name");
  const vipSerial = document.getElementById("vip-pass-serial");
  const vipGuest = document.getElementById("vip-pass-guest");
  const vipHolder = document.getElementById("vip-pass-holder");
  const vipMeta = document.getElementById("vip-pass-meta");
  const aiGreeting = document.getElementById("yeto-ai-greeting");

  let visitorNumber = null;
  let visitorRole = "Explorer";
  let bestWpm = 0;
  let xpSet = new Set();

  try {
    visitorRole = localStorage.getItem("yeto-visitor-role") || "Explorer";
    bestWpm = Number(localStorage.getItem("yeto-visitor-wpm") || 0) || 0;
    const savedXp = JSON.parse(localStorage.getItem("yeto-visitor-xp") || "[]");
    if (Array.isArray(savedXp)) savedXp.forEach((k) => xpSet.add(k));
  } catch { /* ignore */ }

  const roleConfig = {
    "Hiring / Recruiter": {
      badge: "💼 HIRING",
      tip: "Quick path for recruiters: check 04 About → Experience Track or download the 1-Page Executive Summary.",
    },
    "Founder / Client": {
      badge: "🚀 FOUNDER",
      tip: "Building a brand or app? Try ✦ Match-Maker above to map a custom mission blueprint in 3 clicks.",
    },
    "Fellow Creative": {
      badge: "🎨 CREATIVE",
      tip: "Welcome fellow maker! Check out the HandyPlay live IDE & Brand Color Lab in 02 Work.",
    },
    Explorer: {
      badge: "👋 EXPLORING",
      tip: "",
    },
  };

  // #8 Time-of-Day Personal Greeting + Visitor-to-Cebu Clock Delta
  const getTimeGreeting = () => {
    const h = new Date().getHours();
    if (h >= 5 && h < 12) return "GOOD MORNING";
    if (h >= 12 && h < 18) return "GOOD AFTERNOON";
    if (h >= 18 && h < 23) return "GOOD EVENING";
    return "LATE-NIGHT BUILDER";
  };

  const syncClockDelta = () => {
    if (!heroDeltaTag) return;
    // Cebu is UTC+8 (offset -480 minutes in JS getTimezoneOffset)
    const userOffsetHrs = -new Date().getTimezoneOffset() / 60;
    const diff = Math.round(8 - userOffsetHrs);
    if (diff === 0) {
      heroDeltaTag.textContent = "CEBU · SAME TIMEZONE";
    } else {
      const sign = diff > 0 ? "+" : "";
      heroDeltaTag.textContent = `CEBU ${sign}${diff}H FROM YOU`;
    }
  };
  syncClockDelta();

  // #2 Visitor Achievement & XP Tracker (0/6 → 6/6 VIP EXPLORER)
  const xpBtn = document.getElementById("hvb-xp-btn");
  const xpCountEl = document.getElementById("hvb-xp-count");
  const xpDrawer = document.getElementById("hvb-xp-drawer");
  const xpRankEl = document.getElementById("hvb-xp-rank");
  const xpFillEl = document.getElementById("hvb-xp-fill");
  const xpChips = Array.from(document.querySelectorAll("#hvb-xp-grid .xp-chip"));

  const getXpRank = (n) => {
    if (n >= 6) return "VIP EXPLORER ★";
    if (n >= 4) return "PRO NAVIGATOR";
    if (n >= 2) return "CURIOUS SCOUT";
    return "ROOKIE VISITOR";
  };

  const renderXp = () => {
    const n = xpSet.size;
    if (xpCountEl) xpCountEl.textContent = `${n}/6`;
    if (xpBtn) xpBtn.classList.toggle("is-vip", n >= 6);
    if (xpRankEl) xpRankEl.textContent = `RANK: ${getXpRank(n)}`;
    if (xpFillEl) xpFillEl.style.width = `${Math.round((n / 6) * 100)}%`;
    xpChips.forEach((chip) => {
      chip.classList.toggle("is-done", xpSet.has(chip.dataset.xp));
    });
  };

  const unlockVisitorXp = (key, label) => {
    if (!key || xpSet.has(key)) return;
    xpSet.add(key);
    try { localStorage.setItem("yeto-visitor-xp", JSON.stringify([...xpSet])); } catch { /* ignore */ }
    renderXp();
    const who = (window._yetoVisitorName || "PLAYER 2").toUpperCase();
    if (xpSet.size >= 6) {
      window.triggerYetoOverdrive?.();
      showHudToast(`🏆 ${who} REACHED 6/6 XP — VIP EXPLORER UNLOCKED!`);
    } else if (label) {
      showHudToast(`✦ +1 XP (${xpSet.size}/6): ${label}`);
    }
  };
  window.unlockYetoVisitorXp = unlockVisitorXp;
  renderXp();

  xpBtn?.addEventListener("click", () => {
    if (!xpDrawer) return;
    const willOpen = xpDrawer.hidden;
    xpDrawer.hidden = !willOpen;
    xpBtn.setAttribute("aria-expanded", String(willOpen));
    playHudBlip(willOpen ? 820 : 620, 0.04);
  });

  // Hook passive XP triggers across existing interactive elements
  document.addEventListener("click", (e) => {
    if (e.target.closest(".facecard, .brand-chip, #open-gallery-btn")) {
      unlockVisitorXp("work", "Inspected Yeto's Work");
    }
    if (e.target.closest("#hosaku-inoculate-btn, #hosaku-biolab-canvas")) {
      unlockVisitorXp("hosaku", "Inoculated Hosaku Soil");
    }
  });

  // #10 Terminal Typing High Score (WPM) Stamp
  const syncWpmBadge = () => {
    if (heroWpmTag) {
      if (bestWpm > 0) {
        heroWpmTag.hidden = false;
        heroWpmTag.textContent = `⚡ ${bestWpm} WPM`;
      } else {
        heroWpmTag.hidden = true;
      }
    }
    if (vipMeta) {
      const parts = [roleConfig[visitorRole]?.badge || "👋 EXPLORING", `XP ${xpSet.size}/6`, getXpRank(xpSet.size)];
      if (bestWpm > 0) parts.push(`⚡ ${bestWpm} WPM`);
      vipMeta.textContent = parts.join(" · ");
    }
  };

  window.recordYetoVisitorWpm = (wpm) => {
    const val = Math.max(0, Number(wpm) || 0);
    if (val > bestWpm) {
      bestWpm = val;
      try { localStorage.setItem("yeto-visitor-wpm", String(bestWpm)); } catch { /* ignore */ }
    }
    syncWpmBadge();
    unlockVisitorXp("typing", `Speed Coder (${val} WPM)`);
  };

  const syncHeroBanner = () => {
    const clean = window._yetoVisitorName || "";
    if (!heroBanner || !heroBannerText) return;
    const greet = getTimeGreeting();
    const who = clean ? clean.toUpperCase() : "VISITOR";
    const numTag = visitorNumber ? ` · #${String(visitorNumber).padStart(4, "0")}` : "";
    heroBannerText.innerHTML = `${greet}, <strong>${who}</strong>${numTag}`;

    const cfg = roleConfig[visitorRole] || roleConfig.Explorer;
    if (heroRoleTag) {
      heroRoleTag.hidden = false;
      heroRoleTag.textContent = cfg.badge;
    }
    if (heroRoleTip) {
      if (cfg.tip) {
        heroRoleTip.hidden = false;
        heroRoleTip.textContent = cfg.tip;
      } else {
        heroRoleTip.hidden = true;
      }
    }
    syncWpmBadge();
  };

  // #3 4-Emoji Visitor Reaction Bar
  const reactionMap = {
    fire: { freq: 980, msg: (w) => `🔥 ${w} DROPPED FIRE ON YETO'S PORTFOLIO!` },
    respect: { freq: 860, msg: (w) => `👏 MUCH RESPECT, ${w} — THANK YOU!` },
    collab: { freq: 920, msg: (w) => `🤝 LET'S BUILD SOMETHING EPIC, ${w}!` },
    coffee: { freq: 780, msg: (w) => `☕ CEBU COFFEE IS ON YETO NEXT TIME, ${w}!` },
  };
  document.querySelectorAll(".hvb-react-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.react;
      const spec = reactionMap[key] || reactionMap.fire;
      const who = (window._yetoVisitorName || "FRIEND").toUpperCase();
      playHudBlip(spec.freq, 0.07, "sine");
      window.triggerYetoOverdrive?.();
      showHudToast(spec.msg(who));
      unlockVisitorXp("react", "Sent Live Reaction");
      if (key === "collab") {
        setTimeout(() => window.navigateYetoView?.("contact"), 650);
      }
    });
  });

  // #9 "Pick Your Vibe" 4-Preset Selector (Cobalt / Emerald / Crimson / Stealth Gold)
  const vibeDots = Array.from(document.querySelectorAll(".vibe-dot"));
  const applyVibeTheme = (themeName, announce = false) => {
    const valid = ["blue", "emerald", "crimson", "gold", "light"].includes(themeName) ? themeName : "blue";
    document.documentElement.setAttribute("data-theme", valid);
    try { localStorage.setItem("yeto-theme", valid); } catch { /* ignore */ }
    vibeDots.forEach((d) => d.classList.toggle("is-active", d.dataset.vibe === valid));
    if (announce) {
      playHudBlip(840, 0.045);
      showHudToast(`🎨 SESSION VIBE SET TO ${valid.toUpperCase()}`);
    }
  };
  vibeDots.forEach((dot) => {
    dot.addEventListener("click", () => applyVibeTheme(dot.dataset.vibe, true));
  });
  try {
    const savedTheme = localStorage.getItem("yeto-theme") || "blue";
    applyVibeTheme(savedTheme, false);
  } catch { /* ignore */ }

  heroEditBtn?.addEventListener("click", () => {
    playHudBlip(760, 0.045);
    window.promptYetoVisitorName?.(true);
  });

  // #1 Role Picker Chips inside Visitor Modal
  const roleChips = Array.from(document.querySelectorAll("#visitor-role-grid .v-role-chip"));
  const syncRoleChips = () => {
    roleChips.forEach((c) => c.classList.toggle("is-active", c.dataset.role === visitorRole));
  };
  roleChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      visitorRole = chip.dataset.role || "Explorer";
      syncRoleChips();
      playHudBlip(740, 0.04);
    });
  });
  syncRoleChips();

  const applyVisitorName = (rawName, announce = false) => {
    const clean = (rawName || "").trim().slice(0, 24);
    window._yetoVisitorName = clean;

    try {
      localStorage.setItem("yeto-visitor-name", clean || "__guest__");
      localStorage.setItem("yeto-visitor-role", visitorRole);
    } catch { /* ignore */ }

    if (playerPill) {
      playerPill.textContent = clean ? `HI, ${clean.toUpperCase()}` : "👤 GUEST";
      playerPill.classList.toggle("has-name", Boolean(clean));
    }

    syncHeroBanner();

    if (contactVisitorName) {
      contactVisitorName.textContent = clean ? `, ${clean.toUpperCase()}` : "";
    }
    if (raterNameEl) {
      raterNameEl.textContent = clean ? `, ${clean}` : "";
    }
    document.querySelectorAll(".mm-visitor-name").forEach((el) => {
      el.textContent = clean || "friend";
    });

    const senderName = document.getElementById("sender-name");
    if (senderName && clean && !senderName.value) {
      senderName.value = clean;
      senderName.dispatchEvent(new Event("input", { bubbles: true }));
    }

    if (aiGreeting) {
      aiGreeting.textContent = clean
        ? `Hey ${clean}! Tap any topic below to explore Yeto's work, services, or timeline in 1 click.`
        : "Hi! Tap any topic below to explore Yeto's work, services, or timeline in 1 click.";
    }

    if (vipHolder) {
      vipHolder.textContent = clean ? clean.toUpperCase() : "VIP GUEST";
    }
    if (vipGuest) {
      vipGuest.textContent = visitorNumber ? `VISITOR #${String(visitorNumber).padStart(4, "0")}` : "OFFICIAL VIP";
    }
    if (vipSerial && visitorNumber) {
      vipSerial.textContent = `YETO-OS // PASS #${String(visitorNumber).padStart(4, "0")}`;
    }

    if (announce && clean) {
      const dosOut = document.getElementById("dos-output");
      if (dosOut) {
        const line = document.createElement("div");
        line.className = "dos-line ok";
        line.textContent = `> WELCOME, ${clean.toUpperCase()} (${visitorRole.toUpperCase()}) — ACCESS GRANTED`;
        dosOut.prepend(line);
      }
      playHudBlip(900, 0.06, "sine");
      showHudToast(`✦ WELCOME TO YETO-OS, ${clean.toUpperCase()}!`);
    }
  };

  window.promptYetoVisitorName = (force = false) => {
    if (!dialog) return;
    let saved = "";
    try { saved = localStorage.getItem("yeto-visitor-name") || ""; } catch { /* ignore */ }
    if (!force && saved) return;
    if (input) input.value = saved && saved !== "__guest__" ? saved : "";
    syncRoleChips();
    if (!dialog.open) {
      dialog.showModal();
      setTimeout(() => input?.focus(), 80);
    }
  };

  form?.addEventListener("submit", (e) => {
    e.preventDefault();
    const val = (input?.value || "").trim();
    dialog?.close();
    applyVisitorName(val, Boolean(val));
  });

  const skipGuest = () => {
    dialog?.close();
    applyVisitorName("", false);
  };
  skipBtn?.addEventListener("click", skipGuest);
  skipX?.addEventListener("click", skipGuest);
  dialog?.addEventListener("click", (e) => { if (e.target === dialog) skipGuest(); });

  playerPill?.addEventListener("click", () => {
    playHudBlip(780, 0.045);
    window.promptYetoVisitorName(true);
  });

  // #4 Custom "Download My VIP Visitor Pass" PNG Export + Quick Openers
  const vipDialog = document.getElementById("vip-pass-dialog");
  const openVipPass = () => {
    syncWpmBadge();
    window.syncVipPassMedals?.();
    if (vipDialog && !vipDialog.open) {
      vipDialog.showModal();
      playHudBlip(860, 0.05);
    }
  };
  document.getElementById("hvb-pass-btn")?.addEventListener("click", openVipPass);
  document.getElementById("vl-open-pass")?.addEventListener("click", openVipPass);
  document.getElementById("vip-edit-name-btn")?.addEventListener("click", () => {
    vipDialog?.close();
    window.promptYetoVisitorName?.(true);
  });

  document.getElementById("vip-download-png-btn")?.addEventListener("click", () => {
    const canvas = document.createElement("canvas");
    canvas.width = 1080;
    canvas.height = 620;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const who = (window._yetoVisitorName || "VIP GUEST").toUpperCase();
    const numStr = visitorNumber ? `#${String(visitorNumber).padStart(4, "0")}` : "#0001";
    const roleStr = (roleConfig[visitorRole]?.badge || "EXPLORER").replace(/^[^\w]+/, "").trim();
    const rankStr = getXpRank(xpSet.size);

    // Background gradient
    const bg = ctx.createLinearGradient(0, 0, 1080, 620);
    bg.addColorStop(0, "#050a18");
    bg.addColorStop(0.55, "#0d1730");
    bg.addColorStop(1, "#081224");
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 1080, 620);

    // Subtle glowing orbs
    const orb1 = ctx.createRadialGradient(900, 110, 10, 900, 110, 320);
    orb1.addColorStop(0, "rgba(52, 211, 153, 0.28)");
    orb1.addColorStop(1, "rgba(52, 211, 153, 0)");
    ctx.fillStyle = orb1;
    ctx.fillRect(0, 0, 1080, 620);

    const orb2 = ctx.createRadialGradient(180, 520, 10, 180, 520, 300);
    orb2.addColorStop(0, "rgba(79, 124, 255, 0.28)");
    orb2.addColorStop(1, "rgba(79, 124, 255, 0)");
    ctx.fillStyle = orb2;
    ctx.fillRect(0, 0, 1080, 620);

    // Outer metallic frame
    ctx.strokeStyle = "rgba(52, 211, 153, 0.55)";
    ctx.lineWidth = 3;
    ctx.strokeRect(28, 28, 1024, 564);

    // Top row
    ctx.fillStyle = "#6ee7b7";
    ctx.font = "700 22px monospace";
    ctx.fillText(`YETO-OS // OFFICIAL VIP VISITOR PASS`, 64, 88);
    ctx.fillStyle = "#fde047";
    ctx.textAlign = "right";
    ctx.fillText(`VISITOR ${numStr}`, 1016, 88);
    ctx.textAlign = "left";

    // Issued To
    ctx.fillStyle = "rgba(148, 163, 184, 0.9)";
    ctx.font = "600 18px monospace";
    ctx.fillText("ISSUED TO PLAYER 2", 64, 178);

    ctx.fillStyle = "#ffffff";
    ctx.font = "800 68px system-ui, -apple-system, sans-serif";
    ctx.fillText(who, 64, 258);

    // Badges row + Earned RPG Medals Stamp
    ctx.fillStyle = "#93c5fd";
    ctx.font = "700 22px monospace";
    const metaLine = `ROLE: ${roleStr}   ·   RANK: ${rankStr} (${xpSet.size}/6 XP)` + (bestWpm > 0 ? `   ·   ${bestWpm} WPM` : "");
    ctx.fillText(metaLine, 64, 316);

    const earnedMedals = window.getEarnedYetoMedals?.() || [];
    ctx.fillStyle = "#fde047";
    ctx.font = "700 22px system-ui, -apple-system, sans-serif";
    const medalLine = earnedMedals.length
      ? `MEDALS (${earnedMedals.length}/12):  ${earnedMedals.join("  ")}`
      : "MEDALS (0/12):  EXPLORE YETO-OS TO UNLOCK RANK MEDALS";
    ctx.fillText(medalLine, 64, 360);

    // Divider
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(64, 385);
    ctx.lineTo(1016, 385);
    ctx.stroke();

    // Host signature
    ctx.fillStyle = "#e2e8f0";
    ctx.font = "700 28px system-ui, -apple-system, sans-serif";
    ctx.fillText('JACINTO "YETO" ABERASTURI JR.', 64, 452);
    ctx.fillStyle = "rgba(203, 213, 225, 0.78)";
    ctx.font = "500 20px system-ui, -apple-system, sans-serif";
    ctx.fillText("Creative Director · Graphic Editor · Web & App Developer · Cebu City, PH", 64, 490);

    // Footer
    ctx.fillStyle = "#6ee7b7";
    ctx.font = "700 22px monospace";
    ctx.fillText("https://yetoaberasturi.com", 64, 556);
    ctx.fillStyle = "#fb7185";
    ctx.textAlign = "right";
    ctx.fillText("AKYAT GROUP ↗  TOGETHER, WE RISE", 1016, 556);

    const link = document.createElement("a");
    link.download = `yeto-vip-pass-${who.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "guest"}.png`;
    link.href = canvas.toDataURL("image/png");
    link.click();
    playHudBlip(980, 0.07, "sine");
    showHudToast(`🪪 VIP PASS SAVED FOR ${who}!`);
  });

  // #6 3-Click Interactive Mission Match-Maker Modal
  const mmDialog = document.getElementById("matchmaker-dialog");
  const mmPanes = Array.from(document.querySelectorAll(".mm-step-pane"));
  const mmDots = Array.from(document.querySelectorAll(".mm-step-dot"));
  const mmResultCard = document.getElementById("mm-result-card");
  let mmChoice = { goal: "", vibe: "", speed: "" };

  const setMmStep = (step) => {
    mmPanes.forEach((p) => p.classList.toggle("is-active", Number(p.dataset.mmStep) === step));
    mmDots.forEach((d) => {
      const n = Number(d.dataset.mmDot);
      d.classList.toggle("is-active", n === step);
      d.classList.toggle("is-done", n < step);
    });
  };

  const openMatchmaker = () => {
    mmChoice = { goal: "", vibe: "", speed: "" };
    setMmStep(1);
    document.querySelectorAll(".mm-visitor-name").forEach((el) => {
      el.textContent = window._yetoVisitorName || "friend";
    });
    if (mmDialog && !mmDialog.open) {
      mmDialog.showModal();
      playHudBlip(820, 0.05);
    }
  };

  document.getElementById("hvb-matchmaker-btn")?.addEventListener("click", openMatchmaker);
  document.getElementById("vl-open-matchmaker")?.addEventListener("click", openMatchmaker);
  document.getElementById("mm-close")?.addEventListener("click", () => mmDialog?.close());
  mmDialog?.addEventListener("click", (e) => { if (e.target === mmDialog) mmDialog.close(); });
  document.getElementById("mm-restart")?.addEventListener("click", () => {
    mmChoice = { goal: "", vibe: "", speed: "" };
    setMmStep(1);
  });

  document.querySelectorAll(".mm-opt").forEach((btn) => {
    btn.addEventListener("click", () => {
      const k = btn.dataset.mmKey;
      const v = btn.dataset.mmVal;
      mmChoice[k] = v;
      playHudBlip(880, 0.045);
      if (k === "goal") setMmStep(2);
      else if (k === "vibe") setMmStep(3);
      else if (k === "speed") {
        const who = (window._yetoVisitorName || "YOU").toUpperCase();
        if (mmResultCard) {
          mmResultCard.innerHTML = `
            <h4>✦ CUSTOM MISSION BLUEPRINT FOR ${who}</h4>
            <div class="mm-result-tags">
              <span>GOAL: ${mmChoice.goal}</span>
              <span>VIBE: ${mmChoice.vibe}</span>
              <span>PACE: ${mmChoice.speed}</span>
            </div>
            <p style="margin:4px 0 0;font-size:0.82rem;color:#e2e8f0;line-height:1.45;">
              Recommended setup: Yeto will lead <strong>${mmChoice.goal}</strong> with a <strong>${mmChoice.vibe}</strong> visual direction tailored for a <strong>${mmChoice.speed}</strong> delivery.
            </p>
          `;
        }
        setMmStep(4);
        unlockVisitorXp("match", "Built Mission Blueprint");
      }
    });
  });

  document.getElementById("mm-send-contact")?.addEventListener("click", () => {
    mmDialog?.close();
    window.navigateYetoView?.("contact");
    const msgEl = document.getElementById("sender-message");
    if (msgEl) {
      msgEl.value = `Hi Yeto! My Match-Maker Blueprint:\n• Goal: ${mmChoice.goal}\n• Visual Vibe: ${mmChoice.vibe}\n• Target Pace: ${mmChoice.speed}\n\nLet's discuss next steps!`;
      msgEl.dispatchEvent(new Event("input", { bubbles: true }));
    }
    showHudToast("✦ BLUEPRINT LOADED INTO CONTACT BRIEF!");
  });

  // #5 Interactive 1–5 Star Portfolio Quick-Rater + Sentiment Tags
  const starBtns = Array.from(document.querySelectorAll("#star-rater .star-btn"));
  const raterReply = document.getElementById("vl-rater-reply");
  const raterBadge = document.getElementById("vl-rater-badge");
  const scoreBig = document.getElementById("vl-score-big");
  let userRating = 0;

  const starResponses = {
    1: (w) => `1/5?! Brutal honesty, ${w} — drop a note in the form so Yeto can level it up!`,
    2: (w) => `2/5 from ${w} — tough crowd! Tell Yeto what would make it a 5!`,
    3: (w) => `3/5 solid! Appreciate the feedback, ${w} — more upgrades incoming.`,
    4: (w) => `4/5! Almost legendary, ${w} — thank you for exploring YETO-OS!`,
    5: (w) => `5/5 ELITE TASTE, ${w}! 🎉 Fireworks unlocked — let's build something together!`,
  };

  starBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      userRating = Number(btn.dataset.star) || 5;
      starBtns.forEach((s) => s.classList.toggle("is-lit", Number(s.dataset.star) <= userRating));
      const who = window._yetoVisitorName || "friend";
      if (raterReply) raterReply.textContent = starResponses[userRating](who);
      if (raterBadge) raterBadge.textContent = `RATED ${userRating}/5 ★`;
      if (scoreBig) scoreBig.textContent = `${userRating}.0`;
      playHudBlip(700 + userRating * 70, 0.06, "sine");
      if (userRating === 5) window.triggerYetoOverdrive?.();
    });
  });

  // Quick feedback sentiment tag chips -> highlight & append into shoutout box
  document.querySelectorAll(".vl-tag-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("is-picked");
      playHudBlip(820, 0.04);
      const gbIn = document.getElementById("gb-input");
      if (gbIn && chip.classList.contains("is-picked")) {
        const tag = chip.dataset.tag;
        if (tag && !gbIn.value.includes(tag)) {
          gbIn.value = gbIn.value ? `${gbIn.value} · ${tag}` : `${tag}!`;
        }
      }
    });
  });

  // 1-click shoutout prompt chips
  document.querySelectorAll(".gb-quick-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const gbIn = document.getElementById("gb-input");
      if (gbIn && chip.dataset.quick) {
        gbIn.value = chip.dataset.quick;
        gbIn.focus();
        playHudBlip(860, 0.04);
      }
    });
  });

  // #7 Live Visitor Shoutout / Guestbook Wall (Netlify Blobs + LocalStorage fallback)
  const gbForm = document.getElementById("gb-form");
  const gbInput = document.getElementById("gb-input");
  const gbFeed = document.getElementById("gb-feed");
  const gbBadge = document.getElementById("gb-mode-badge");
  const gbCountBadge = document.getElementById("gb-count-badge");
  const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);

  const fmtTimeAgo = (iso) => {
    if (!iso) return "Just now";
    const diffSec = Math.max(0, Math.floor((Date.now() - new Date(iso).getTime()) / 1000));
    if (diffSec < 60) return "Just now";
    if (diffSec < 3600) return `${Math.floor(diffSec / 60)}m ago`;
    if (diffSec < 86400) return `${Math.floor(diffSec / 3600)}h ago`;
    return `${Math.floor(diffSec / 86400)}d ago`;
  };

  const renderGuestbook = (entries) => {
    if (!gbFeed) return;
    const count = entries ? entries.length : 0;
    if (gbCountBadge) gbCountBadge.textContent = `${count} ${count === 1 ? "NOTE" : "NOTES"}`;
    if (!count) {
      gbFeed.innerHTML = `
        <div class="gb-empty-card">
          <span class="gb-empty-icon">✦</span>
          <div>
            <strong>First-Mover Spot Open</strong>
            <p>Drop a 1-line note above (or tap a quick-fill chip) to appear on Yeto's live visitor wall!</p>
          </div>
        </div>`;
      return;
    }
    gbFeed.innerHTML = "";
    entries.forEach((item) => {
      const card = document.createElement("div");
      card.className = "gb-entry";

      const avatar = document.createElement("span");
      avatar.className = "gb-avatar";
      avatar.textContent = ((item.name || "G").trim()[0] || "G").toUpperCase();

      const body = document.createElement("div");
      body.className = "gb-entry-body";

      const top = document.createElement("div");
      top.className = "gb-entry-top";
      const nameSpan = document.createElement("span");
      nameSpan.className = "gb-entry-name";
      nameSpan.textContent = (item.name || "GUEST").toUpperCase();
      if (item.rating) {
        const stars = document.createElement("span");
        stars.className = "gb-stars-inline";
        stars.textContent = "★".repeat(item.rating);
        nameSpan.appendChild(stars);
      }

      const rightMeta = document.createElement("span");
      rightMeta.className = "gb-time";
      rightMeta.textContent = `${item.role || "Explorer"} · ${fmtTimeAgo(item.createdAt)}`;
      top.append(nameSpan, rightMeta);

      const msg = document.createElement("p");
      msg.className = "gb-entry-msg";
      msg.textContent = item.message || "";

      body.append(top, msg);
      card.append(avatar, body);
      gbFeed.appendChild(card);
    });
  };

  const loadLocalGuestbook = () => {
    try {
      const raw = JSON.parse(localStorage.getItem("yeto-local-guestbook") || "[]");
      return Array.isArray(raw) ? raw : [];
    } catch { return []; }
  };

  if (isLocal) {
    if (gbBadge) gbBadge.textContent = "● LOCAL PREVIEW";
    renderGuestbook(loadLocalGuestbook());
  } else {
    fetch("/.netlify/functions/guestbook", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (data && data.ok) renderGuestbook(data.entries || []);
        else renderGuestbook([]);
      })
      .catch(() => renderGuestbook([]));
  }

  gbForm?.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = (gbInput?.value || "").trim();
    if (!msg) return;
    const payload = {
      name: window._yetoVisitorName || "GUEST",
      role: visitorRole,
      message: msg,
      rating: userRating,
    };

    if (isLocal) {
      const list = [{ ...payload, createdAt: new Date().toISOString() }, ...loadLocalGuestbook()].slice(0, 15);
      try { localStorage.setItem("yeto-local-guestbook", JSON.stringify(list)); } catch { /* ignore */ }
      renderGuestbook(list);
      if (gbInput) gbInput.value = "";
      playHudBlip(920, 0.06, "sine");
      unlockVisitorXp("guestbook", "Signed Visitor Wall");
      showHudToast(`✍ SHOUTOUT POSTED BY ${payload.name.toUpperCase()}!`);
      return;
    }

    try {
      const res = await fetch("/.netlify/functions/guestbook", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (data && data.ok) {
        renderGuestbook(data.entries || []);
        if (gbInput) gbInput.value = "";
        playHudBlip(920, 0.06, "sine");
        unlockVisitorXp("guestbook", "Signed Visitor Wall");
        showHudToast(`✍ LIVE SHOUTOUT POSTED BY ${payload.name.toUpperCase()}!`);
      }
    } catch {
      showHudToast("Could not post right now — please try again.");
    }
  });

  // Restore saved name on load (or trigger prompt if intro was already skipped this session)
  let savedName = "";
  try { savedName = localStorage.getItem("yeto-visitor-name") || ""; } catch { /* ignore */ }
  if (savedName && savedName !== "__guest__") {
    applyVisitorName(savedName, false);
  } else {
    syncHeroBanner();
    if (!savedName && !document.getElementById("opening-splash")) {
      setTimeout(() => window.promptYetoVisitorName(false), 650);
    }
  }

  // Real Unique-IP Visitor Counter (Netlify Function + Netlify Blobs)
  const visitorNumText = document.getElementById("visitor-num-text");
  if (isLocal) {
    if (visitorPill) visitorPill.textContent = "👁 LOCAL";
    if (visitorNumText) {
      visitorNumText.innerHTML = `YOU ARE VISITOR <strong>#1</strong> · LOCAL PREVIEW (LIVE IP COUNT ON SITE)`;
    }
  } else {
    fetch("/.netlify/functions/visitor-counter", { cache: "no-store" })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!data || !data.ok) return;
        visitorNumber = data.visitorNumber || data.uniqueVisitors;
        const formatted = Number(data.uniqueVisitors || 1).toLocaleString();
        if (visitorPill) {
          visitorPill.textContent = `👁 ${formatted}`;
          visitorPill.title = `${formatted} Unique IP Visitors · You are #${visitorNumber}`;
        }
        if (visitorNumText && visitorNumber) {
          visitorNumText.innerHTML = visitorNumber === 77
            ? `🏆 JACKPOT! YOU ARE UNIQUE VISITOR <strong>#77</strong> · LEGENDARY ARRIVAL!`
            : `YOU ARE UNIQUE VISITOR <strong>#${Number(visitorNumber).toLocaleString()}</strong> · WELCOME TO YETO-OS!`;
        }
        if (vipSerial && visitorNumber) {
          vipSerial.textContent = `PASS // #${String(visitorNumber).padStart(4, "0")} · CEBU PH`;
        }
        syncHeroBanner();
      })
      .catch(() => {
        if (visitorPill) visitorPill.textContent = "👁 LIVE";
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
    const vName = window._yetoVisitorName;
    if (trophyName) trophyName.textContent = vName ? `${vName.toUpperCase()} · ${name}` : name;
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

    let lastGlobeTs = 0;
    const drawGlobe = (ts = 0) => {
      if (document.hidden || document.documentElement.getAttribute("data-active-view") !== "contact") {
        setTimeout(() => requestAnimationFrame(drawGlobe), 500);
        return;
      }
      if (ts - lastGlobeTs < 33) {
        requestAnimationFrame(drawGlobe);
        return;
      }
      lastGlobeTs = ts;
      const rect = globeCanvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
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


/* ==========================================================================
   5 SECRET EASTER EGGS (SUMMIT, ARCADE 77, SINULOG, PSYCH MIND-READER, GODMODE)
   ========================================================================== */

function initSecretEasterEggs() {
  const who = () => (window._yetoVisitorName || "FRIEND").toUpperCase();

  // Rising golden-coral ember burst helper (used by Summit & Sinulog modes)
  const launchEmbers = (colors = ["#fb923c", "#facc15", "#f43f5e", "#fde047"], durationMs = 5000) => {
    const c = document.createElement("canvas");
    c.className = "easter-ember-canvas";
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    if (!ctx) { c.remove(); return; }

    const sparks = Array.from({ length: 72 }, () => ({
      x: Math.random() * c.width,
      y: c.height + Math.random() * 140,
      vy: -(2.2 + Math.random() * 4.5),
      vx: (Math.random() - 0.5) * 2.2,
      r: 2 + Math.random() * 4.2,
      col: colors[Math.floor(Math.random() * colors.length)],
      alpha: 0.7 + Math.random() * 0.3,
    }));

    const start = performance.now();
    const tick = (now) => {
      const elapsed = now - start;
      ctx.clearRect(0, 0, c.width, c.height);
      const fade = elapsed > durationMs - 900 ? Math.max(0, (durationMs - elapsed) / 900) : 1;
      sparks.forEach((s) => {
        s.x += s.vx + Math.sin(elapsed * 0.004 + s.r) * 0.6;
        s.y += s.vy;
        if (s.y < -20) { s.y = c.height + 20; s.x = Math.random() * c.width; }
        ctx.globalAlpha = s.alpha * fade;
        ctx.fillStyle = s.col;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      });
      if (elapsed < durationMs) requestAnimationFrame(tick);
      else c.remove();
    };
    requestAnimationFrame(tick);
  };

  // 1) AKYAT SUMMIT MODE (5 clicks on AKYAT GROUP footer logo OR type "akyat")
  const triggerSummit = () => {
    document.documentElement.setAttribute("data-theme", "gold");
    launchEmbers(["#d9532f", "#fb923c", "#facc15", "#ffffff"], 5200);
    [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.09, "triangle"), i * 95));
    try { localStorage.setItem("yeto-egg-summit", "1"); } catch { /* ignore */ }
    showHudToast(`⛰️ SUMMIT CLUB UNLOCKED! "You found the climb, ${who()}. Dum Spiro Spero — Together, We Rise."`);
  };
  window.triggerYetoSummitEgg = triggerSummit;

  let akyatClicks = 0;
  let akyatTimer = null;
  document.querySelector(".akyat-footer-lockup")?.addEventListener("click", () => {
    akyatClicks++;
    clearTimeout(akyatTimer);
    akyatTimer = setTimeout(() => { akyatClicks = 0; }, 2200);
    playHudBlip(560 + akyatClicks * 75, 0.04);
    if (akyatClicks >= 5) {
      akyatClicks = 0;
      triggerSummit();
    }
  });

  // 2) PLAYABLE SECRET ARCADE MINI-GAME: YETO CATCHER 77 (Konami Code OR type "arcade")
  const arcadeDialog = document.getElementById("arcade-dialog");
  const arcadeCanvas = document.getElementById("arcade-canvas");
  const arcadeScoreEl = document.getElementById("arcade-score");
  const arcadeComboEl = document.getElementById("arcade-combo");
  const arcadeTimeEl = document.getElementById("arcade-time");
  const arcadeBestEl = document.getElementById("arcade-best");
  const arcadeStartBtn = document.getElementById("arcade-start-btn");
  let arcadeRaf = null;
  let arcadeBest = 0;
  try { arcadeBest = Number(localStorage.getItem("yeto-arcade-best") || 0) || 0; } catch { /* ignore */ }
  if (arcadeBestEl) arcadeBestEl.textContent = String(arcadeBest);

  const runArcadeGame = () => {
    if (!arcadeCanvas) return;
    const ctx = arcadeCanvas.getContext("2d");
    if (!ctx) return;
    if (arcadeRaf) cancelAnimationFrame(arcadeRaf);

    const diffKey = window._yetoArcadeDiff || "pro";
    const diffCfg = diffKey === "chill"
      ? { spawn: 0.56, speed: 0.78, scoreMult: 1, paddleW: 102, label: "CHILL" }
      : diffKey === "insane"
        ? { spawn: 0.28, speed: 1.45, scoreMult: 1.5, paddleW: 76, label: "INSANE" }
        : { spawn: 0.42, speed: 1.0, scoreMult: 1, paddleW: 88, label: "PRO" };

    const W = arcadeCanvas.width;
    const H = arcadeCanvas.height;
    const paddleW = diffCfg.paddleW;
    let paddleX = W / 2 - paddleW / 2;
    const paddleH = 12;
    let score = 0;
    let combo = 0;
    let mult = 1;
    let maxMult = 1;
    let timeLeft = 20.0;
    let items = [];
    let pops = [];
    let lastTs = performance.now();
    let spawnAcc = 0;
    let keys = { left: false, right: false };
    if (arcadeComboEl) arcadeComboEl.textContent = "×1";

    const onKeyDown = (e) => {
      if (e.key === "ArrowLeft") keys.left = true;
      if (e.key === "ArrowRight") keys.right = true;
    };
    const onKeyUp = (e) => {
      if (e.key === "ArrowLeft") keys.left = false;
      if (e.key === "ArrowRight") keys.right = false;
    };
    const movePointer = (clientX) => {
      const rect = arcadeCanvas.getBoundingClientRect();
      const rel = ((clientX - rect.left) / rect.width) * W;
      paddleX = Math.max(0, Math.min(W - paddleW, rel - paddleW / 2));
    };
    const onMouse = (e) => movePointer(e.clientX);
    const onTouch = (e) => { if (e.touches[0]) movePointer(e.touches[0].clientX); };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    arcadeCanvas.addEventListener("mousemove", onMouse);
    arcadeCanvas.addEventListener("touchmove", onTouch, { passive: true });

    const cleanup = () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      arcadeCanvas.removeEventListener("mousemove", onMouse);
      arcadeCanvas.removeEventListener("touchmove", onTouch);
    };

    const loop = (now) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      timeLeft = Math.max(0, timeLeft - dt);

      if (keys.left) paddleX = Math.max(0, paddleX - 380 * dt);
      if (keys.right) paddleX = Math.min(W - paddleW, paddleX + 380 * dt);

      spawnAcc += dt;
      if (spawnAcc >= diffCfg.spawn) {
        spawnAcc = 0;
        const roll = Math.random();
        const isTime = roll < 0.11;
        const isStar = !isTime && roll < 0.38;
        items.push({
          x: 20 + Math.random() * (W - 40),
          y: -14,
          vy: (125 + Math.random() * 115) * diffCfg.speed,
          r: isTime ? 11 : isStar ? 10 : 8,
          pts: isTime ? 15 : isStar ? 22 : 11,
          col: isTime ? "#38bdf8" : isStar ? "#facc15" : "#34d399",
          label: isTime ? "+3s" : isStar ? "★" : "✦",
          isTime,
        });
      }

      ctx.clearRect(0, 0, W, H);
      // Paddle (glows hotter at high multiplier)
      ctx.fillStyle = mult >= 4 ? "#facc15" : mult >= 2 ? "#a855f7" : "#60a5fa";
      ctx.fillRect(paddleX, H - 24, paddleW, paddleH);
      ctx.fillStyle = "#ffffff";
      ctx.fillRect(paddleX + 6, H - 22, paddleW - 12, 3);

      // Items
      items = items.filter((it) => {
        it.y += it.vy * dt;
        ctx.fillStyle = it.col;
        ctx.beginPath();
        ctx.arc(it.x, it.y, it.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#040814";
        ctx.font = it.isTime ? "bold 8px monospace" : "bold 11px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(it.label, it.x, it.y + 0.5);

        const caught = it.y + it.r >= H - 24 && it.y - it.r <= H - 10 && it.x >= paddleX - 8 && it.x <= paddleX + paddleW + 8;
        if (caught) {
          combo += 1;
          mult = Math.min(5, 1 + Math.floor(combo / 3));
          if (mult > maxMult) maxMult = mult;
          const gained = Math.round(it.pts * mult * diffCfg.scoreMult);
          score += gained;
          if (it.isTime) {
            timeLeft = Math.min(35, timeLeft + 3.0);
            pops.push({ x: it.x, y: H - 34, txt: "+3s! ⏱", col: "#38bdf8", life: 0.9 });
            playHudBlip(1240, 0.06, "sine");
          } else {
            pops.push({ x: it.x, y: H - 34, txt: `+${gained}${mult > 1 ? ` ×${mult}` : ""}`, col: it.col, life: 0.75 });
            playHudBlip(it.pts > 15 ? 1040 + mult * 40 : 820 + mult * 30, 0.04, "sine");
          }
          return false;
        }
        if (it.y >= H + 18) {
          if (!it.isTime) {
            combo = 0;
            mult = 1;
          }
          return false;
        }
        return true;
      });

      // Floating canvas pops
      pops = pops.filter((p) => {
        p.y -= 34 * dt;
        p.life -= dt;
        if (p.life <= 0) return false;
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.4));
        ctx.fillStyle = p.col;
        ctx.font = "bold 12px monospace";
        ctx.textAlign = "center";
        ctx.fillText(p.txt, p.x, p.y);
        ctx.globalAlpha = 1;
        return true;
      });

      if (arcadeScoreEl) arcadeScoreEl.textContent = String(score);
      if (arcadeComboEl) arcadeComboEl.textContent = `×${mult}`;
      if (arcadeTimeEl) arcadeTimeEl.textContent = `${timeLeft.toFixed(1)}s`;

      if (timeLeft > 0 && arcadeDialog?.open) {
        arcadeRaf = requestAnimationFrame(loop);
      } else {
        cleanup();
        if (score > arcadeBest) {
          arcadeBest = score;
          try { localStorage.setItem("yeto-arcade-best", String(arcadeBest)); } catch { /* ignore */ }
          if (arcadeBestEl) arcadeBestEl.textContent = String(arcadeBest);
        }
        ctx.fillStyle = "rgba(4, 8, 20, 0.78)";
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = score >= 77 ? "#fde047" : "#93c5fd";
        ctx.font = "800 22px system-ui, sans-serif";
        ctx.textAlign = "center";
        ctx.fillText(score >= 77 ? `🏆 LVL 77 LEGEND! (${score} PTS)` : `GAME OVER · ${score} PTS`, W / 2, H / 2 - 16);
        ctx.fillStyle = "#38bdf8";
        ctx.font = "700 11px monospace";
        ctx.fillText(`MODE: ${diffCfg.label} · PEAK COMBO: ×${maxMult}`, W / 2, H / 2 + 8);
        ctx.fillStyle = "#e2e8f0";
        ctx.font = "600 12px monospace";
        ctx.fillText(score >= 77 ? `NICE CATCHES, ${who()}!` : "REACH 77 PTS TO UNLOCK LVL 77 LEGEND!", W / 2, H / 2 + 30);
        if (score >= 77) {
          window.triggerYetoOverdrive?.();
          showHudToast(`🕹️ ${who()} BEAT 77 PTS (${score}) — LVL 77 ARCADE LEGEND!`);
        }
        if (score > 0) window.submitYetoGlobalScore?.(who(), "pts", score);
      }
    };
    arcadeRaf = requestAnimationFrame(loop);
  };

  const triggerArcade = () => {
    if (!arcadeDialog) return;
    if (!arcadeDialog.open) arcadeDialog.showModal();
    runArcadeGame();
  };
  window.triggerYetoArcadeEgg = triggerArcade;
  arcadeStartBtn?.addEventListener("click", runArcadeGame);
  document.getElementById("arcade-close")?.addEventListener("click", () => arcadeDialog?.close());
  arcadeDialog?.addEventListener("click", (e) => { if (e.target === arcadeDialog) arcadeDialog.close(); });

  // Konami Code listener (↑ ↑ ↓ ↓ ← → ← → B A)
  const konami = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
  let kIdx = 0;
  window.addEventListener("keydown", (e) => {
    const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    if (key === konami[kIdx]) {
      kIdx++;
      if (kIdx === konami.length) {
        kIdx = 0;
        triggerArcade();
      }
    } else {
      kIdx = 0;
    }
  });

  // 3) CEBU SINULOG PARTY MODE (7 clicks on CEBU · LIVE pill OR type "sinulog")
  const triggerSinulog = () => {
    launchEmbers(["#f43f5e", "#facc15", "#34d399", "#3b82f6", "#a855f7"], 5400);
    window.triggerYetoOverdrive?.();
    [330, 330, 440, 330, 523, 440].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.08, "square"), i * 110));
    showHudToast(`🎉 PIT SENYOR, ${who()}! GREETINGS FROM CEBU CITY, PH!`);
  };
  window.triggerYetoSinulogEgg = triggerSinulog;

  let cebuClicks = 0;
  let cebuTimer = null;
  document.getElementById("cebu-radar-btn")?.addEventListener("click", () => {
    cebuClicks++;
    clearTimeout(cebuTimer);
    cebuTimer = setTimeout(() => { cebuClicks = 0; }, 2500);
    if (cebuClicks >= 7) {
      cebuClicks = 0;
      triggerSinulog();
    }
  });

  // 4) BS PSYCHOLOGY MIND-READER TRICK (3 clicks on "BS in Psychology" OR type "psych")
  const psychDialog = document.getElementById("psych-egg-dialog");
  const psychText = document.getElementById("psych-step-text");
  const psychNext = document.getElementById("psych-next-btn");
  const psychReset = document.getElementById("psych-reset-btn");
  let psychStep = 0;

  const getPsychSteps = () => [
    `Pick any whole number from <strong>1 to 9</strong> in your head. Don't say it out loud!`,
    `Multiply your number by <strong>9</strong>. If it's two digits, add the two digits together (e.g. 27 → 2+7).`,
    `Now subtract <strong>5</strong> from your result. Match that number to a letter (1=A, 2=B, 3=C, 4=D...).`,
    `Think of a <strong>Country</strong> starting with that letter… then take the <strong>next letter</strong> in the alphabet and think of an <strong>Animal</strong>.`,
    `🔮 Let me read your mind, <strong>${who()}</strong>… You're thinking of <strong>DENMARK</strong> and a <strong>KANGAROO</strong> (or Elephant)! 98% of people land here — that's BS Psychology &amp; behavioral design in action!`,
  ];

  const renderPsych = () => {
    const steps = getPsychSteps();
    if (psychText) psychText.innerHTML = steps[psychStep];
    const isLast = psychStep >= steps.length - 1;
    if (psychNext) psychNext.hidden = isLast;
    if (psychReset) psychReset.hidden = !isLast;
    if (isLast) {
      playHudBlip(980, 0.08, "sine");
      window.triggerYetoOverdrive?.();
    }
  };

  const triggerPsych = () => {
    if (!psychDialog) return;
    psychStep = 0;
    renderPsych();
    if (!psychDialog.open) psychDialog.showModal();
  };
  window.triggerYetoPsychEgg = triggerPsych;

  psychNext?.addEventListener("click", () => {
    psychStep++;
    playHudBlip(760 + psychStep * 45, 0.045);
    renderPsych();
  });
  psychReset?.addEventListener("click", () => {
    psychStep = 0;
    renderPsych();
  });
  document.getElementById("psych-close")?.addEventListener("click", () => psychDialog?.close());
  psychDialog?.addEventListener("click", (e) => { if (e.target === psychDialog) psychDialog.close(); });

  let psychClicks = 0;
  let psychTimer = null;
  document.querySelector(".edu-title")?.addEventListener("click", () => {
    psychClicks++;
    clearTimeout(psychTimer);
    psychTimer = setTimeout(() => { psychClicks = 0; }, 1800);
    if (psychClicks >= 3) {
      psychClicks = 0;
      triggerPsych();
    }
  });

  // 5) SECRET "77" / GODMODE CHEAT CODE (7 clicks on LVL 77 Gyroscope Core OR type "77" / "godmode")
  const triggerGodmode = () => {
    document.documentElement.setAttribute("data-godmode", "true");
    document.documentElement.setAttribute("data-theme", "gold");
    ["react", "work", "hosaku", "typing", "match", "guestbook"].forEach((k) => {
      window.unlockYetoVisitorXp?.(k);
    });
    launchEmbers(["#facc15", "#fde047", "#34d399", "#60a5fa"], 5500);
    window.triggerYetoOverdrive?.();
    [440, 554, 659, 880].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.1, "sine"), i * 80));
    showHudToast(`🔓 GODMODE ACTIVE FOR ${who()}! CODE: YETO77 — PRIORITY QUEUE UNLOCKED!`);
  };
  window.triggerYetoGodmodeEgg = triggerGodmode;

  let gyroClicks = 0;
  let gyroTimer = null;
  document.getElementById("studio-seal")?.addEventListener("click", () => {
    gyroClicks++;
    clearTimeout(gyroTimer);
    gyroTimer = setTimeout(() => { gyroClicks = 0; }, 2400);
    if (gyroClicks >= 7) {
      gyroClicks = 0;
      triggerGodmode();
    }
  });

  // =========================================================================
  // EASTER EGGS #6 – #20 + SECRET 20-EGG HUNTER TRACKER
  // =========================================================================
  const eggBtn = document.getElementById("hvb-egg-btn");
  const eggCountEl = document.getElementById("hvb-egg-count");
  const foundEggs = new Set();
  try {
    const saved = JSON.parse(localStorage.getItem("yeto-found-eggs") || "[]");
    if (Array.isArray(saved)) saved.forEach((id) => foundEggs.add(id));
  } catch { /* ignore */ }

  const eggCatalog = [
    // 01 HOME (10 Eggs)
    { id: "summit", tab: "home", label: "⛰️ Summit", clue: "[HOME] Click the AKYAT GROUP logo in the footer 5× (or type 'akyat')." },
    { id: "arcade", tab: "home", label: "🕹️ Arcade 77", clue: "[HOME] Enter Konami Code (↑↑↓↓←→←→BA) or type 'arcade' in the terminal." },
    { id: "sinulog", tab: "home", label: "🎉 Sinulog", clue: "[HOME] Tap the CEBU · LIVE pill in the top navbar 7× (or type 'sinulog')." },
    { id: "gravity", tab: "home", label: "🌌 Zero-G", clue: "[HOME] Double-click 'DUM SPIRO SPERO' or press Shift+G." },
    { id: "crt1999", tab: "home", label: "📺 1999 CRT", clue: "[HOME] Click '© 2026' in the footer 3× (or type '1999')." },
    { id: "bless", tab: "home", label: "✦ Blessing", clue: "[HOME] Triple-click the moving Bible verse pill in the navbar." },
    { id: "vault", tab: "home", label: "🥚 Egg Vault", clue: "[HOME] Unlocked by opening the 50-Egg Vault!" },
    { id: "disco", tab: "home", label: "🪩 Disco", clue: "[HOME] Tap the SFX audio toggle in the navbar 5× (or type 'disco')." },
    { id: "coffee", tab: "home", label: "☕ Coffee", clue: "[HOME] Tap the ☕ Coffee reaction button 5× on the Hero Hub." },
    { id: "fireworks", tab: "home", label: "🎆 Fireworks", clue: "[HOME] Click 'YETO ABERASTURI' in the top-left navbar 5× (or Shift+F)." },
    // 02 WORK (10 Eggs)
    { id: "handyplay", tab: "work", label: "📱 HandyPlay", clue: "[WORK] Click the HandyPlay showcase title 3× on the Work tab." },
    { id: "hesreal", tab: "work", label: "🏢 5 Brands", clue: "[WORK] Click the 'Work' section heading 5× to salute all 5 brands!" },
    { id: "photoshop", tab: "work", label: "🎨 Ctrl+Z", clue: "[WORK] Click the Brand Identity Color Lab heading 3×." },
    { id: "invert", tab: "work", label: "🌓 Darkroom", clue: "[WORK] Tap the 'Compare Raw Idea' button 3× inside Work." },
    { id: "sepia", tab: "work", label: "🎞️ Vintage", clue: "[WORK] Tap the 'Gallery Mode' button 3× on the Work tab." },
    { id: "neon", tab: "work", label: "⚡ Cyber Neon", clue: "[WORK] Double-click the '01 // FEATURED WORK' eyebrow label." },
    { id: "stars", tab: "work", label: "🌠 Meteors", clue: "[WORK] Click any brand facecard inside Work 5×!" },
    { id: "zoom", tab: "work", label: "🔭 Hyper Zoom", clue: "[WORK] Double-click the HandyPlay live code window." },
    { id: "bug", tab: "work", label: "🐛 Feature", clue: "[WORK] Click the HandyPlay Design ↔ Code split handle 3×." },
    { id: "pixel", tab: "work", label: "👾 Chiptune", clue: "[WORK] Click the 'All' filter pill on Work 5×!" },
    // 03 SKILLS (10 Eggs)
    { id: "css", tab: "skills", label: "💻 Flexbox", clue: "[SKILLS] Click the 'Skills' section title 5×!" },
    { id: "matrix", tab: "skills", label: "🌧️ Matrix", clue: "[SKILLS] Double-click the '02 // SKILLS' eyebrow (or press Shift+M)." },
    { id: "xray", tab: "skills", label: "🩻 X-Ray", clue: "[SKILLS] Click the Circular Mastery Gauge 3× (or press Shift+X)." },
    { id: "roll", tab: "skills", label: "🌪️ Roll", clue: "[SKILLS] Tap the Skill Revolver Next button 5× (or Shift+R)." },
    { id: "piano", tab: "skills", label: "🎵 Piano", clue: "[SKILLS] Click the '01 · Discover' chevron stage 5×!" },
    { id: "flip", tab: "skills", label: "🙃 Upside Down", clue: "[SKILLS] Click the '02 · Design' chevron stage 5×!" },
    { id: "shake", tab: "skills", label: "🌋 Quake", clue: "[SKILLS] Click the '03 · Build' chevron stage 5×!" },
    { id: "confetti", tab: "skills", label: "🎊 Mega Party", clue: "[SKILLS] Click the '04 · Launch' chevron stage 5×!" },
    { id: "ghost", tab: "skills", label: "🕶️ Ghost", clue: "[SKILLS] Double-click the Active Mission Loadout dock." },
    { id: "lodi", tab: "skills", label: "🔥 Lodi", clue: "[SKILLS] Click the 'STAGES TESTED' badge 3× in the Launch Console!" },
    // 04 ABOUT (10 Eggs)
    { id: "psych", tab: "about", label: "🧠 Mind Read", clue: "[ABOUT] Click 'BS in Psychology' 3× on Profile & Stats!" },
    { id: "godmode", tab: "about", label: "🔓 Godmode", clue: "[ABOUT] Tap the spinning LVL 77 Gyroscope Core 7×!" },
    { id: "harvest", tab: "about", label: "🌱 Harvest", clue: "[ABOUT] Inoculate the Hosaku Bio-Lab soil 10× in a row!" },
    { id: "cebu", tab: "about", label: "🏝️ Queen City", clue: "[ABOUT] Click the live Cebu Clock on Yeto's portrait card 5×!" },
    { id: "sap", tab: "about", label: "✈️ Airport", clue: "[ABOUT] Double-click 'Experience Journey Track' on About → 02." },
    { id: "hope", tab: "about", label: "🕊️ Hope", clue: "[ABOUT] Double-click Yeto's monochrome studio portrait!" },
    { id: "lechon", tab: "about", label: "🍖 Lechon", clue: "[ABOUT] Click the 'About Yeto' section title 5×!" },
    { id: "mango", tab: "about", label: "🥭 Mangoes", clue: "[ABOUT] Click the '01 Profile & Stats' sub-tab 5×!" },
    { id: "puso", tab: "about", label: "🍙 Puso Boost", clue: "[ABOUT] Click the '02 Experience Track' sub-tab 5×!" },
    { id: "bisaya", tab: "about", label: "💬 Bisaya", clue: "[ABOUT] Click the '03 Hosaku Venture' sub-tab 5×!" },
    // 05 CONTACT (10 Eggs)
    { id: "salamat", tab: "contact", label: "🙏 Salamat", clue: "[CONTACT] Click the 'READY TO PLAYER UP' headline 5×!" },
    { id: "snow", tab: "contact", label: "❄️ Cebu Snow", clue: "[CONTACT] Click the 3D Rotating Orbital Globe 5× (or Shift+S)." },
    { id: "hearts", tab: "contact", label: "💖 Gratitude", clue: "[CONTACT] Click the big Score Gauge in the Player 2 Review Console 3×!" },
    { id: "kape", tab: "contact", label: "☕ Kape Ta!", clue: "[CONTACT] Click the Cebu Timezone Overlap card 3×!" },
    { id: "hireme", tab: "contact", label: "🕵️ Hypnosis", clue: "[CONTACT] Double-click 'LIVE VISITOR SHOUTOUT WALL'!" },
    { id: "amen", tab: "contact", label: "✨ Grace", clue: "[CONTACT] Double-click the Availability Slots strip above the form!" },
    { id: "fortune", tab: "contact", label: "🥠 Fortune", clue: "[CONTACT] Click the UPLINK status bar 3× above the Contact form!" },
    { id: "vip", tab: "contact", label: "💎 VIP Pass", clue: "[CONTACT] Click '◈ Download My VIP Pass' in the Player 2 Lounge!" },
    { id: "yeto", tab: "contact", label: "👑 Architect", clue: "[CONTACT] Click the 'DIRECT INBOX' telemetry box 3× (or type 'yeto')." },
    { id: "legend", tab: "contact", label: "🏆 Legend 50", clue: "[CONTACT] Click the '04 // TRANSMISSION CONSOLE' eyebrow 5×!" },
  ];

  // Compact Data-Driven Expansion: Eggs #51 – #100 (10 MORE per tab -> 20 per tab = 100 TOTAL!)
  const bonus50Specs = [
    // +10 HOME (#51–#60)
    ["sunrise", "home", "🌅 Sunrise", "🌅", "A brand new Cebu sunrise for {W} — fresh day, bold ideas!"],
    ["midnight", "home", "🌙 Midnight", "🌙", "Late-night builder club, {W}! The best code ships after midnight."],
    ["rocket", "home", "🚀 Rocket", "🚀", "3… 2… 1… BLAST OFF! {W} just launched into orbit!"],
    ["rainbow", "home", "🌈 Rainbow", "🌈", "Full-spectrum creative energy unlocked for {W}!"],
    ["laser", "home", "🔴 Laser", "⚡", "LASER FOCUS ENGAGED — zero distractions for {W}!"],
    ["trophy", "home", "🥇 Trophy", "🏆", "Gold medal explorer! {W} keeps uncovering hidden gems!"],
    ["zen", "home", "🧘 Zen Mode", "🍃", "Breathe in… breathe out… calm creative clarity for {W}."],
    ["thunder", "home", "⛈️ Thunder", "⚡", "BOOM! Thunderstrike energy across YETO-OS for {W}!"],
    ["ocean", "home", "🌊 Cebu Sea", "🌊", "Crystal-clear Cebu ocean breeze sent straight to {W}!"],
    ["galaxy", "home", "🌌 Galaxy", "✨", "Welcome to the YETO-OS Galaxy, Captain {W}!"],
    // +10 WORK (#61–#70)
    ["figma", "work", "🎨 Figma Pro", "🎨", "Auto-layout perfected! Every pixel aligned for {W}."],
    ["vector", "work", "✒️ Vector", "✒️", "Infinite crisp resolution — zero blurry edges for {W}!"],
    ["kerning", "work", "🔤 Kerning", "🔤", "Good typography is invisible; great kerning makes {W} smile!"],
    ["mockup", "work", "🖼️ Mockup", "🖼️", "Client approved on the FIRST mockup — rare legend status, {W}!"],
    ["wireframe", "work", "📐 Wireframe", "📐", "Clean structure first, jaw-dropping polish second!"],
    ["brand", "work", "◆ Brand DNA", "💎", "A brand isn't just a logo — it's how people feel, {W}!"],
    ["logo", "work", "🔷 Logo Craft", "🔷", "Simple, memorable, timeless — the 3 laws of logo craft!"],
    ["poster", "work", "📰 Poster Art", "📰", "3-second visual hierarchy locked in for {W}!"],
    ["reel", "work", "🎬 Viral Reel", "🎬", "Hook in 1.5s, story in 15s — scroll-stopper unlocked!"],
    ["studio", "work", "🏛️ Studio", "🏛️", "Welcome inside Yeto's Creative Studio, {W}!"],
    // +10 SKILLS (#71–#80)
    ["html", "skills", "🧱 Semantic", "🧱", "Clean HTML5 bones — built to last and load fast!"],
    ["javascript", "skills", "⚡ JS Wizard", "⚡", "Pure vanilla JS + GSAP magic powering YETO-OS!"],
    ["react", "skills", "⚛️ React", "⚛️", "Component-driven thinking unlocked for {W}!"],
    ["python", "skills", "🐍 Python", "🐍", "Automation & AI scripting ready to roll, {W}!"],
    ["git", "skills", "🌿 Git Push", "🌿", "git commit -m 'shipped something awesome for {W}'"],
    ["deploy", "skills", "🌐 Deploy", "🌐", "Zero-downtime edge deploy to yetoaberasturi.com!"],
    ["docker", "skills", "🐳 Container", "🐳", "It works on my machine AND everywhere else, {W}!"],
    ["api", "skills", "🔌 API Sync", "🔌", "200 OK — live Netlify Blobs & serverless edge connected!"],
    ["cloud", "skills", "☁️ Cloud", "☁️", "Global CDN edge speed — instant loads for {W}!"],
    ["ai", "skills", "🤖 AI Craft", "🤖", "Human taste + AI velocity = unstoppable creative leverage!"],
    // +10 ABOUT (#81–#90)
    ["usc", "about", "🎓 Carolinian", "🎓", "Witness to the Word! Proud USC Cebu alumnus (1994–1999)."],
    ["warrior", "about", "🛡️ Warrior", "🛡️", "25+ years of grit, reinvention, and showing up strong!"],
    ["farmer", "about", "🌾 Farmer", "🌾", "Salute to every Filipino farmer feeding the nation!"],
    ["soil", "about", "🪴 Living Soil", "🪴", "Healthy soil grows healthy harvests — the Hosaku way!"],
    ["microbe", "about", "🦠 Microbe", "🦠", "Billions of beneficial microbes working underground!"],
    ["growth", "about", "📈 Growth", "📈", "Compound growth: 1% sharper every single day, {W}!"],
    ["mentor", "about", "🧭 Mentor", "🧭", "Lift others as you climb — Together, We Rise!"],
    ["leader", "about", "🦁 Leader", "🦁", "Leading teams across 5 brands with clarity & heart!"],
    ["grit", "about", "💎 True Grit", "💎", "Through pivots and storms, grit always wins, {W}!"],
    ["legacy", "about", "🕯️ Legacy", "🕯️", "Build work that outlives trends — craft with purpose!"],
    // +10 CONTACT (#91–#100)
    ["hello", "contact", "👋 Warm Hi", "👋", "A huge warm hello from Cebu City to you, {W}!"],
    ["collab", "contact", "🤝 Collab", "🤝", "Great things happen when bold minds team up, {W}!"],
    ["client", "contact", "💼 VIP Client", "💼", "Every client gets executive-level focus & zero fluff!"],
    ["agency", "contact", "🏢 Agency", "🏢", "Full-stack creative + dev power without agency bloat!"],
    ["freelance", "contact", "🦅 Indie Pro", "🦅", "Agile, direct, senior-level execution from day one!"],
    ["cebuano", "contact", "🏝️ Cebuano", "🏝️", "Proud Cebuano craft meeting global digital standards!"],
    ["pinoy", "contact", "🇵🇭 Pinoy Pride", "⭐", "World-class Filipino creativity shining bright, {W}!"],
    ["philippines", "contact", "🌏 PH → World", "🌏", "From Cebu, Philippines to clients around the globe!"],
    ["rise", "contact", "⛰️ We Rise", "⛰️", "AKYAT GROUP — Together, We Rise, {W}!"],
    ["century", "contact", "💯 Egg #100", "💯", "💯 YOU FOUND EGG #100! TRUE YETO-OS CENTURY MASTER, {W}!"],
  ];

  const bonus50Map = new Map();
  bonus50Specs.forEach(([id, tab, label, emoji, msg]) => {
    eggCatalog.push({
      id,
      tab,
      label,
      clue: `[${tab.toUpperCase()}] Type secret word '${id}' in the MS-DOS terminal!`,
    });
    bonus50Map.set(id, { emoji, msg });
  });

  const TOTAL_EGGS = eggCatalog.length;
  const extraEggIds = new Set(eggCatalog.map((e) => e.id));
  extraEggIds.add("flight");
  extraEggIds.add("undo");
  window.hasYetoExtraEgg = (cmd) => extraEggIds.has(cmd);

  const ehDialog = document.getElementById("egg-hunt-dialog");
  const ehTitle = document.getElementById("eh-title");
  const ehName = document.getElementById("eh-visitor-name");
  const ehFill = document.getElementById("eh-progress-fill");
  const ehGrid = document.getElementById("eh-grid");
  const ehClueText = document.getElementById("eh-clue-text");
  let activeEhTab = "all";

  const renderEggBadge = () => {
    if (eggCountEl) eggCountEl.textContent = `${foundEggs.size}/${TOTAL_EGGS}`;
    if (ehTitle) ehTitle.textContent = `SECRET EASTER EGG HUNT // ${foundEggs.size} / ${TOTAL_EGGS} FOUND`;
    if (ehFill) ehFill.style.width = `${Math.round((foundEggs.size / TOTAL_EGGS) * 100)}%`;
    if (ehName) ehName.textContent = window._yetoVisitorName || "Explorer";

    const tabs = ["home", "work", "skills", "about", "contact"];
    const allCnt = document.getElementById("eh-cnt-all");
    if (allCnt) allCnt.textContent = `${foundEggs.size}/${TOTAL_EGGS}`;
    tabs.forEach((t) => {
      const el = document.getElementById(`eh-cnt-${t}`);
      if (!el) return;
      const totalTab = eggCatalog.filter((e) => e.tab === t).length;
      const count = eggCatalog.filter((e) => e.tab === t && foundEggs.has(e.id)).length;
      el.textContent = `${count}/${totalTab}`;
    });

    if (ehGrid) {
      const list = activeEhTab === "all" ? eggCatalog : eggCatalog.filter((e) => e.tab === activeEhTab);
      ehGrid.innerHTML = list
        .map((item, idx) => {
          const ok = foundEggs.has(item.id);
          return `<span class="eh-slot ${ok ? "is-found" : ""}" title="${ok ? "Unlocked!" : "Hidden on " + item.tab.toUpperCase()}">${ok ? item.label : `#${String(idx + 1).padStart(2, "0")} ???`}</span>`;
        })
        .join("");
    }
  };
  const recordEgg = (id) => {
    const isNew = !foundEggs.has(id);
    foundEggs.add(id);
    try { localStorage.setItem("yeto-found-eggs", JSON.stringify([...foundEggs])); } catch { /* ignore */ }
    renderEggBadge();
    if (isNew && foundEggs.size === TOTAL_EGGS) {
      setTimeout(() => showHudToast(`👑 MYTHIC! ${who()} FOUND ALL ${TOTAL_EGGS}/${TOTAL_EGGS} SECRET EASTER EGGS!`), 900);
    }
  };
  renderEggBadge();

  // Wrap first 5 triggers to count toward 20/20
  const wrapEgg = (fnName, id) => {
    const orig = window[fnName];
    if (typeof orig === "function") {
      window[fnName] = (...args) => { recordEgg(id); return orig(...args); };
    }
  };
  wrapEgg("triggerYetoSummitEgg", "summit");
  wrapEgg("triggerYetoArcadeEgg", "arcade");
  wrapEgg("triggerYetoSinulogEgg", "sinulog");
  wrapEgg("triggerYetoPsychEgg", "psych");
  wrapEgg("triggerYetoGodmodeEgg", "godmode");

  const showRandomClue = () => {
    const scope = activeEhTab === "all" ? eggCatalog : eggCatalog.filter((e) => e.tab === activeEhTab);
    const unfound = scope.filter((e) => !foundEggs.has(e.id));
    const pool = unfound.length ? unfound : scope;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (ehClueText) {
      ehClueText.textContent = unfound.length
        ? pick.clue
        : `You found all ${scope.length}/${scope.length} eggs in ${activeEhTab.toUpperCase()}, ${who()}! 👑`;
    }
    playHudBlip(840, 0.045);
  };

  document.querySelectorAll("#eh-tab-bar .eh-tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeEhTab = btn.dataset.ehTab || "all";
      document.querySelectorAll("#eh-tab-bar .eh-tab-btn").forEach((b) => b.classList.toggle("is-active", b === btn));
      renderEggBadge();
      showRandomClue();
    });
  });

  window.showYetoEggVault = () => {
    recordEgg("vault");
    renderEggBadge();
    showRandomClue();
    if (ehDialog && !ehDialog.open) ehDialog.showModal();
  };
  eggBtn?.addEventListener("click", window.showYetoEggVault);
  document.getElementById("eh-close")?.addEventListener("click", () => ehDialog?.close());
  ehDialog?.addEventListener("click", (e) => { if (e.target === ehDialog) ehDialog.close(); });
  document.getElementById("eh-random-clue-btn")?.addEventListener("click", showRandomClue);
  document.getElementById("eh-go-terminal-btn")?.addEventListener("click", () => {
    ehDialog?.close();
    window.navigateYetoView?.("home");
    setTimeout(() => document.getElementById("dos-input")?.focus(), 200);
  });

  const toggleTempAttr = (attr, ms) => {
    document.documentElement.setAttribute(attr, "true");
    setTimeout(() => document.documentElement.removeAttribute(attr), ms);
  };

  // Matrix digital rain helper (#11)
  const launchMatrixRain = (durationMs = 6000) => {
    const c = document.createElement("canvas");
    c.className = "easter-ember-canvas";
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    if (!ctx) { c.remove(); return; }
    const cols = Math.floor(c.width / 18);
    const drops = Array(cols).fill(1);
    const chars = "YETO77AKYAT01CEBU✦";
    const start = performance.now();
    const tick = (now) => {
      ctx.fillStyle = "rgba(2, 6, 18, 0.14)";
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = "#34d399";
      ctx.font = "700 14px monospace";
      drops.forEach((y, i) => {
        const ch = chars[Math.floor(Math.random() * chars.length)];
        ctx.fillText(ch, i * 18, y * 18);
        if (y * 18 > c.height && Math.random() > 0.96) drops[i] = 0;
        drops[i]++;
      });
      if (now - start < durationMs) requestAnimationFrame(tick);
      else c.remove();
    };
    requestAnimationFrame(tick);
  };

  // Emoji rain helper (#15 coffee)
  const launchEmojiRain = (emoji, durationMs = 4800) => {
    const c = document.createElement("canvas");
    c.className = "easter-ember-canvas";
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext("2d");
    if (!ctx) { c.remove(); return; }
    const items = Array.from({ length: 34 }, () => ({
      x: Math.random() * c.width,
      y: -Math.random() * c.height,
      vy: 3 + Math.random() * 4,
      sz: 20 + Math.random() * 16,
    }));
    const start = performance.now();
    const tick = (now) => {
      ctx.clearRect(0, 0, c.width, c.height);
      items.forEach((it) => {
        it.y += it.vy;
        if (it.y > c.height + 40) it.y = -30;
        ctx.font = `${it.sz}px sans-serif`;
        ctx.fillText(emoji, it.x, it.y);
      });
      if (now - start < durationMs) requestAnimationFrame(tick);
      else c.remove();
    };
    requestAnimationFrame(tick);
  };

  // Unified dispatcher for Easter Eggs #6 – #20
  let pianoActive = false;
  const pianoNotes = { a: 261.6, s: 293.7, d: 329.6, f: 349.2, g: 392.0, h: 440.0, j: 493.9, k: 523.3 };
  window.addEventListener("keydown", (e) => {
    if (!pianoActive) return;
    if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
    const freq = pianoNotes[e.key.toLowerCase()];
    if (freq) playHudBlip(freq, 0.14, "triangle");
  });

  window.triggerYetoEggById = (id) => {
    recordEgg(id);
    if (id === "gravity") {
      toggleTempAttr("data-egg-gravity", 7000);
      playHudBlip(420, 0.12, "sine");
      showHudToast(`🌌 ZERO-GRAVITY MODE ACTIVATED FOR ${who()} (7s)!`);
    } else if (id === "crt1999") {
      toggleTempAttr("data-egg-crt", 6000);
      [980, 1420, 740, 1180].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.06, "square"), i * 70));
      showHudToast(`📺 FLASHBACK TO 1999 — YETO'S FIRST YEAR IN CRAFT!`);
    } else if (id === "harvest") {
      launchEmbers(["#facc15", "#fde047", "#34d399", "#bef264"], 5200);
      window.triggerYetoOverdrive?.();
      showHudToast(`🌱 GOLDEN SUPER-HARVEST UNLOCKED! MASTER AGRI-SCIENTIST, ${who()}!`);
    } else if (id === "bless") {
      const vText = document.getElementById("verse-text")?.textContent?.trim() || "Dum Spiro Spero — While I breathe, I hope.";
      const shareStr = `✦ A verse for ${who()} today: ${vText} — via yetoaberasturi.com`;
      navigator.clipboard?.writeText(shareStr).catch(() => {});
      launchEmbers(["#fde047", "#ffffff", "#93c5fd"], 3800);
      playHudBlip(880, 0.1, "sine");
      showHudToast(`✦ BLESSING COPIED FOR ${who()}! "${vText.slice(0, 48)}..."`);
    } else if (id === "matrix") {
      launchMatrixRain(6000);
      playHudBlip(640, 0.08, "sawtooth");
      showHudToast(`🌧️ WELCOME TO THE YETO-OS MATRIX, ${who()}!`);
    } else if (id === "disco") {
      toggleTempAttr("data-egg-disco", 6000);
      [523, 659, 784, 659, 880, 1046].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.08, "square"), i * 90));
      showHudToast(`🪩 DISCO SYNTH RAVE MODE ON, ${who()}!`);
    } else if (id === "xray") {
      toggleTempAttr("data-egg-xray", 6000);
      playHudBlip(920, 0.06, "triangle");
      showHudToast(`🩻 ARCHITECTURAL BLUEPRINT X-RAY ENGAGED (6s)!`);
    } else if (id === "roll") {
      toggleTempAttr("data-egg-roll", 1300);
      playHudBlip(720, 0.09, "sine");
      showHudToast(`🌪️ DO A BARREL ROLL, ${who()}!`);
    } else if (id === "coffee") {
      launchEmojiRain("☕", 4800);
      playHudBlip(820, 0.07, "sine");
      showHudToast(`☕ CEBU COFFEE OVERLOAD FOR ${who()} — LET'S SHIP!`);
    } else if (id === "piano") {
      pianoActive = true;
      playHudBlip(523, 0.1, "triangle");
      showHudToast(`🎵 SYNTH PIANO LIVE (12s)! Press keys A S D F G H J K to jam!`);
      setTimeout(() => { pianoActive = false; }, 12000);
    } else if (id === "hireme") {
      playHudBlip(760, 0.08, "sine");
      showHudToast(`🕵️ YOU ARE GETTING VERY READY TO COLLAB WITH YETO, ${who()}...`);
      setTimeout(() => window.navigateYetoView?.("contact"), 900);
    } else if (id === "fireworks") {
      launchEmbers(["#f43f5e", "#facc15", "#34d399", "#60a5fa", "#c084fc", "#ffffff"], 5500);
      window.triggerYetoOverdrive?.();
      [600, 800, 1000].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.09, "sine"), i * 240));
      showHudToast(`🎆 FIREWORKS FINALE FOR ${who()} — THANKS FOR EXPLORING!`);
    } else if (id === "ghost") {
      toggleTempAttr("data-egg-ghost", 6000);
      playHudBlip(360, 0.12, "sine");
      showHudToast(`🕶️ STEALTH GHOST CLOAK ACTIVE (6s), AGENT ${who()}.`);
    } else if (id === "yeto") {
      launchEmbers(["#facc15", "#34d399", "#60a5fa", "#fb7185"], 5500);
      window.triggerYetoOverdrive?.();
      [523, 659, 784, 1046, 1318].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.1, "triangle"), i * 85));
      showHudToast(`👑 YETO INNER CIRCLE UNLOCKED FOR ${who()}! DUM SPIRO SPERO.`);
    } else if (id === "neon") {
      toggleTempAttr("data-egg-neon", 6000);
      playHudBlip(980, 0.08, "sawtooth");
      showHudToast(`⚡ CYBER NEON OVERDRIVE ENGAGED FOR ${who()} (6s)!`);
    } else if (id === "flip") {
      toggleTempAttr("data-egg-flip", 5000);
      playHudBlip(380, 0.12, "sine");
      showHudToast(`🙃 WELCOME TO THE UPSIDE DOWN, ${who()} (5s)!`);
    } else if (id === "shake") {
      toggleTempAttr("data-egg-shake", 2000);
      [140, 110, 130, 95].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.09, "sawtooth"), i * 120));
      showHudToast(`🌋 CEBU QUAKE SHAKE! HANG ON, ${who()}!`);
    } else if (id === "snow") {
      launchEmojiRain("❄️", 5800);
      playHudBlip(880, 0.09, "sine");
      showHudToast(`❄️ FIRST SNOW IN CEBU CITY — JUST FOR ${who()}!`);
    } else if (id === "stars") {
      launchEmojiRain("🌠", 5200);
      playHudBlip(1020, 0.09, "triangle");
      showHudToast(`🌠 MAKE A WISH, ${who()} — METEOR SHOWER OVERHEAD!`);
    } else if (id === "sepia") {
      toggleTempAttr("data-egg-sepia", 6000);
      playHudBlip(520, 0.08, "triangle");
      showHudToast(`🎞️ 1970s VINTAGE CINEMA MODE ACTIVE (6s)!`);
    } else if (id === "invert") {
      toggleTempAttr("data-egg-invert", 5000);
      playHudBlip(760, 0.07, "square");
      showHudToast(`🌓 GRAPHIC EDITOR NEGATIVE DARKROOM MODE (5s)!`);
    } else if (id === "zoom") {
      toggleTempAttr("data-egg-zoom", 4200);
      playHudBlip(680, 0.09, "sine");
      showHudToast(`🔭 HYPER-ZOOM PULSE ENGAGED, ${who()}!`);
    } else if (id === "hearts") {
      launchEmojiRain("💖", 5000);
      playHudBlip(920, 0.08, "sine");
      showHudToast(`💖 SENDING GRATITUDE & GOOD VIBES TO ${who()}!`);
    } else if (id === "confetti") {
      window.triggerYetoOverdrive?.();
      setTimeout(() => window.triggerYetoOverdrive?.(), 450);
      showHudToast(`🎊 MEGA PARTY CONFETTI DROPPED FOR ${who()}!`);
    } else if (id === "cebu") {
      launchEmbers(["#38bdf8", "#facc15", "#34d399"], 4800);
      playHudBlip(840, 0.08, "triangle");
      showHudToast(`🏝️ MAAYONG ADLAW FROM THE QUEEN CITY OF THE SOUTH, ${who()}!`);
    } else if (id === "lechon") {
      launchEmojiRain("🍖", 4800);
      playHudBlip(740, 0.08, "sine");
      showHudToast(`🍖 CRISPY CEBU LECHON UNLOCKED FOR ${who()}! KAON TA!`);
    } else if (id === "mango") {
      launchEmojiRain("🥭", 4800);
      playHudBlip(880, 0.07, "sine");
      showHudToast(`🥭 SWEETEST CEBU DRIED MANGOES DELIVERED TO ${who()}!`);
    } else if (id === "puso") {
      launchEmojiRain("🍙", 4200);
      playHudBlip(780, 0.07, "triangle");
      showHudToast(`🍙 PUSO (HANGING RICE) ENERGY +100 FOR ${who()}!`);
    } else if (id === "salamat") {
      launchEmbers(["#fde047", "#34d399", "#ffffff"], 4200);
      playHudBlip(860, 0.09, "sine");
      showHudToast(`🙏 DAGHANG SALAMAT FOR VISITING YETO-OS, ${who()}!`);
    } else if (id === "kape") {
      launchEmojiRain("☕", 4200);
      [523, 659, 784].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.08, "sine"), i * 90));
      showHudToast(`☕ KAPE TA, ${who()}! GREAT IDEAS START WITH GOOD COFFEE.`);
    } else if (id === "lodi") {
      launchEmojiRain("🔥", 4500);
      playHudBlip(960, 0.08, "square");
      showHudToast(`🔥 PETMALU! IKAW ANG TUNAY NA LODI, ${who()}!`);
    } else if (id === "bisaya") {
      playHudBlip(820, 0.08, "triangle");
      showHudToast(`💬 KUMUSTA KA, ${who()}? MAAYONG PAG-ABOT SA YETO-OS!`);
    } else if (id === "handyplay") {
      launchEmbers(["#60a5fa", "#34d399", "#ffffff"], 4200);
      window.navigateYetoView?.("work");
      showHudToast(`📱 HANDYPLAY THERAPY — BUILT WITH JAVA, UX & HEART!`);
    } else if (id === "hesreal") {
      launchEmbers(["#60a5fa", "#f43f5e", "#facc15"], 4200);
      showHudToast(`🏢 5-BRAND SALUTE: HESREAL · A-PLUS · ROCKMASTER · PUMP N' GO · SPACEDEPOT!`);
    } else if (id === "sap" || id === "flight") {
      recordEgg("sap");
      launchEmojiRain("✈️", 4800);
      playHudBlip(720, 0.09, "sine");
      showHudToast(`✈️ MCIA CEBU AIRPORT SAP S/4HANA — CLEARED FOR TAKEOFF, ${who()}!`);
    } else if (id === "photoshop" || id === "undo") {
      recordEgg("photoshop");
      playHudBlip(640, 0.07, "triangle");
      showHudToast(`🎨 CTRL+Z PRESSED! NO MISTAKES, ${who()} — ONLY HAPPY LAYERS!`);
    } else if (id === "css") {
      playHudBlip(880, 0.07, "sine");
      showHudToast(`💻 CENTERING DIVS SINCE 1999 — 100% ALIGNED FOR ${who()}!`);
    } else if (id === "bug") {
      launchEmojiRain("🐛", 3800);
      playHudBlip(560, 0.07, "square");
      showHudToast(`🐛 NOT A BUG, ${who()} — IT'S AN UNDOCUMENTED FEATURE!`);
    } else if (id === "pixel") {
      [523, 659, 784, 659, 880, 784, 1046, 1318].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.08, "square"), i * 85));
      showHudToast(`👾 8-BIT ARCADE CHIPTUNE PLAYING FOR ${who()}!`);
    } else if (id === "hope") {
      launchEmojiRain("🕊️", 5200);
      playHudBlip(660, 0.12, "sine");
      showHudToast(`🕊️ DUM SPIRO SPERO — WHILE I BREATHE, I HOPE. CARRY HOPE TODAY, ${who()}.`);
    } else if (id === "amen") {
      launchEmbers(["#fde047", "#ffffff", "#bfdbfe"], 4500);
      [440, 554, 659, 880].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.12, "sine"), i * 110));
      showHudToast(`✨ GRACE, PEACE & FAVOR TO YOU TODAY, ${who()}!`);
    } else if (id === "fortune") {
      const fortunes = [
        "Your next bold project will open unexpected doors.",
        "Good design makes people pause; great design makes them trust.",
        "A meaningful collaboration is closer than you think.",
        "Keep climbing — the view from the summit is worth it. (AKYAT ↗)",
        "Courage + Craft beats perfection every single time.",
        "Someone is about to be seriously impressed by your work.",
      ];
      const f = fortunes[Math.floor(Math.random() * fortunes.length)];
      playHudBlip(900, 0.07, "triangle");
      showHudToast(`🥠 FORTUNE FOR ${who()}: "${f}"`);
    } else if (id === "vip") {
      document.getElementById("hvb-pass-btn")?.click();
      showHudToast(`💎 VIP STUDIO PASS SUMMONED FOR ${who()}!`);
    } else if (id === "legend") {
      launchEmbers(["#facc15", "#f43f5e", "#34d399", "#60a5fa", "#c084fc"], 6000);
      window.triggerYetoOverdrive?.();
      [523, 659, 784, 1046, 1318, 1568].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.1, "triangle"), i * 80));
      showHudToast(`🏆 ALL HAIL ${who()} — YETO-OS LEGEND!`);
    } else if (bonus50Map.has(id)) {
      const spec = bonus50Map.get(id);
      launchEmojiRain(spec.emoji, 4200);
      playHudBlip(760 + (id.charCodeAt(0) % 12) * 28, 0.075, "triangle");
      if (id === "century") window.triggerYetoOverdrive?.();
      showHudToast(`${spec.emoji} ${spec.msg.replace(/\{W\}/g, who())}`);
    }
  };

  // Secret UI Triggers for #6 – #20
  // #6 Double-click DUM SPIRO SPERO marquee -> Zero-Gravity
  document.querySelector(".motto-marquee-wrap")?.addEventListener("dblclick", () => window.triggerYetoEggById("gravity"));

  // #7 Triple-click footer copyright year -> 1999 CRT Flashback
  let yrClicks = 0; let yrT = null;
  document.querySelector(".footer-copy")?.addEventListener("click", () => {
    yrClicks++; clearTimeout(yrT); yrT = setTimeout(() => { yrClicks = 0; }, 1800);
    if (yrClicks >= 3) { yrClicks = 0; window.triggerYetoEggById("crt1999"); }
  });

  // #8 10 clicks on Hosaku "+ Inoculate Soil" -> Golden Harvest
  let inocClicks = 0;
  document.getElementById("hosaku-inoculate-btn")?.addEventListener("click", () => {
    inocClicks++;
    if (inocClicks === 10) window.triggerYetoEggById("harvest");
  });

  // #9 Triple-click Bible verse pill -> Blessing Card Copy
  let vClicks = 0; let vT = null;
  document.querySelector(".nav-verse-pill")?.addEventListener("click", () => {
    vClicks++; clearTimeout(vT); vT = setTimeout(() => { vClicks = 0; }, 1800);
    if (vClicks >= 3) { vClicks = 0; window.triggerYetoEggById("bless"); }
  });

  // #12 5 clicks on SFX Audio toggle -> Disco Synth Rave
  let sfxClicks = 0; let sfxT = null;
  document.getElementById("sfx-toggle")?.addEventListener("click", () => {
    sfxClicks++; clearTimeout(sfxT); sfxT = setTimeout(() => { sfxClicks = 0; }, 2200);
    if (sfxClicks >= 5) { sfxClicks = 0; window.triggerYetoEggById("disco"); }
  });

  // #15 5 clicks on Coffee reaction -> Unlimited Cebu Coffee Rain
  let cofClicks = 0; let cofT = null;
  document.querySelector('.hvb-react-btn[data-react="coffee"]')?.addEventListener("click", () => {
    cofClicks++; clearTimeout(cofT); cofT = setTimeout(() => { cofClicks = 0; }, 2600);
    if (cofClicks >= 5) { cofClicks = 0; window.triggerYetoEggById("coffee"); }
  });

  // #18 5 clicks on navbar brand text -> Fireworks Finale
  let navClicks = 0; let navT = null;
  document.querySelector(".brand-wordmark")?.addEventListener("click", () => {
    navClicks++; clearTimeout(navT); navT = setTimeout(() => { navClicks = 0; }, 2200);
    if (navClicks >= 5) { navClicks = 0; window.triggerYetoEggById("fireworks"); }
  });

  // #11 Shift+M -> Matrix | #13 Shift+X -> X-Ray | #6 Shift+G -> Zero-G | #14 Shift+R -> Roll | #18 Shift+F -> Fireworks | #24 Shift+S -> Cebu Snow
  window.addEventListener("keydown", (e) => {
    if (["INPUT", "TEXTAREA"].includes(document.activeElement?.tagName)) return;
    if (!e.shiftKey) return;
    const k = e.key.toLowerCase();
    if (k === "m") window.triggerYetoEggById("matrix");
    else if (k === "x") window.triggerYetoEggById("xray");
    else if (k === "g") window.triggerYetoEggById("gravity");
    else if (k === "r") window.triggerYetoEggById("roll");
    else if (k === "f") window.triggerYetoEggById("fireworks");
    else if (k === "s") window.triggerYetoEggById("snow");
  });

  // Per-Tab Interactive UI Triggers (10 clickable/discoverable eggs on EVERY tab!)
  const bindMultiClick = (selector, count, eggId) => {
    let n = 0; let t = null;
    document.querySelector(selector)?.addEventListener("click", () => {
      n++; clearTimeout(t); t = setTimeout(() => { n = 0; }, 2400);
      if (n >= count) { n = 0; window.triggerYetoEggById(eggId); }
    });
  };
  const bindDblClick = (selector, eggId) => {
    document.querySelector(selector)?.addEventListener("dblclick", () => window.triggerYetoEggById(eggId));
  };

  // WORK Tab (10 Eggs)
  bindMultiClick(".hp-showcase-title, .featured-title", 3, "handyplay");
  bindMultiClick("#work-title", 5, "hesreal");
  bindMultiClick(".color-lab-head, #brand-color-lab h3", 3, "photoshop");
  bindMultiClick("#compare-raw-btn", 3, "invert");
  bindMultiClick("#open-gallery-btn", 3, "sepia");
  bindDblClick("#work .hud-eyebrow", "neon");
  bindMultiClick("#facecard-grid", 5, "stars");
  bindDblClick(".hp-ide-panel, .ide-code-window", "zoom");
  bindMultiClick(".split-handle, .hp-split-divider", 3, "bug");
  bindMultiClick('.filter-btn[data-filter="all"]', 5, "pixel");

  // SKILLS Tab (10 Eggs)
  bindMultiClick("#services-title", 5, "css");
  bindDblClick("#services .hud-eyebrow", "matrix");
  bindMultiClick(".skill-gauge-wrap, .mastery-gauge", 3, "xray");
  bindMultiClick("#revolver-next", 5, "roll");
  bindMultiClick('.chev-step[data-step="0"]', 5, "piano");
  bindMultiClick('.chev-step[data-step="1"]', 5, "flip");
  bindMultiClick('.chev-step[data-step="2"]', 5, "shake");
  bindMultiClick('.chev-step[data-step="3"]', 5, "confetti");
  bindDblClick("#loadout-dock", "ghost");
  bindMultiClick("#lc-sab-progress", 3, "lodi");

  // ABOUT Tab (10 Eggs: psych, godmode, harvest already bound above + 7 more!)
  bindMultiClick("#cebu-clock", 5, "cebu");
  bindDblClick(".panel-exp .panel-heading", "sap");
  bindDblClick(".editorial-portrait-card", "hope");
  bindMultiClick("#about-title", 5, "lechon");
  bindMultiClick('.about-subtab[data-about-tab="profile"]', 5, "mango");
  bindMultiClick('.about-subtab[data-about-tab="experience"]', 5, "puso");
  bindMultiClick('.about-subtab[data-about-tab="hosaku"]', 5, "bisaya");

  // CONTACT Tab (10 Eggs)
  bindMultiClick("#contact-title", 5, "salamat");
  bindMultiClick("#contact-globe-canvas", 5, "snow");
  bindMultiClick(".vl-score-num", 3, "hearts");
  bindMultiClick("#tz-overlap-card", 3, "kape");
  bindDblClick(".vl-guestbook-col .vl-head", "hireme");
  bindDblClick(".avail-slots-strip", "amen");
  bindMultiClick(".uplink-hud-bar", 3, "fortune");
  bindMultiClick("#vl-open-pass", 1, "vip");
  bindMultiClick(".tel-box-wide", 3, "yeto");
  bindMultiClick("#contact .hud-eyebrow", 5, "legend");
}


/* ==========================================================================
   PERFORMANCE & POLISH 10-PACK (ASYNC IMG, CMD HISTORY/TAB, FOCUS, SHARE, TURBO)
   ========================================================================== */

function initPerformanceAndPolish10() {
  // #5 Async Image Decoding for all secondary images (prevents main-thread decode jank)
  document.querySelectorAll("img").forEach((img) => {
    if (!img.hasAttribute("decoding")) img.decoding = "async";
  });

  // #6 Real cmd.exe Command History (Up/Down Arrows) + Tab Autocomplete
  const dosForm = document.getElementById("dos-form");
  const dosInput = document.getElementById("dos-input");
  const dosScreen = document.getElementById("dos-screen");

  const cmdHistory = [];
  let histIdx = -1;
  const autoCompleteList = [
    "cmds", "list100", "help", "clear", "work", "skills", "about", "contact", "home",
    "battle", "hangman", "slots", "guess", "trivia", "rps rock", "rps paper", "rps scissors",
    "8ball", "coin", "dice", "joke", "riddle", "answer", "fact", "story", "ascii", "music",
    "hack", "countdown", "calc ", "timer 5", "pick ", "color", "password", "morse ", "binary ", "reverse ",
    "eggs", "arcade", "akyat", "sinulog", "psych", "godmode", "matrix", "piano", "snow", "vip", "who are you?",
  ];

  dosForm?.addEventListener("submit", () => {
    const val = (dosInput?.value || "").trim();
    if (val && cmdHistory[cmdHistory.length - 1] !== val) {
      cmdHistory.push(val);
      if (cmdHistory.length > 40) cmdHistory.shift();
    }
    histIdx = cmdHistory.length;
    setTimeout(() => {
      if (dosScreen) dosScreen.scrollTop = dosScreen.scrollHeight;
    }, 40);
  });

  dosInput?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowUp") {
      if (!cmdHistory.length) return;
      e.preventDefault();
      histIdx = Math.max(0, histIdx - 1);
      dosInput.value = cmdHistory[histIdx] || "";
    } else if (e.key === "ArrowDown") {
      if (!cmdHistory.length) return;
      e.preventDefault();
      histIdx = Math.min(cmdHistory.length, histIdx + 1);
      dosInput.value = cmdHistory[histIdx] || "";
    } else if (e.key === "Tab") {
      const prefix = dosInput.value.trim().toLowerCase();
      if (!prefix) return;
      const match = autoCompleteList.find((c) => c.startsWith(prefix) && c !== prefix);
      if (match) {
        e.preventDefault();
        dosInput.value = match;
        playHudBlip(840, 0.03);
      }
    }
  });

  // #7 Click-Anywhere-to-Focus inside the Black Windows Command Prompt Screen
  dosScreen?.addEventListener("click", () => {
    const sel = window.getSelection?.()?.toString();
    if (sel && sel.length > 0) return;
    dosInput?.focus();
  });

  // #8 1-Click Share My 100-Egg Score Viral Challenge Button
  document.getElementById("eh-share-score-btn")?.addEventListener("click", async () => {
    let found = 0;
    try {
      const saved = JSON.parse(localStorage.getItem("yeto-found-eggs") || "[]");
      if (Array.isArray(saved)) found = saved.length;
    } catch { /* ignore */ }
    const shareText = `🥚 I found ${found}/100 hidden Easter eggs on Yeto Aberasturi's interactive Game-OS portfolio! Can you beat my score? https://yetoaberasturi.com`;
    playHudBlip(900, 0.06, "sine");
    if (navigator.share) {
      try {
        await navigator.share({
          title: "YETO-OS // 100 Easter Egg Hunt",
          text: shareText,
          url: "https://yetoaberasturi.com",
        });
        return;
      } catch { /* user cancelled or unsupported -> fallback to clipboard */ }
    }
    navigator.clipboard?.writeText(shareText).catch(() => {});
    showHudToast(`📤 CHALLENGE COPIED (${found}/100 EGGS) — SHARE IT WITH A FRIEND!`);
  });

  // #9 Turbo / Low-FX Performance Mode Toggle (persisted in localStorage)
  const turboBtn = document.getElementById("settings-turbo-btn");
  const applyTurbo = (enabled, announce = false) => {
    if (enabled) document.documentElement.setAttribute("data-turbo", "true");
    else document.documentElement.removeAttribute("data-turbo");
    try { localStorage.setItem("yeto-turbo-mode", enabled ? "1" : "0"); } catch { /* ignore */ }
    if (turboBtn) {
      turboBtn.textContent = enabled ? "⚡ Turbo Mode: ON" : "⚡ Turbo Mode: OFF";
      turboBtn.classList.toggle("is-active", enabled);
    }
    if (announce) {
      playHudBlip(enabled ? 940 : 680, 0.05);
      showHudToast(enabled ? "⚡ TURBO LOW-FX MODE ON — MAXIMUM 60FPS SPEED!" : "✨ FULL VISUAL FX RESTORED!");
    }
  };
  let savedTurbo = false;
  try { savedTurbo = localStorage.getItem("yeto-turbo-mode") === "1"; } catch { /* ignore */ }
  applyTurbo(savedTurbo, false);
  turboBtn?.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-turbo") !== "true";
    applyTurbo(next, true);
  });
}


/* ==========================================================================
   WEB AUDIO SOUND & MUSIC ENGINE (4-ACT INTRO SCORE, 3-CH JUKEBOX, FOLEY SFX)
   ========================================================================== */

function initAudioAndMusicEngine() {
  const ensureCtx = () => {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
    return audioCtx;
  };

  // Pointer-tracking glass sheen on Player 2 Identity Card
  const idCard = document.querySelector(".p2-identity-card");
  idCard?.addEventListener("pointermove", (e) => {
    const r = idCard.getBoundingClientRect();
    idCard.style.setProperty("--p2-mx", `${((e.clientX - r.left) / r.width) * 100}%`);
    idCard.style.setProperty("--p2-my", `${((e.clientY - r.top) / r.height) * 100}%`);
  }, { passive: true });

  // Short white-noise buffer for realistic mechanical switch clicks & soft hi-hats
  let noiseBuf = null;
  const getNoiseBuf = (ctx) => {
    if (noiseBuf) return noiseBuf;
    const len = Math.floor(ctx.sampleRate * 0.045);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.25));
    return noiseBuf;
  };

  // 1) Studio Mechanical "Thock" Keycap Synthesizer (noise transient + body thock)
  const playMechKey = () => {
    if (!sfxEnabled || masterVolume <= 0.01) return;
    try {
      const ctx = ensureCtx();
      const now = ctx.currentTime;
      const vol = masterVolume;

      // Crisp switch transient
      const noise = ctx.createBufferSource();
      noise.buffer = getNoiseBuf(ctx);
      const bp = ctx.createBiquadFilter();
      bp.type = "bandpass";
      bp.frequency.setValueAtTime(1900 + Math.random() * 500, now);
      const ng = ctx.createGain();
      ng.gain.setValueAtTime(0.06 * vol, now);
      ng.gain.exponentialRampToValueAtTime(0.0008, now + 0.022);
      noise.connect(bp);
      bp.connect(ng);
      ng.connect(ctx.destination);
      noise.start(now);

      // Deep PBT keycap body thock
      const body = ctx.createOscillator();
      const bg = ctx.createGain();
      body.type = "sine";
      body.frequency.setValueAtTime(220 + Math.random() * 45, now);
      body.frequency.exponentialRampToValueAtTime(95, now + 0.032);
      bg.gain.setValueAtTime(0.065 * vol, now);
      bg.gain.exponentialRampToValueAtTime(0.0008, now + 0.035);
      body.connect(bg);
      bg.connect(ctx.destination);
      body.start(now);
      body.stop(now + 0.04);
    } catch { /* ignore */ }
  };

  document.getElementById("dos-input")?.addEventListener("keydown", (e) => {
    if (e.key.length === 1 || e.key === "Backspace" || e.key === "Enter") playMechKey();
  });
  document.querySelector(".brand-mark")?.addEventListener("click", playMechKey);
  document.querySelector(".akyat-footer-lockup")?.addEventListener("click", playMechKey);

  // 2) Silky Glass-Air Tab-Switch Whoosh Foley
  window.playYetoTabWhoosh = () => {
    if (!sfxEnabled || masterVolume <= 0.01) return;
    try {
      const ctx = ensureCtx();
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const filt = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(320, now);
      osc.frequency.exponentialRampToValueAtTime(740, now + 0.11);
      filt.type = "lowpass";
      filt.frequency.setValueAtTime(950, now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.linearRampToValueAtTime(0.032 * masterVolume, now + 0.025);
      gain.gain.exponentialRampToValueAtTime(0.0008, now + 0.13);
      osc.connect(filt);
      filt.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.14);
    } catch { /* ignore */ }
  };

  // 3) Overhauled 4-Act Cinematic Opening Score (Warm Pad Swell + Keycap Thocks + Major-9 Bloom)
  let introScorePlayed = false;
  const playIntroScore = () => {
    if (introScorePlayed) return;
    introScorePlayed = true;
    try {
      const ctx = ensureCtx();
      const now = ctx.currentTime;
      const vol = Math.max(0.18, masterVolume);

      // Act 1: Lush Filtered Warm Pad Swell
      [146.8, 220.0, 293.7].forEach((f) => {
        const o = ctx.createOscillator();
        const fl = ctx.createBiquadFilter();
        const g = ctx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(f * 0.96, now);
        o.frequency.exponentialRampToValueAtTime(f, now + 2.6);
        fl.type = "lowpass";
        fl.frequency.setValueAtTime(280, now);
        fl.frequency.exponentialRampToValueAtTime(1400, now + 2.6);
        g.gain.setValueAtTime(0.0008, now);
        g.gain.linearRampToValueAtTime(0.032 * vol, now + 2.2);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 3.2);
        o.connect(fl); fl.connect(g); g.connect(ctx.destination);
        o.start(now); o.stop(now + 3.25);
      });

      // Act 2: 6 Glass-Mechanical Keycap Lock-In Impacts
      [3.05, 3.22, 3.39, 3.56, 3.74, 3.94].forEach((off, idx) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(520 + idx * 90, now + off);
        o.frequency.exponentialRampToValueAtTime(180, now + off + 0.06);
        g.gain.setValueAtTime(0.07 * vol, now + off);
        g.gain.exponentialRampToValueAtTime(0.0008, now + off + 0.07);
        o.connect(g); g.connect(ctx.destination);
        o.start(now + off); o.stop(now + off + 0.08);
      });

      // Act 3: Deep Warm Sub-Drop + Lush Dmaj9 Harmonic Bloom
      const chord = [73.4, 146.8, 220.0, 277.2, 329.6, 370.0];
      chord.forEach((f, i) => {
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = i < 2 ? "sine" : "triangle";
        o.frequency.setValueAtTime(f, now + 4.25);
        g.gain.setValueAtTime(0.0008, now + 4.25);
        g.gain.linearRampToValueAtTime((i === 0 ? 0.075 : 0.022) * vol, now + 4.9);
        g.gain.exponentialRampToValueAtTime(0.0008, now + 9.4);
        o.connect(g); g.connect(ctx.destination);
        o.start(now + 4.25); o.stop(now + 9.5);
      });

      // Act 4: Pentatonic Crystal Harp Flourish into Deck
      [587.3, 659.3, 740.0, 880.0, 1174.7].forEach((f, i) => {
        const t = now + 9.55 + i * 0.14;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(f, t);
        g.gain.setValueAtTime(0.04 * vol, t);
        g.gain.exponentialRampToValueAtTime(0.0008, t + 0.7);
        o.connect(g); g.connect(ctx.destination);
        o.start(t); o.stop(t + 0.75);
      });
    } catch { /* ignore */ }
  };

  const splashSoundBtn = document.getElementById("splash-sound-btn");
  const splashSoundLabel = document.getElementById("splash-sound-label");
  const splashEl = document.getElementById("opening-splash");

  const activateSplashAudio = (ev) => {
    if (ev && ev.target.closest("#splash-skip")) return;
    sfxEnabled = true;
    const sfxBtn = document.getElementById("sfx-toggle");
    if (sfxBtn) {
      sfxBtn.classList.add("is-on");
      sfxBtn.setAttribute("aria-pressed", "true");
    }
    if (splashSoundBtn) splashSoundBtn.classList.add("is-playing");
    if (splashSoundLabel) splashSoundLabel.textContent = "♪ INTRO SCORE LIVE";
    playIntroScore();
  };

  splashSoundBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    activateSplashAudio(e);
  });
  splashEl?.addEventListener("click", activateSplashAudio, { once: true });

  if (splashEl && audioCtx && audioCtx.state === "running") {
    activateSplashAudio();
  }

  // 4) Overhauled 3-Channel Multi-Layered Music Jukebox
  let musicTimer = null;
  let activeTrack = "off";
  let musicStep = 0;

  const stopMusic = () => {
    if (musicTimer) {
      clearInterval(musicTimer);
      musicTimer = null;
    }
  };

  const playVoice = (freq, dur, type, amp, cutoff = 1100, delay = 0) => {
    if (masterVolume <= 0.01) return;
    try {
      const ctx = ensureCtx();
      const t = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const filt = ctx.createBiquadFilter();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, t);
      filt.type = "lowpass";
      filt.frequency.setValueAtTime(cutoff, t);
      gain.gain.setValueAtTime(0.0008, t);
      gain.gain.linearRampToValueAtTime(amp * masterVolume, t + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.0008, t + dur);
      osc.connect(filt); filt.connect(gain); gain.connect(ctx.destination);
      osc.start(t); osc.stop(t + dur + 0.06);
    } catch { /* ignore */ }
  };

  const playSoftHat = (delay = 0) => {
    if (masterVolume <= 0.01) return;
    try {
      const ctx = ensureCtx();
      const t = ctx.currentTime + delay;
      const n = ctx.createBufferSource();
      n.buffer = getNoiseBuf(ctx);
      const hp = ctx.createBiquadFilter();
      hp.type = "highpass";
      hp.frequency.setValueAtTime(6500, t);
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.018 * masterVolume, t);
      g.gain.exponentialRampToValueAtTime(0.0008, t + 0.03);
      n.connect(hp); hp.connect(g); g.connect(ctx.destination);
      n.start(t);
    } catch { /* ignore */ }
  };

  const setMusicTrack = (track, announce = true) => {
    stopMusic();
    activeTrack = ["lofi", "synth", "zen"].includes(track) ? track : "off";
    musicStep = 0;

    document.querySelectorAll("#settings-music-pills .set-pill").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.music === activeTrack);
    });

    if (activeTrack === "off") {
      if (announce) showHudToast("🔇 BACKGROUND MUSIC MUTED");
      return;
    }

    sfxEnabled = true;
    const playStep = () => {
      if (document.hidden || activeTrack === "off") return;
      if (activeTrack === "lofi") {
        // Midnight Cebu Lo-Fi: Fmaj9 -> Em7 -> Dm9 -> Cmaj9 + walking bass + soft melody pluck
        const chords = [
          { bass: 87.3, notes: [174.6, 220.0, 261.6, 329.6, 392.0], top: 523.3 },
          { bass: 82.4, notes: [164.8, 196.0, 246.9, 293.7, 392.0], top: 493.9 },
          { bass: 73.4, notes: [146.8, 174.6, 220.0, 261.6, 329.6], top: 440.0 },
          { bass: 65.4, notes: [130.8, 164.8, 196.0, 246.9, 293.7], top: 392.0 },
        ];
        const bar = chords[musicStep % chords.length];
        playVoice(bar.bass, 1.9, "sine", 0.042, 320, 0);
        bar.notes.forEach((f, i) => playVoice(f, 1.85, "sine", 0.015, 900, i * 0.05));
        playVoice(bar.top, 0.7, "triangle", 0.016, 1300, 0.75);
        playSoftHat(0.5);
        playSoftHat(1.5);
      } else if (activeTrack === "synth") {
        // Neon Tokyo Synthwave: driving octave bass + lush lead + crisp pulse
        const roots = [110, 110, 87.3, 87.3, 98, 98, 130.8, 123.5];
        const leads = [440, 523.3, 659.3, 523.3, 392, 493.9, 587.3, 659.3];
        const r = roots[musicStep % roots.length];
        playVoice(r, 0.42, "sawtooth", 0.02, 520, 0);
        playVoice(r * 2, 0.22, "triangle", 0.014, 780, 0.22);
        playVoice(leads[musicStep % leads.length], 0.36, "triangle", 0.015, 1600, 0.1);
        playSoftHat(0.22);
      } else if (activeTrack === "zen") {
        // Ambient Ethereal: deep cosmic pad + pentatonic crystal wind-chime
        const pads = [
          [146.8, 220.0, 293.7, 370.0],
          [164.8, 246.9, 329.6, 392.0],
          [130.8, 196.0, 261.6, 329.6],
        ];
        const bells = [587.3, 740.0, 880.0, 1174.7, 1318.5];
        const p = pads[musicStep % pads.length];
        p.forEach((f) => playVoice(f, 3.1, "sine", 0.015, 760, 0));
        const bell = bells[Math.floor(Math.random() * bells.length)];
        playVoice(bell, 1.4, "sine", 0.014, 2400, 1.1);
      }
      musicStep++;
    };

    const intervalMs = activeTrack === "synth" ? 460 : activeTrack === "lofi" ? 2100 : 3200;
    playStep();
    musicTimer = setInterval(playStep, intervalMs);
    if (announce) {
      const names = { lofi: "🌙 MIDNIGHT CEBU LO-FI", synth: "⚡ NEON TOKYO SYNTHWAVE", zen: "🌿 AMBIENT ETHEREAL" };
      showHudToast(`🎧 NOW PLAYING: ${names[activeTrack]}`);
    }
  };

  document.querySelectorAll("#settings-music-pills .set-pill").forEach((btn) => {
    btn.addEventListener("click", () => setMusicTrack(btn.dataset.music, true));
  });

  // 5) Master Volume Slider (0–100%)
  const volSlider = document.getElementById("settings-vol-slider");
  const volVal = document.getElementById("settings-vol-val");
  if (volSlider) {
    volSlider.value = String(Math.round(masterVolume * 100));
    if (volVal) volVal.textContent = `${volSlider.value}%`;
    volSlider.addEventListener("input", () => {
      const pct = Number(volSlider.value) || 0;
      masterVolume = pct / 100;
      if (volVal) volVal.textContent = `${pct}%`;
      try { localStorage.setItem("yeto-master-vol", String(masterVolume)); } catch { /* ignore */ }
    });
  }
}


/* ==========================================================================
   FINAL 10-FEATURE STUDIO EXPANSION (LEADERBOARD, REACTIONS, PLAYGROUND,
   BEFORE/AFTER, BUDGET TIER, PWA, REGION PING, VOICE TOUR, PDF RESUME, LIGHT)
   ========================================================================== */

function initStudioExpansion10() {
  const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);

  // #1 Global Leaderboard + #6 Real-Time Global Reaction Counters (Netlify Blobs!)
  const lbListEl = document.getElementById("arcade-lb-list");
  const renderStats = (data) => {
    if (!data) return;
    if (data.reactions) {
      ["fire", "respect", "collab", "coffee"].forEach((k) => {
        const el = document.getElementById(`react-cnt-${k}`);
        const n = Number(data.reactions[k] || 0);
        if (el) el.textContent = n > 0 ? String(n) : "";
      });
    }
    if (lbListEl && Array.isArray(data.leaderboard)) {
      if (!data.leaderboard.length) {
        lbListEl.textContent = "Play & score to claim #1 on the live global board!";
      } else {
        lbListEl.innerHTML = data.leaderboard
          .map((row, idx) => `<span class="lb-pill">#${idx + 1} ${row.name} · ${row.score} ${row.mode}</span>`)
          .join("");
      }
    }
  };

  if (!isLocal) {
    fetch("/.netlify/functions/community-stats", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d && d.ok) renderStats(d); })
      .catch(() => {});
  }

  document.querySelectorAll(".hvb-react-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.react;
      if (!key) return;
      const cntEl = document.getElementById(`react-cnt-${key}`);
      if (cntEl) cntEl.textContent = String((Number(cntEl.textContent) || 0) + 1);
      if (!isLocal) {
        fetch("/.netlify/functions/community-stats", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ type: "react", key }),
        })
          .then((r) => (r.ok ? r.json() : null))
          .then((d) => { if (d && d.ok) renderStats(d); })
          .catch(() => {});
      }
    });
  });

  window.submitYetoGlobalScore = (name, mode, score) => {
    if (isLocal) return;
    fetch("/.netlify/functions/community-stats", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "score", name, mode, score }),
    })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => { if (d && d.ok) renderStats(d); })
      .catch(() => {});
  };

  // #2 Live "Your Brand" Playground (Work)
  const pgIn = document.getElementById("pg-brand-input");
  const pgSel = document.getElementById("pg-style-select");
  const pgPrev = document.getElementById("pg-preview");
  const pgWord = document.getElementById("pg-word");
  const pgSub = document.getElementById("pg-sub");
  const styleSubs = {
    cyber: "High-Tech Identity · Dark UI · Kinetic Motion",
    luxury: "Executive Editorial · Gold Accents · Timeless Type",
    eco: "Science-Led Agri-Biotech · Organic Trust · Clean Visuals",
    kinetic: "AKYAT Coral Energy · Bold Campaigns · Multi-Sector",
  };
  const syncPg = () => {
    const style = pgSel?.value || "cyber";
    const name = (pgIn?.value || "").trim().toUpperCase() || "YOUR BRAND";
    if (pgWord) pgWord.textContent = name;
    if (pgSub) pgSub.textContent = styleSubs[style] || styleSubs.cyber;
    if (pgPrev) pgPrev.className = `pg-preview is-${style}`;
  };
  pgIn?.addEventListener("input", syncPg);
  pgSel?.addEventListener("change", () => { syncPg(); playHudBlip(840, 0.04); });

  // #10 Draggable Before vs After Makeover Slider (Work)
  const mkSlider = document.getElementById("mk-slider");
  const mkBefore = document.getElementById("mk-before");
  const mkBadge = document.getElementById("mk-pct-badge");
  mkSlider?.addEventListener("input", () => {
    const v = Number(mkSlider.value) || 50;
    if (mkBefore) mkBefore.style.width = `${v}%`;
    if (mkBadge) mkBadge.textContent = `${100 - v}% YETO POLISH`;
  });

  // #3 Instant Budget Tier Sync on Skills Scope Estimator
  const budgetEl = document.getElementById("scope-budget-tier");
  const syncBudget = () => {
    if (!budgetEl) return;
    const picked = Array.from(document.querySelectorAll(".scope-chip.is-selected"));
    let days = 0;
    picked.forEach((c) => { days += Number(c.dataset.days || 0); });
    days = Math.max(2, days);
    if (days <= 5) budgetEl.textContent = "EST. INVESTMENT: STARTER · ₱15K–₱30K ($280–$550)";
    else if (days <= 10) budgetEl.textContent = "EST. INVESTMENT: GROWTH · ₱35K–₱65K ($650–$1.2K)";
    else budgetEl.textContent = "EST. INVESTMENT: FLAGSHIP · ₱70K+ ($1.3K+)";
  };
  document.querySelectorAll(".scope-chip").forEach((c) => {
    c.addEventListener("click", () => setTimeout(syncBudget, 20));
  });
  syncBudget();

  // #4 PWA Install App Prompt
  let deferredPwaPrompt = null;
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPwaPrompt = e;
  });
  document.getElementById("settings-pwa-btn")?.addEventListener("click", async () => {
    playHudBlip(860, 0.05);
    if (deferredPwaPrompt) {
      deferredPwaPrompt.prompt();
      await deferredPwaPrompt.userChoice;
      deferredPwaPrompt = null;
    } else {
      showHudToast("📲 TIP: Tap your browser's Share → 'Add to Home Screen' to install YETO-OS!");
    }
  });

  // #5 Interactive Global Region Ping Bar (Contact)
  const rpbOut = document.getElementById("rpb-readout");
  document.querySelectorAll(".rpb-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".rpb-btn").forEach((b) => b.classList.remove("is-pinged"));
      btn.classList.add("is-pinged");
      playHudBlip(920, 0.06, "sine");
      if (rpbOut) {
        rpbOut.textContent = `✓ SIGNAL LOCKED: ${btn.dataset.region.toUpperCase()} → CEBU CITY (${btn.dataset.km} · ~${btn.dataset.ms} edge ping)`;
      }
      showHudToast(`📡 PING RECEIVED FROM ${btn.dataset.region.toUpperCase()} → CEBU CITY!`);
    });
  });

  // #7 Voice-Guided 20s Audio Tour (Web Speech API — 0 KB!)
  const voiceBtn = document.getElementById("about-voice-tour-btn");
  let speaking = false;
  voiceBtn?.addEventListener("click", () => {
    if (!("speechSynthesis" in window)) {
      showHudToast("Voice synthesis is not supported on this browser.");
      return;
    }
    if (speaking) {
      window.speechSynthesis.cancel();
      speaking = false;
      voiceBtn.textContent = "🎙️ Listen to Yeto's 20s Intro";
      return;
    }
    const who = window._yetoVisitorName ? `Hey ${window._yetoVisitorName}! ` : "Hello! ";
    const script = `${who}Welcome to Yeto O S. I'm Jacinto Yeto Aberasturi Junior, a Creative Director, Graphic Editor, and Web and App Developer based in Cebu City, Philippines. With over 25 years across brand identity, digital marketing, agri-biotech with Hosaku, and custom app development like HandyPlay Therapy, I help ambitious teams stand out. Dum Spiro Spero — together, we rise!`;
    const utter = new SpeechSynthesisUtterance(script);
    utter.rate = 1.02;
    utter.onend = () => {
      speaking = false;
      voiceBtn.textContent = "🎙️ Listen to Yeto's 20s Intro";
    };
    speaking = true;
    voiceBtn.textContent = "⏹ Stop Audio Tour";
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(utter);
  });

  // #8 1-Click Branded Resume PDF Print / Save (About)
  document.getElementById("about-print-resume-btn")?.addEventListener("click", () => {
    playHudBlip(880, 0.05);
    const w = window.open("", "_blank", "width=820,height=980");
    if (!w) {
      window.print();
      return;
    }
    w.document.write(`<!DOCTYPE html><html><head><title>Jacinto "Yeto" Aberasturi Jr. — Executive Resume</title>
      <style>
        body{font-family:system-ui,-apple-system,sans-serif;color:#0f172a;max-width:740px;margin:32px auto;padding:0 24px;line-height:1.5}
        .top{display:flex;justify-content:space-between;align-items:center;border-bottom:2px solid #0f172a;padding-bottom:14px;margin-bottom:18px}
        h1{margin:0;font-size:24px} .sub{color:#475569;font-size:13px;margin:4px 0 0}
        h2{font-size:13px;letter-spacing:.1em;text-transform:uppercase;color:#1d4ed8;border-bottom:1px solid #cbd5e1;padding-bottom:4px;margin:18px 0 8px}
        ul{margin:6px 0;padding-left:18px;font-size:13px} li{margin-bottom:5px}
        .qr{width:76px;height:76px;border-radius:8px;border:1px solid #cbd5e1}
        @media print{.no-print{display:none}}
      </style></head><body>
      <div class="top">
        <div>
          <h1>JACINTO “YETO” ABERASTURI JR.</h1>
          <p class="sub">Creative Director · Graphic Editor · Web &amp; App Developer · AKYAT GROUP</p>
          <p class="sub">Cebu City, Philippines · yeto.aberasturi@gmail.com · 0926-22-33333 · yetoaberasturi.com</p>
        </div>
        <img class="qr" src="assets/yeto-qr.png" alt="yetoaberasturi.com QR" />
      </div>
      <h2>Executive Profile</h2>
      <p style="font-size:13px">Multidisciplinary Creative Director, Graphic Editor, Digital Marketer, and Web/App Developer with 25+ years of experience uniting visual craft, buyer psychology (BS Psychology, USC Cebu), and clean engineering across 5 active brands, enterprise migrations, and agri-biotech entrepreneurship.</p>
      <h2>Selected Leadership &amp; Experience</h2>
      <ul>
        <li><strong>Marketing Manager / Graphic Editor &amp; Developer (2025–Present)</strong> — HESREAL Development Corp. &amp; 5-Brand Group (HESREAL, A-Plus Towing, Rockmaster, Pump n' Go, SpaceDepot.ph) + HandyPlay Therapy App.</li>
        <li><strong>SAP S/4HANA Migration Support (2024)</strong> — Mactan-Cebu International Airport (MCIA).</li>
        <li><strong>Co-Founder / Sales &amp; Marketing Head (2015–2023)</strong> — Applied Bio-Solutions Philippines Inc. (Hosaku Microbial Inoculant).</li>
        <li><strong>Business Development Manager (2011–2014)</strong> — PHILAM Life (AIA Group).</li>
        <li><strong>Earlier Career (1999–2008)</strong> — HR, VECO, Arn Builders &amp; Coca-Cola Bottlers Philippines.</li>
      </ul>
      <h2>Core Capabilities</h2>
      <p style="font-size:13px">Brand Identity &amp; Logo Systems · Graphic Design &amp; Print/Digital Collateral · Web &amp; App Development (HTML/CSS/JS/GSAP/Java/Serverless) · Meta Business Suite Campaigns · Short-Form Video &amp; AI Visuals · Buyer Psychology &amp; Sales Enablement.</p>
      <h2>Education</h2>
      <p style="font-size:13px"><strong>BS in Psychology</strong> — University of San Carlos, Cebu City (1994–1999).</p>
      <p class="no-print" style="margin-top:20px"><button onclick="window.print()" style="padding:8px 16px;font-weight:700;cursor:pointer">🖨 Print / Save as PDF</button></p>
      </body></html>`);
    w.document.close();
  });

  // #9 Gallery White Theme Pill inside Settings
  document.querySelectorAll("#settings-theme-pills .set-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      const t = btn.dataset.setTheme || "blue";
      document.documentElement.setAttribute("data-theme", t);
      try { localStorage.setItem("yeto-theme", t); } catch { /* ignore */ }
      document.querySelectorAll("#settings-theme-pills .set-pill").forEach((b) => b.classList.toggle("is-active", b === btn));
      playHudBlip(840, 0.045);
      showHudToast(`🎨 THEME SET TO ${t.toUpperCase()}`);
    });
  });
}


/* ==========================================================================
   100% PLAYER 02 COMMAND DECK ENGINE (AVATAR, LEVEL, QUEST TILES, SCOREBOARD)
   ========================================================================== */

function initPlayer2CommandDeck() {
  // #1 Selectable Player 2 Avatar Cycler
  const avatars = ["⚡", "🚀", "🎨", "🧠", "🦊", "👑"];
  const avatarBtn = document.getElementById("p2-avatar-btn");
  const avatarIcon = document.getElementById("p2-avatar-icon");
  let avIdx = 0;
  try {
    const saved = Number(localStorage.getItem("yeto-p2-avatar") || 0);
    if (!Number.isNaN(saved)) avIdx = saved % avatars.length;
  } catch { /* ignore */ }
  if (avatarIcon) avatarIcon.textContent = avatars[avIdx];

  avatarBtn?.addEventListener("click", () => {
    avIdx = (avIdx + 1) % avatars.length;
    if (avatarIcon) avatarIcon.textContent = avatars[avIdx];
    try { localStorage.setItem("yeto-p2-avatar", String(avIdx)); } catch { /* ignore */ }
    playHudBlip(860, 0.045, "triangle");
    showHudToast(`${avatars[avIdx]} PLAYER 02 AVATAR UPDATED!`);
  });

  // #3 Interactive 4-Tab Portfolio Quest Tiles
  const questTiles = Array.from(document.querySelectorAll("#p2-quest-grid .p2-quest-tile"));
  questTiles.forEach((tile) => {
    tile.addEventListener("click", () => {
      const target = tile.dataset.p2Tab;
      if (target) {
        playHudBlip(840, 0.05);
        window.navigateYetoView?.(target);
      }
    });
  });

  // #7 Quick Session Loadout Controls (Music Cycler + Turbo Sync)
  const p2MusicBtn = document.getElementById("p2-music-btn");
  const p2TurboBtn = document.getElementById("p2-turbo-btn");
  const musicOrder = ["off", "lofi", "synth", "zen"];
  const musicLabels = { off: "🎧 Music: OFF", lofi: "🌙 Lo-Fi", synth: "⚡ Synth", zen: "🌿 Zen" };
  let mIdx = 0;

  p2MusicBtn?.addEventListener("click", () => {
    mIdx = (mIdx + 1) % musicOrder.length;
    const key = musicOrder[mIdx];
    const targetPill = document.querySelector(`#settings-music-pills .set-pill[data-music="${key}"]`);
    targetPill?.click();
    p2MusicBtn.textContent = musicLabels[key];
    p2MusicBtn.classList.toggle("is-on", key !== "off");
  });

  const syncP2Turbo = () => {
    const isOn = document.documentElement.getAttribute("data-turbo") === "true";
    if (p2TurboBtn) {
      p2TurboBtn.classList.toggle("is-on", isOn);
      p2TurboBtn.textContent = isOn ? "⚡ Turbo: ON" : "⚡ Turbo";
    }
  };
  p2TurboBtn?.addEventListener("click", () => {
    document.getElementById("settings-turbo-btn")?.click();
    setTimeout(syncP2Turbo, 20);
  });
  syncP2Turbo();

  // #8 Share Score Button in Action Dock
  document.getElementById("p2-share-btn")?.addEventListener("click", () => {
    document.getElementById("eh-share-score-btn")?.click();
  });

  // #6 Rotating Live Egg Clue Ticker
  const clues = [
    "Click AKYAT GROUP in the footer 5× for Summit Mode…",
    "Try typing 'battle', 'slots', or 'arcade' in the Command Prompt →",
    "Press Shift+M for Matrix Rain or Shift+S for Snow in Cebu!",
    "Click 'BS in Psychology' on About 3× for a mind-reading trick…",
    "Tap CEBU · LIVE in the navbar 7× for Sinulog Party Mode!",
    "20 hidden Easter eggs live on EVERY tab — click 🥚 EGGS for clues!",
  ];
  const tickerEl = document.getElementById("p2-clue-ticker");
  let cIdx = 0;
  setInterval(() => {
    if (!tickerEl || document.hidden) return;
    cIdx = (cIdx + 1) % clues.length;
    tickerEl.textContent = clues[cIdx];
  }, 6000);

  // Live Sync Engine: Callsign, Level/XP Bar, 4-Tab Quest Tiles, Next Move & Scoreboard
  const bigNameEl = document.getElementById("p2-big-name");
  const lvlBadgeEl = document.getElementById("p2-lvl-badge");
  const lvlRankEl = document.getElementById("p2-lvl-rank");
  const lvlFillEl = document.getElementById("p2-lvl-fill");
  const qStatusEl = document.getElementById("p2-quest-status");
  const statEggsEl = document.getElementById("p2-stat-eggs");
  const statBestEl = document.getElementById("p2-stat-best");
  const statTabsEl = document.getElementById("p2-stat-tabs");
  const nextMoveBtn = document.getElementById("p2-next-move");
  const nextMoveText = document.getElementById("p2-nm-text");
  let nextMoveAction = () => window.navigateYetoView?.("work");

  const syncPlayer2Deck = () => {
    const cleanName = (window._yetoVisitorName || "").trim();
    if (bigNameEl) bigNameEl.textContent = cleanName ? cleanName.toUpperCase() : "VISITOR";

    // Read live progress
    let eggs = 0, xp = 0, wpm = 0, arcade = 0;
    let visited = new Set();
    try {
      const eArr = JSON.parse(localStorage.getItem("yeto-found-eggs") || "[]");
      if (Array.isArray(eArr)) eggs = eArr.length;
      const xArr = JSON.parse(localStorage.getItem("yeto-visitor-xp") || "[]");
      if (Array.isArray(xArr)) xp = xArr.length;
      wpm = Number(localStorage.getItem("yeto-visitor-wpm") || 0) || 0;
      arcade = Number(localStorage.getItem("yeto-arcade-best") || 0) || 0;
      const vArr = JSON.parse(sessionStorage.getItem("yeto-visited-views") || "[]");
      if (Array.isArray(vArr)) vArr.forEach((v) => visited.add(v));
    } catch { /* ignore */ }

    // #2 Compute Player 2 Level (ROAD TO LVL 77!)
    let bonusXp = 0;
    let petBond = 0;
    try {
      bonusXp = Number(localStorage.getItem("yeto-p2-bonus-xp") || 0) || 0;
      petBond = Math.max(0, (Number(localStorage.getItem("yeto-p2-pet-bond") || 1) || 1) - 1);
    } catch { /* ignore */ }

    const totalXp77 =
      xp * 40 +
      visited.size * 30 +
      eggs * 6 +
      Math.min(80, Math.floor(arcade / 3)) +
      Math.min(60, Math.floor(wpm / 2)) +
      Math.min(80, petBond * 4) +
      Math.min(260, bonusXp);

    const lvl = Math.min(77, Math.max(1, 1 + Math.floor(totalXp77 / 10)));
    const pct = lvl >= 77 ? 100 : Math.min(99, Math.max(3, Math.round((lvl / 77) * 100)));
    const rank =
      lvl >= 77 ? "★ LVL 77 LEGEND ★"
      : lvl >= 60 ? "MYTHIC CHALLENGER"
      : lvl >= 50 ? "GRANDMASTER VIP"
      : lvl >= 40 ? "MASTER ARCHITECT"
      : lvl >= 30 ? "BRAND STRATEGIST"
      : lvl >= 20 ? "CYBER EXPLORER"
      : lvl >= 10 ? "ACTIVE SCOUT"
      : "ROOKIE VISITOR";

    if (lvlBadgeEl) {
      lvlBadgeEl.textContent = lvl >= 77 ? "LVL 77 ★" : `LVL ${String(lvl).padStart(2, "0")}/77`;
      lvlBadgeEl.classList.toggle("is-prestige", lvl >= 77);
    }
    if (lvlRankEl) lvlRankEl.textContent = rank;
    if (lvlFillEl) lvlFillEl.style.width = `${pct}%`;
    const lvlPctEl = document.getElementById("p2-lvl-pct");
    if (lvlPctEl) lvlPctEl.textContent = lvl >= 77 ? "MAX 77!" : `${pct}%`;

    // Celebrate first time hitting LVL 77!
    if (lvl >= 77 && !window._yetoHitLvl77) {
      window._yetoHitLvl77 = true;
      window.triggerYetoOverdrive?.();
      if (typeof showHudToast === "function") {
        showHudToast(`👑 MAX LEVEL 77 UNLOCKED! WELCOME TO THE LVL 77 HALL OF LEGENDS!`);
      }
      window.logP2Activity?.("👑 Reached MAX LVL 77 LEGEND!");
    }

    // #3 Update 4-Tab Quest Tiles
    questTiles.forEach((tile) => {
      const isDone = visited.has(tile.dataset.p2Tab);
      tile.classList.toggle("is-visited", isDone);
      const mark = tile.querySelector(".p2-q-mark");
      if (mark) mark.textContent = isDone ? "✓" : "○";
    });
    if (qStatusEl) {
      qStatusEl.textContent = visited.size >= 4
        ? "✓ 4 / 4 COMPLETE · UNLIMITED CMD UNLOCKED!"
        : `${visited.size} / 4 EXPLORED · UNLOCKS UNLIMITED CMD`;
    }

    // #4 Update Personal 3-Stat Scoreboard
    if (statEggsEl) statEggsEl.textContent = `${eggs} / 100`;
    if (statBestEl) {
      statBestEl.textContent = wpm > 0 ? `${wpm} WPM` : `${arcade} PTS`;
    }
    if (statTabsEl) {
      statTabsEl.textContent = visited.size >= 4 ? "4 / 4 ✓" : `${visited.size} / 4`;
    }

    // #10 Smart Next Recommended Move
    const who = cleanName ? cleanName.toUpperCase() : "PLAYER 2";
    const missingTab = [
      { id: "work", msg: `Visit 01 WORK to inspect 5 live brands & unlock +1 XP →` },
      { id: "services", msg: `Explore 02 SKILLS to spin the 3D Skill Revolver →` },
      { id: "about", msg: `Open 03 ABOUT to grow Hosaku roots & test the LVL 77 Core →` },
      { id: "contact", msg: `Sign the Live Visitor Wall & rate YETO-OS in 04 CONTACT →` },
    ].find((t) => !visited.has(t.id));

    if (missingTab) {
      if (nextMoveText) nextMoveText.textContent = `${who}: ${missingTab.msg}`;
      nextMoveAction = () => window.navigateYetoView?.(missingTab.id);
    } else if (eggs < 10) {
      if (nextMoveText) nextMoveText.textContent = `${who}: Open the 100-Egg Vault & hunt your next secret! →`;
      nextMoveAction = () => window.showYetoEggVault?.();
    } else {
      if (nextMoveText) nextMoveText.textContent = `${who}: Type 'battle' or 'arcade' in the Command Prompt! →`;
      nextMoveAction = () => document.getElementById("dos-input")?.focus();
    }
  };

  nextMoveBtn?.addEventListener("click", () => {
    playHudBlip(880, 0.05);
    nextMoveAction();
  });

  syncPlayer2Deck();
  // Keep Player 2 Deck live-synced after interactions & tab returns
  document.addEventListener("click", () => setTimeout(syncPlayer2Deck, 120));
  window.addEventListener("hashchange", () => setTimeout(syncPlayer2Deck, 120));
}


/* ==========================================================================
   PLAYER 02 EXPANSION PACK (10 EXTRA VISITOR-FIRST UPGRADES)
   ========================================================================== */

function initPlayer2ExpansionPack10() {
  // #1 Live Session Clock & Return-Visit Counter
  const timerEl = document.getElementById("p2-session-timer");
  let visitNum = 1;
  try {
    const counted = sessionStorage.getItem("yeto-visit-counted");
    visitNum = Number(localStorage.getItem("yeto-visit-count") || 0) || 0;
    if (!counted) {
      visitNum += 1;
      localStorage.setItem("yeto-visit-count", String(visitNum));
      sessionStorage.setItem("yeto-visit-counted", "1");
    }
  } catch { /* ignore */ }

  let secs = 0;
  const renderTimer = () => {
    if (!timerEl) return;
    const mm = String(Math.floor(secs / 60)).padStart(2, "0");
    const ss = String(secs % 60).padStart(2, "0");
    timerEl.textContent = `⏱ ${mm}:${ss} · ${visitNum > 1 ? `VIP VISIT #${visitNum}` : "VISIT #1"}`;
  };
  renderTimer();
  setInterval(() => {
    if (!document.hidden) { secs++; renderTimer(); }
  }, 1000);

  // #6 1-Tap Visitor Mood Pill (updates badge & pre-tunes Contact greeting)
  const moodBtn = document.getElementById("p2-mood-btn");
  const moods = [
    { label: "👀 Browsing", opener: "Hi Yeto! I was browsing your interactive portfolio and loved the craft." },
    { label: "💼 Hiring", opener: "Hi Yeto! I'm reviewing your work for a potential role/creative leadership opportunity." },
    { label: "🚀 Building", opener: "Hi Yeto! I'm ready to build a bold brand or web/app project together." },
    { label: "☕ Coffee", opener: "Hi Yeto! Let's grab coffee or jump on a quick call to swap ideas!" },
  ];
  let moodIdx = 0;
  try { moodIdx = Number(localStorage.getItem("yeto-p2-mood") || 0) % moods.length; } catch { /* ignore */ }
  const renderMood = () => {
    if (moodBtn) moodBtn.textContent = moods[moodIdx].label;
  };
  renderMood();
  moodBtn?.addEventListener("click", () => {
    moodIdx = (moodIdx + 1) % moods.length;
    renderMood();
    try { localStorage.setItem("yeto-p2-mood", String(moodIdx)); } catch { /* ignore */ }
    const msgEl = document.getElementById("sender-message");
    if (msgEl && !msgEl.value.trim()) msgEl.value = moods[moodIdx].opener;
    playHudBlip(840, 0.045);
    showHudToast(`MOOD SET TO ${moods[moodIdx].label.toUpperCase()}`);
  });

  // #7 Custom Player 2 Deck Aura Switcher (Emerald / Cyber / Sunset / Aurora)
  const deckEl = document.getElementById("hero-visitor-banner");
  const auraBtn = document.getElementById("p2-aura-btn");
  const auras = ["emerald", "cyber", "sunset", "aurora"];
  let auraIdx = 0;
  try {
    const saved = localStorage.getItem("yeto-p2-aura") || "emerald";
    const i = auras.indexOf(saved);
    if (i >= 0) auraIdx = i;
  } catch { /* ignore */ }
  const applyAura = () => {
    const a = auras[auraIdx];
    if (deckEl) deckEl.setAttribute("data-p2-aura", a);
    if (auraBtn) auraBtn.textContent = `✨ ${a[0].toUpperCase() + a.slice(1)}`;
  };
  applyAura();
  auraBtn?.addEventListener("click", () => {
    auraIdx = (auraIdx + 1) % auras.length;
    applyAura();
    try { localStorage.setItem("yeto-p2-aura", auras[auraIdx]); } catch { /* ignore */ }
    playHudBlip(890, 0.045);
  });

  // #10 Quick Favorite-Section Pin (cycles Work / Skills / Hosaku / Contact; Shift-click or 2nd tap warps!)
  const pinBtn = document.getElementById("p2-pin-btn");
  const pins = [
    { label: "★ Pin: Work", view: "work" },
    { label: "★ Pin: Skills", view: "services" },
    { label: "★ Pin: Hosaku", view: "about", sub: "hosaku" },
    { label: "★ Pin: Contact", view: "contact" },
  ];
  let pinIdx = 0;
  try { pinIdx = Number(localStorage.getItem("yeto-p2-pin") || 0) % pins.length; } catch { /* ignore */ }
  if (pinBtn) pinBtn.textContent = pins[pinIdx].label;
  pinBtn?.addEventListener("click", () => {
    pinIdx = (pinIdx + 1) % pins.length;
    const p = pins[pinIdx];
    pinBtn.textContent = p.label;
    try { localStorage.setItem("yeto-p2-pin", String(pinIdx)); } catch { /* ignore */ }
    playHudBlip(820, 0.045);
    showHudToast(`⭐ FAVORITE PINNED: ${p.label.replace("★ Pin: ", "").toUpperCase()} — DOUBLE-CLICK TO JUMP!`);
  });
  pinBtn?.addEventListener("dblclick", () => {
    const p = pins[pinIdx];
    window.navigateYetoView?.(p.view, p.sub);
  });

  // #5 1-Click "Surprise Me!" Warp Button
  document.getElementById("p2-surprise-btn")?.addEventListener("click", () => {
    const surprises = [
      () => { window.navigateYetoView?.("work"); showHudToast("🎲 SURPRISE: Check out the Live Brand Playground & Makeover Slider!"); },
      () => { window.navigateYetoView?.("services"); showHudToast("🎲 SURPRISE: Spin the 3D Holographic Skill Revolver!"); },
      () => { window.navigateYetoView?.("about", "hosaku"); showHudToast("🎲 SURPRISE: Inoculate the living Hosaku Bio-Lab soil!"); },
      () => { window.triggerYetoEggById?.("fireworks"); },
      () => { window.triggerYetoEggById?.("fortune"); },
      () => { window.triggerYetoArcadeEgg?.(); },
    ];
    playHudBlip(940, 0.06, "sine");
    surprises[Math.floor(Math.random() * surprises.length)]();
  });

  // #8 1-Click "Copy Player 2 Flex Stats" Button
  document.getElementById("p2-flex-btn")?.addEventListener("click", () => {
    const who = (window._yetoVisitorName || "PLAYER 2").toUpperCase();
    const av = document.getElementById("p2-avatar-icon")?.textContent || "⚡";
    const lvl = document.getElementById("p2-lvl-badge")?.textContent || "LVL 01";
    const eggs = document.getElementById("p2-stat-eggs")?.textContent || "0 / 100";
    const tabs = document.getElementById("p2-stat-tabs")?.textContent || "0 / 4";
    const flex = `${av} ${who} · ${lvl} · 🥚 ${eggs} EGGS · 🧭 ${tabs} TABS · explored https://yetoaberasturi.com`;
    navigator.clipboard?.writeText(flex).catch(() => {});
    playHudBlip(920, 0.06, "sine");
    showHudToast(`📋 FLEX CARD COPIED FOR ${who}! PASTE ANYWHERE!`);
  });

  // #4 Daily Rotating Side-Quest (Changes by day of the week!)
  const dailyBtn = document.getElementById("p2-daily-quest");
  const dailyText = document.getElementById("p2-dq-text");
  const dailyState = document.getElementById("p2-dq-state");
  const dailyQuests = [
    { id: "sun", text: "Drop a 1-line shoutout on the Live Visitor Wall (+25 XP)", action: () => window.navigateYetoView?.("contact") },
    { id: "mon", text: "Test your brand name in Work → Live Brand Playground", action: () => window.navigateYetoView?.("work") },
    { id: "tue", text: "Inoculate the Hosaku Bio-Lab soil on About → 03", action: () => window.navigateYetoView?.("about", "hosaku") },
    { id: "wed", text: "Simulate a stage in Skills → Mission Launch Console", action: () => window.navigateYetoView?.("services") },
    { id: "thu", text: "Try 'battle' or 'slots' in the Command Prompt →", action: () => document.getElementById("dos-input")?.focus() },
    { id: "fri", text: "Download your custom VIP Visitor Pass PNG", action: () => document.getElementById("hvb-pass-btn")?.click() },
    { id: "sat", text: "Hunt 3+ hidden Easter eggs in the 100-Egg Vault", action: () => window.showYetoEggVault?.() },
  ];
  const todayQ = dailyQuests[new Date().getDay()];
  const dayKey = `yeto-dq-${new Date().toISOString().slice(0, 10)}`;
  if (dailyText) dailyText.textContent = todayQ.text;

  const syncDaily = () => {
    const claimed = localStorage.getItem(dayKey) === "1";
    dailyBtn?.classList.toggle("is-done", claimed);
    if (dailyState) dailyState.textContent = claimed ? "✓ CLAIMED" : "GO →";
  };
  syncDaily();
  dailyBtn?.addEventListener("click", () => {
    try { localStorage.setItem(dayKey, "1"); } catch { /* ignore */ }
    syncDaily();
    playHudBlip(960, 0.06, "sine");
    window.triggerYetoOverdrive?.();
    showHudToast("⚡ DAILY SIDE-QUEST ACTIVATED! (+25 BONUS XP)");
    todayQ.action();
  });

  // #9 Rotating Buyer Psychology Micro-Line
  const psychEl = document.getElementById("p2-psych-tip");
  const psychTips = [
    "🧠 Psych Insight: Interactive micro-rewards boost brand recall by 3×.",
    "🧠 Psych Insight: Visitors form visual trust in just 50 milliseconds (0.05s).",
    "🧠 Psych Insight: Clear visual hierarchy cuts cognitive load & raises inquiries.",
    "🧠 Psych Insight: The Von Restorff Effect — distinctive design is remembered.",
    "🧠 Psych Insight: Personalization turns passive viewers into active collaborators.",
  ];
  let ptIdx = 0;
  setInterval(() => {
    if (!psychEl || document.hidden) return;
    ptIdx = (ptIdx + 1) % psychTips.length;
    psychEl.textContent = psychTips[ptIdx];
  }, 7500);

  // #2 Live Command Prompt Energy Bar + #3 6-Medal Collectible Pin Sync
  const energyEl = document.getElementById("p2-cmd-energy");
  const medals = Array.from(document.querySelectorAll("#p2-medals-strip .p2-medal"));

  const syncExpansion = () => {
    let eggs = 0;
    let xpSet = new Set();
    let visited = new Set();
    try {
      const eArr = JSON.parse(localStorage.getItem("yeto-found-eggs") || "[]");
      if (Array.isArray(eArr)) eggs = eArr.length;
      const xArr = JSON.parse(localStorage.getItem("yeto-visitor-xp") || "[]");
      if (Array.isArray(xArr)) xArr.forEach((k) => xpSet.add(k));
      const vArr = JSON.parse(sessionStorage.getItem("yeto-visited-views") || "[]");
      if (Array.isArray(vArr)) vArr.forEach((v) => visited.add(v));
    } catch { /* ignore */ }

    if (energyEl) {
      if (visited.size >= 4) {
        energyEl.textContent = "⚡ ∞ UNLIMITED CMD";
        energyEl.classList.add("is-unlimited");
        energyEl.classList.remove("is-empty");
      } else {
        const used = Number(window._dosFreePlays || 0);
        const left = Math.max(0, 3 - used);
        energyEl.textContent = left > 0 ? `🔋 ${left}/3 FREE CMD` : "🔒 0/3 CMD LOCKED";
        energyEl.classList.remove("is-unlimited");
        energyEl.classList.toggle("is-empty", left === 0);
      }
    }

    let arcadeBest = 0;
    try { arcadeBest = Number(localStorage.getItem("yeto-arcade-best") || 0) || 0; } catch { /* ignore */ }

    medals.forEach((m) => {
      const k = m.dataset.medal;
      const earned =
        (k === "react" && xpSet.has("react")) ||
        (k === "egg" && eggs > 0) ||
        (k === "work" && (xpSet.has("work") || visited.has("work"))) ||
        (k === "hosaku" && xpSet.has("hosaku")) ||
        (k === "typing" && xpSet.has("typing")) ||
        (k === "match" && xpSet.has("match")) ||
        (k === "explorer" && visited.size >= 4) ||
        (k === "guestbook" && xpSet.has("guestbook")) ||
        (k === "arcade" && arcadeBest >= 77) ||
        (k === "eggs10" && eggs >= 10) ||
        (k === "eggs25" && eggs >= 25) ||
        (k === "mythic" && ((xpSet.size >= 6 && visited.size >= 4) || eggs >= 50));
      m.classList.toggle("is-earned", earned);
      m.title = `${m.dataset.tip || ""} ${earned ? "(✓ UNLOCKED)" : "(LOCKED)"}`;
    });

    // Sync earned medals directly onto the 3D VIP Pass modal too
    const vipMedalsEl = document.getElementById("vip-pass-medals");
    if (vipMedalsEl) {
      const earnedIcons = medals
        .filter((m) => m.classList.contains("is-earned"))
        .map((m) => m.querySelector("span")?.textContent || "");
      vipMedalsEl.innerHTML = earnedIcons.length
        ? earnedIcons.map((ic) => `<span class="vip-medal-pill">${ic}</span>`).join("") +
          `<span class="vip-medal-count">${earnedIcons.length}/12 MEDALS</span>`
        : `<span class="vip-medal-count">0/12 MEDALS · EXPLORE TO EARN</span>`;
    }
  };

  window.getEarnedYetoMedals = () =>
    medals.filter((m) => m.classList.contains("is-earned")).map((m) => m.querySelector("span")?.textContent || "").filter(Boolean);
  window.syncVipPassMedals = syncExpansion;

  medals.forEach((m) => {
    m.addEventListener("click", () => {
      const unlocked = m.classList.contains("is-earned");
      playHudBlip(unlocked ? 940 : 620, 0.05);
      showHudToast(`${unlocked ? "✓ UNLOCKED · " : "🔒 LOCKED · "}${m.dataset.tip || ""}`);
    });
  });

  syncExpansion();
  document.addEventListener("click", () => setTimeout(syncExpansion, 140));
  document.getElementById("dos-form")?.addEventListener("submit", () => setTimeout(syncExpansion, 140));
}


/* ==========================================================================
   REAL-TIME IP-GEOLOCATED LIVE NEWS TICKER (NETLIFY EDGE context.geo + RSS)
   ========================================================================== */

function initLiveIpNewsTicker() {
  const locEl = document.getElementById("p2-news-loc");
  const linkEl = document.getElementById("p2-news-link");
  const headEl = document.getElementById("p2-news-headline");
  const srcEl = document.getElementById("p2-news-src");
  const nextBtn = document.getElementById("p2-news-next");
  const topicBtns = Array.from(document.querySelectorAll(".p2-ntab[data-news-topic]"));
  if (!headEl || !linkEl) return;

  const isLocal = ["localhost", "127.0.0.1"].includes(window.location.hostname);
  let activeTopic = "local";
  let items = [];
  let idx = 0;

  const renderItem = () => {
    if (!items.length) return;
    const cur = items[idx % items.length];
    headEl.textContent = cur.title;
    if (srcEl) srcEl.textContent = cur.source || "LIVE";
    linkEl.href = cur.link || "https://news.google.com";
  };

  const loadFeed = async (topic) => {
    activeTopic = topic;
    topicBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.newsTopic === topic));
    if (isLocal) {
      if (locEl) locEl.textContent = topic === "local" ? "CEBU, PH (LOCAL PREVIEW)" : topic.toUpperCase();
      items = [
        { title: "Real-time IP-localized headlines activate automatically once deployed on Netlify Edge!", source: "LIVE ON NETLIFY", link: "https://news.google.com" },
        { title: "Visitors in Cebu get Cebu/PH news · Visitors abroad get their own city's real-time news!", source: "EDGE GEO-IP", link: "https://news.google.com" },
      ];
      idx = 0;
      renderItem();
      return;
    }

    headEl.textContent = "Fetching live real-time headlines...";
    try {
      const res = await fetch(`/.netlify/functions/live-news?topic=${encodeURIComponent(topic)}`, { cache: "no-store" });
      const data = await res.json();
      if (data && data.ok && Array.isArray(data.headlines) && data.headlines.length) {
        items = data.headlines;
        idx = 0;
        if (locEl) {
          locEl.textContent = topic === "local"
            ? (data.location?.label || "YOUR AREA").toUpperCase()
            : `${topic.toUpperCase()} · ${(data.location?.countryCode || "GLOBAL")}`;
        }
        renderItem();
      } else {
        headEl.textContent = "Live news feed temporarily unavailable — tap to open Google News.";
      }
    } catch {
      headEl.textContent = "Live news feed temporarily unavailable — tap to open Google News.";
    }
  };

  topicBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      playHudBlip(840, 0.04);
      loadFeed(btn.dataset.newsTopic || "local");
    });
  });

  nextBtn?.addEventListener("click", () => {
    if (!items.length) return;
    idx = (idx + 1) % items.length;
    renderItem();
    playHudBlip(780, 0.035);
  });

  setInterval(() => {
    if (!document.hidden && items.length > 1) {
      idx = (idx + 1) % items.length;
      renderItem();
    }
  }, 6500);

  loadFeed("local");
}


/* ==========================================================================
   MAKE PLAYER 02 FEEL SPECIAL (LEVEL-UP FANFARE, PERSONAL TAB WELCOMES,
   HEARTFELT THANK-YOU KEEPSAKE MODAL AT 4/4 TABS & APPRECIATION SPARK)
   ========================================================================== */

function initPlayer2SpecialMoments() {
  const who = () => (window._yetoVisitorName || "friend").trim();

  // 1) Appreciation Spark when clicking their own big bold Callsign
  document.getElementById("p2-big-name")?.addEventListener("click", () => {
    const cheers = [
      `✨ So glad you're here today, ${who().toUpperCase()} — make yourself at home!`,
      `💛 Thanks for exploring YETO-OS, ${who().toUpperCase()} — you're officially VIP Player 2!`,
      `🚀 Keep climbing, ${who().toUpperCase()}! Together, We Rise (AKYAT GROUP ↗)`,
    ];
    [523.3, 659.3, 784.0].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.1, "sine"), i * 75));
    showHudToast(cheers[Math.floor(Math.random() * cheers.length)]);
  });

  // 2) Warm First-Time Personal Welcome Whisper on Each Tab
  const greetedTabs = new Set();
  const tabWelcomes = {
    work: (n) => `🎨 Welcome to Work, ${n} — try typing your own brand name in the Live Playground!`,
    services: (n) => `⚡ Welcome to Skills, ${n} — spin the 3D Revolver or simulate all 4 launch stages!`,
    about: (n) => `🌱 Welcome to About, ${n} — inoculate the Hosaku soil or endorse Yeto's 8 career quests!`,
    contact: (n) => `💌 Welcome to Contact, ${n} — rate YETO-OS and leave your mark on the Live Visitor Wall!`,
  };

  const origNav = window.navigateYetoView;
  if (typeof origNav === "function") {
    window.navigateYetoView = (view, subTab) => {
      const res = origNav(view, subTab);
      if (tabWelcomes[view] && !greetedTabs.has(view)) {
        greetedTabs.add(view);
        setTimeout(() => showHudToast(tabWelcomes[view](who().toUpperCase())), 550);
      }
      return res;
    };
  }

  // 3) Live LEVEL-UP Fanfare + 4) Heartfelt Personal Thank-You Keepsake Modal at 4/4 Tabs
  const tyDialog = document.getElementById("thankyou-dialog");
  const tyName = document.getElementById("ty-guest-name");
  document.getElementById("ty-close")?.addEventListener("click", () => tyDialog?.close());
  tyDialog?.addEventListener("click", (e) => { if (e.target === tyDialog) tyDialog.close(); });
  document.getElementById("ty-pass-btn")?.addEventListener("click", () => {
    tyDialog?.close();
    document.getElementById("hvb-pass-btn")?.click();
  });
  document.getElementById("ty-wall-btn")?.addEventListener("click", () => {
    tyDialog?.close();
    window.navigateYetoView?.("contact");
    setTimeout(() => document.getElementById("gb-input")?.focus(), 250);
  });

  let lastLvl = 1;
  let tyShown = false;
  try { tyShown = sessionStorage.getItem("yeto-ty-shown") === "1"; } catch { /* ignore */ }

  const checkMilestones = () => {
    const badgeText = document.getElementById("p2-lvl-badge")?.textContent || "LVL 01";
    const curLvl = Number(badgeText.replace(/\D/g, "")) || 1;
    if (curLvl > lastLvl) {
      lastLvl = curLvl;
      const rank = document.getElementById("p2-lvl-rank")?.textContent || "EXPLORER";
      [523.3, 659.3, 784.0, 1046.5].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.11, "sine"), i * 70));
      window.triggerYetoOverdrive?.();
      showHudToast(`✨ LEVEL UP! ${who().toUpperCase()} REACHED LVL ${String(curLvl).padStart(2, "0")} — ${rank}!`);
    }

    if (!tyShown && tyDialog) {
      let visited = [];
      try { visited = JSON.parse(sessionStorage.getItem("yeto-visited-views") || "[]"); } catch { /* ignore */ }
      if (Array.isArray(visited) && visited.length >= 4) {
        tyShown = true;
        try { sessionStorage.setItem("yeto-ty-shown", "1"); } catch { /* ignore */ }
        if (tyName) tyName.textContent = who();
        setTimeout(() => {
          if (!tyDialog.open) {
            tyDialog.showModal();
            window.triggerYetoOverdrive?.();
          }
        }, 1200);
      }
    }
  };

  document.addEventListener("click", () => setTimeout(checkMilestones, 220));
}


/* ==========================================================================
   10 GAMEPLAY UPGRADES (FLOATING +XP, STREAK COMBO, LUCKY CHEST, PRESTIGE,
   ARCADE DIFFICULTY & COMBO MULTIPLIER)
   ========================================================================== */

function initGameplay10Pack() {
  // #4 Floating +XP Pop-Up Numbers
  window.spawnYetoXpFloat = (text = "+10 XP", x, y) => {
    const pop = document.createElement("span");
    pop.className = "xp-float-pop";
    pop.textContent = text;
    const deck = document.getElementById("hero-visitor-banner");
    const rect = deck?.getBoundingClientRect();
    const px = typeof x === "number" ? x : rect ? rect.left + rect.width * 0.5 : window.innerWidth * 0.5;
    const py = typeof y === "number" ? y : rect ? rect.top + 80 : 140;
    pop.style.left = `${px}px`;
    pop.style.top = `${py}px`;
    document.body.appendChild(pop);
    setTimeout(() => pop.remove(), 1100);
  };

  // #5 Live Action Combo Streak (3+ rapid clicks -> HOT STREAK!)
  let streak = 0;
  let streakTimer = null;
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".p2-deck button, .dos-chip, .quest-action-btn, .chev-step")) return;
    streak++;
    clearTimeout(streakTimer);
    streakTimer = setTimeout(() => { streak = 0; }, 3500);
    if (streak === 4 || streak === 8) {
      playHudBlip(900 + streak * 30, 0.08, "sine");
      window.spawnYetoXpFloat(`🔥 ×${streak} STREAK!`, e.clientX, e.clientY);
    }
  });

  // #6 Mystery Lucky Drop Chest (45s recharge)
  const chestBtn = document.getElementById("p2-chest-btn");
  let chestReady = true;
  let cd = 0;
  let cdTimer = null;

  const startChestCooldown = () => {
    chestReady = false;
    cd = 45;
    if (chestBtn) {
      chestBtn.classList.add("is-cooldown");
      chestBtn.textContent = `🎁 ${cd}s`;
    }
    clearInterval(cdTimer);
    cdTimer = setInterval(() => {
      cd--;
      if (cd <= 0) {
        clearInterval(cdTimer);
        chestReady = true;
        if (chestBtn) {
          chestBtn.classList.remove("is-cooldown");
          chestBtn.textContent = "🎁 CHEST READY!";
        }
      } else if (chestBtn) {
        chestBtn.textContent = `🎁 ${cd}s`;
      }
    }, 1000);
  };

  chestBtn?.addEventListener("click", (e) => {
    if (!chestReady) {
      showHudToast(`🎁 Lucky Chest recharging (${cd}s left)!`);
      return;
    }
    const rewards = [
      () => { window.addP2BonusXp?.(30); window.spawnYetoXpFloat("+30 BONUS XP!", e.clientX, e.clientY); window.triggerYetoOverdrive?.(); showHudToast("🎁 LUCKY CHEST: +30 BONUS XP & CONFETTI!"); },
      () => { window.addP2BonusXp?.(15); window.triggerYetoEggById?.("fortune"); window.spawnYetoXpFloat("🥠 +15 XP!", e.clientX, e.clientY); },
      () => { window.addP2BonusXp?.(20); window.triggerYetoEggById?.("fireworks"); window.spawnYetoXpFloat("🎆 +20 XP!", e.clientX, e.clientY); },
      () => { window.addP2BonusXp?.(15); window.showYetoEggVault?.(); showHudToast("🎁 LUCKY CHEST: +15 XP & SECRET 100-EGG CLUE!"); },
    ];
    [523.3, 659.3, 784.0, 1046.5].forEach((f, i) => setTimeout(() => playHudBlip(f, 0.09, "sine"), i * 65));
    rewards[Math.floor(Math.random() * rewards.length)]();
    startChestCooldown();
  });

  // #3 Arcade Difficulty Selector (CHILL / PRO / INSANE)
  window._yetoArcadeDiff = "pro";
  document.querySelectorAll("#arcade-diff-row .p2-ntab").forEach((btn) => {
    btn.addEventListener("click", () => {
      window._yetoArcadeDiff = btn.dataset.diff || "pro";
      document.querySelectorAll("#arcade-diff-row .p2-ntab").forEach((b) => b.classList.toggle("is-active", b === btn));
      playHudBlip(860, 0.04);
      document.getElementById("arcade-start-btn")?.click();
    });
  });

  // #10 Prestige Title Styling at LVL 77 + Bonus XP Helper
  window.addP2BonusXp = (pts) => {
    try {
      const cur = Number(localStorage.getItem("yeto-p2-bonus-xp") || 0) || 0;
      localStorage.setItem("yeto-p2-bonus-xp", String(Math.min(760, cur + pts)));
    } catch { /* ignore */ }
  };
  const checkPrestige = () => {
    const badge = document.getElementById("p2-lvl-badge");
    const rank = document.getElementById("p2-lvl-rank");
    if (badge && badge.textContent.includes("77 ★")) {
      badge.classList.add("is-prestige");
      if (rank) rank.textContent = "★ LVL 77 LEGEND ★";
    }
  };
  setInterval(() => { if (!document.hidden) checkPrestige(); }, 6000);
}


/* ==========================================================================
   PLAYER 02 BENTO COCKPIT V3 — 10 NEW INTERACTIVE PLAYER 2 FEATURES
   ========================================================================== */
function initPlayer2CockpitV3() {
  const deck = document.getElementById("hero-visitor-banner");
  if (!deck || deck.dataset.cockpitV3Bound === "1") return;
  deck.dataset.cockpitV3Bound = "1";

  const who = () => {
    try { return (localStorage.getItem("yeto-visitor-name") || "VISITOR").toUpperCase(); } catch { return "VISITOR"; }
  };

  // #13 Live Player 2 Activity Mini-Feed
  const logEl = document.getElementById("p2-activity-log");
  window.logP2Activity = (msg) => {
    if (!logEl || !msg) return;
    const now = new Date();
    const ts = `${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
    const li = document.createElement("li");
    li.innerHTML = `<em>${ts}</em><span></span>`;
    li.querySelector("span").textContent = msg;
    logEl.prepend(li);
    while (logEl.children.length > 3) logEl.lastElementChild.remove();
  };

  // #2 4-Mode Bento Cockpit Tab Switcher
  const tabBtns = Array.from(document.querySelectorAll("#p2-cockpit-tabs .p2-ctab"));
  const panels = Array.from(deck.querySelectorAll(".p2-cpanel"));
  const activateTab = (key) => {
    tabBtns.forEach((b) => {
      const on = b.dataset.cockpitTab === key;
      b.classList.toggle("is-active", on);
      b.setAttribute("aria-selected", on ? "true" : "false");
    });
    panels.forEach((p) => {
      const on = p.dataset.cockpitPanel === key;
      p.classList.toggle("is-active", on);
      p.hidden = !on;
    });
  };
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      activateTab(btn.dataset.cockpitTab || "hub");
      if (typeof playHudBlip === "function") playHudBlip(760, 0.04, "sine");
    });
  });

  // #7 Compact Zen Cockpit Toggle
  const compactBtn = document.getElementById("p2-compact-btn");
  compactBtn?.addEventListener("click", () => {
    const on = deck.classList.toggle("is-compact-zen");
    compactBtn.setAttribute("aria-pressed", on ? "true" : "false");
    if (typeof playHudBlip === "function") playHudBlip(on ? 620 : 880, 0.04);
    window.logP2Activity(on ? "Switched to Compact Zen Cockpit" : "Expanded Full Bento Cockpit");
  });

  // #11 Player 2 RPG Class Selector
  const classes = [
    { id: "builder",   label: "⚔️ Builder",   perk: "+Speed & Code Craft" },
    { id: "visionary", label: "🎨 Visionary", perk: "+Design Eye & Aura" },
    { id: "explorer",  label: "🧭 Explorer",  perk: "+World Discovery" },
    { id: "hunter",    label: "🕵️ Hunter",    perk: "+100-Egg Radar Luck" },
  ];
  const classBtn = document.getElementById("p2-class-btn");
  let classIdx = 0;
  try {
    const saved = localStorage.getItem("yeto-p2-class");
    const found = classes.findIndex((c) => c.id === saved);
    if (found >= 0) classIdx = found;
  } catch { /* ignore */ }
  const applyClass = (announce = false) => {
    const c = classes[classIdx];
    deck.dataset.p2Class = c.id;
    if (classBtn) classBtn.textContent = c.label;
    try { localStorage.setItem("yeto-p2-class", c.id); } catch { /* ignore */ }
    if (announce) {
      if (typeof playHudBlip === "function") playHudBlip(920, 0.05, "sine");
      if (typeof showHudToast === "function") showHudToast(`CLASS EQUIPPED: ${c.label} (${c.perk})`);
      window.logP2Activity(`Equipped ${c.label} class (${c.perk})`);
    }
  };
  applyClass(false);
  classBtn?.addEventListener("click", (e) => {
    classIdx = (classIdx + 1) % classes.length;
    applyClass(true);
    window.spawnYetoXpFloat?.(classes[classIdx].label, e.clientX, e.clientY);
  });

  // #12 Custom Player 2 Status Bio
  const bioBtn = document.getElementById("p2-bio-btn");
  const bioText = document.getElementById("p2-bio-text");
  const presetBios = [
    "Exploring Yeto's Game-OS — tap to set your status",
    "Hunting all 100 hidden Easter eggs 🥚",
    "Here to check out brands & maybe collab 🚀",
    "Chasing LVL 77 Legend on the Arcade 🕹️",
  ];
  try {
    const savedBio = localStorage.getItem("yeto-p2-bio");
    if (savedBio && bioText) bioText.textContent = savedBio;
  } catch { /* ignore */ }
  bioBtn?.addEventListener("click", () => {
    const current = bioText?.textContent || "";
    const custom = window.prompt("Set your Player 2 Cockpit tagline (leave blank to cycle presets):", current.startsWith("Exploring Yeto's") ? "" : current);
    if (custom === null) return;
    let nextBio = custom.trim().slice(0, 68);
    if (!nextBio) {
      const idx = presetBios.indexOf(current);
      nextBio = presetBios[(idx + 1) % presetBios.length];
    }
    if (bioText) bioText.textContent = nextBio;
    try { localStorage.setItem("yeto-p2-bio", nextBio); } catch { /* ignore */ }
    if (typeof playHudBlip === "function") playHudBlip(840, 0.04);
    window.logP2Activity(`Updated status: "${nextBio}"`);
  });

  // #15 Interactive Hype Energy Turbo Clicker (0% -> 100%)
  const hypeBtn = document.getElementById("p2-hype-btn");
  const hypeVal = document.getElementById("p2-hype-val");
  let hype = 20;
  hypeBtn?.addEventListener("click", (e) => {
    hype = Math.min(100, hype + 20);
    if (hypeVal) hypeVal.textContent = `${hype}%`;
    if (typeof playHudBlip === "function") playHudBlip(520 + hype * 6, 0.045, "sine");
    window.spawnYetoXpFloat?.(`⚡ ${hype}%`, e.clientX, e.clientY);
    if (hype >= 100) {
      window.addP2BonusXp?.(20);
      window.triggerYetoOverdrive?.();
      if (typeof showHudToast === "function") showHudToast(`⚡ 100% MAX HYPE, ${who()}! +20 XP OVERDRIVE BOOST!`);
      window.logP2Activity("Hit 100% MAX HYPE — Overdrive triggered!");
      setTimeout(() => {
        hype = 20;
        if (hypeVal) hypeVal.textContent = "20%";
      }, 1800);
    }
  });

  // #16 1-Click Arcade & CMD Game Launcher
  document.querySelectorAll("#p2-game-launcher .p2-gcard").forEach((card) => {
    card.addEventListener("click", () => {
      const target = card.dataset.launch || "";
      if (typeof playHudBlip === "function") playHudBlip(940, 0.05, "sine");
      if (target === "arcade") {
        window.triggerYetoArcadeEgg?.();
        window.logP2Activity("Launched Arcade 77!");
      } else if (target.startsWith("cmd:")) {
        const cmd = target.slice(4);
        const inp = document.getElementById("dos-input");
        const form = document.getElementById("dos-form");
        if (inp && form) {
          inp.value = cmd;
          form.dispatchEvent(new Event("submit", { cancelable: true, bubbles: true }));
          inp.focus();
          window.logP2Activity(`Launched CMD game: ${cmd.toUpperCase()}`);
        }
      }
    });
  });

  // #18 4 Cockpit Skins (Obsidian / Midnight / Cyber Grid / Stealth Gold)
  const skinBtns = Array.from(document.querySelectorAll("#p2-skin-pills .p2-skin-btn"));
  const applySkin = (skin, announce = false) => {
    deck.dataset.p2Skin = skin;
    skinBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.skin === skin));
    try { localStorage.setItem("yeto-p2-skin", skin); } catch { /* ignore */ }
    if (announce) {
      if (typeof playHudBlip === "function") playHudBlip(820, 0.04);
      window.logP2Activity(`Applied ${skin.toUpperCase()} cockpit skin`);
    }
  };
  try {
    const savedSkin = localStorage.getItem("yeto-p2-skin");
    if (savedSkin) applySkin(savedSkin, false);
  } catch { /* ignore */ }
  skinBtns.forEach((b) => b.addEventListener("click", () => applySkin(b.dataset.skin || "obsidian", true)));

  // #14 Personal Scratchpad + 1-Click Send to Contact Brief
  const notesInput = document.getElementById("p2-notes-input");
  const notesSend = document.getElementById("p2-notes-send");
  try {
    const savedNotes = localStorage.getItem("yeto-p2-notes");
    if (savedNotes && notesInput) notesInput.value = savedNotes;
  } catch { /* ignore */ }
  notesInput?.addEventListener("input", () => {
    try { localStorage.setItem("yeto-p2-notes", notesInput.value); } catch { /* ignore */ }
  });
  notesSend?.addEventListener("click", () => {
    const text = (notesInput?.value || "").trim();
    const contactMsg = document.querySelector("#contact textarea");
    if (contactMsg && text) {
      contactMsg.value = `[From Player 2 Scratchpad]\n${text}`;
      contactMsg.dispatchEvent(new Event("input", { bubbles: true }));
    }
    document.querySelector('a[data-nav="contact"]')?.click();
    if (typeof showHudToast === "function") showHudToast(text ? "📝 Scratchpad notes copied into Contact Brief!" : "📬 Jumped to Contact Brief!");
    window.logP2Activity("Sent scratchpad notes to Contact Brief");
  });

  // #19 Instant Quick Bookmarks Shelf
  document.querySelectorAll("#p2-bookmarks .p2-bm-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      const tab = chip.dataset.bmTab;
      if (tab) {
        document.querySelector(`a[data-nav="${tab}"]`)?.click();
        window.logP2Activity(`Jumped to bookmark: ${chip.textContent.trim()}`);
      }
    });
  });

  // #20 Celebrate Me Personal Trophy Trigger
  document.getElementById("p2-celebrate-btn")?.addEventListener("click", (e) => {
    window.triggerYetoOverdrive?.();
    window.spawnYetoXpFloat?.("🏆 VIP!", e.clientX, e.clientY);
    const lvl = document.getElementById("p2-lvl-badge")?.textContent || "LVL 01";
    const cls = classes[classIdx].label;
    if (typeof showHudToast === "function") showHudToast(`🎉 BIG PROPS, ${who()}! ${lvl} · ${cls}`);
    window.logP2Activity(`Celebrated ${lvl} (${cls})!`);
    document.getElementById("hvb-pass-btn")?.click();
  });

  // Auto-log reactions & chest clicks
  deck.querySelectorAll(".p2-react-tile").forEach((btn) => {
    btn.addEventListener("click", () => window.logP2Activity(`Dropped ${btn.textContent.trim().slice(0, 12)} reaction`));
  });
  document.getElementById("p2-chest-btn")?.addEventListener("click", () => window.logP2Activity("Opened Mystery Lucky Chest 🎁"));

  // Sync Segmented XP %, Milestone Roadmap, and Action Streak Card
  const syncCockpitTelemetry = () => {
    const fill = document.getElementById("p2-lvl-fill");
    const pctEl = document.getElementById("p2-lvl-pct");
    if (fill && pctEl) {
      const w = parseInt(fill.style.width || "10", 10);
      if (!Number.isNaN(w)) pctEl.textContent = `${w}%`;
    }
    const unlockedMedals = deck.querySelectorAll(".p2-medal.is-unlocked").length;
    const totalMedals = deck.querySelectorAll(".p2-medal").length || 77;
    const medalStatEl = document.getElementById("p2-stat-medals");
    if (medalStatEl) medalStatEl.textContent = `${unlockedMedals} / ${totalMedals}`;
    const msNext = document.getElementById("p2-ms-next");
    const msDesc = document.getElementById("p2-ms-desc");
    if (msNext && msDesc) {
      const nextLocked = deck.querySelector(".p2-medal:not(.is-unlocked)");
      if (nextLocked) {
        msNext.textContent = `MEDALS: ${unlockedMedals}/${totalMedals}`;
        msDesc.textContent = nextLocked.dataset.tip || "Keep exploring tabs & games to unlock your next medal!";
      } else {
        msNext.textContent = `👑 ${totalMedals}/${totalMedals} MYTHIC`;
        msDesc.textContent = `Legendary! You unlocked every single medal, ${who()}!`;
      }
    }
  };
  syncCockpitTelemetry();
  deck.addEventListener("click", () => setTimeout(syncCockpitTelemetry, 60), { passive: true });
  setInterval(() => { if (!document.hidden) syncCockpitTelemetry(); }, 6000);

  // Track live action streak on the 4th Bento Stat Card
  let localStreak = 1;
  let streakReset = null;
  const streakStatEl = document.getElementById("p2-stat-streak");
  deck.addEventListener("click", (e) => {
    if (!e.target.closest("button")) return;
    localStreak = Math.min(99, localStreak + 1);
    if (streakStatEl) streakStatEl.textContent = `×${localStreak} LIVE`;
    clearTimeout(streakReset);
    streakReset = setTimeout(() => {
      localStreak = 1;
      if (streakStatEl) streakStatEl.textContent = "×1 LIVE";
    }, 6000);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPlayer2CockpitV3);
} else {
  initPlayer2CockpitV3();
}


/* ==========================================================================
   PLAYER 02 PLUS-10 FEATURES (COMPANION, POLL, SPIN, REFLEX, CHEAT, FOCUS)
   ========================================================================== */
function initPlayer2Plus10() {
  const deck = document.getElementById("hero-visitor-banner");
  if (!deck || deck.dataset.p2Plus10Bound === "1") return;
  deck.dataset.p2Plus10Bound = "1";

  const who = () => {
    try { return (localStorage.getItem("yeto-visitor-name") || "VISITOR").toUpperCase(); } catch { return "VISITOR"; }
  };

  // #1 Companion Pet (Click to pet & level up bond; Shift+Click to swap pet)
  const pets = ["🦊", "🤖", "🐉", "🦉"];
  const petBtn = document.getElementById("p2-pet-btn");
  let petIdx = 0;
  let petBond = 1;
  try {
    petIdx = Number(localStorage.getItem("yeto-p2-pet-idx") || 0) % pets.length;
    petBond = Math.max(1, Number(localStorage.getItem("yeto-p2-pet-bond") || 1));
  } catch { /* ignore */ }
  const renderPet = () => {
    if (petBtn) petBtn.textContent = `${pets[petIdx]} Lv.${petBond}`;
  };
  renderPet();
  petBtn?.addEventListener("click", (e) => {
    if (e.shiftKey) {
      petIdx = (petIdx + 1) % pets.length;
      try { localStorage.setItem("yeto-p2-pet-idx", String(petIdx)); } catch { /* ignore */ }
      window.logP2Activity?.(`Swapped companion to ${pets[petIdx]}`);
    } else {
      petBond = Math.min(99, petBond + 1);
      try { localStorage.setItem("yeto-p2-pet-bond", String(petBond)); } catch { /* ignore */ }
      window.spawnYetoXpFloat?.(`${pets[petIdx]} ♥ +1`, e.clientX, e.clientY);
      if (typeof playHudBlip === "function") playHudBlip(780 + (petBond % 8) * 55, 0.05, "sine");
      window.logP2Activity?.(`Petted ${pets[petIdx]} — Bond Lv.${petBond}!`);
    }
    renderPet();
    updateJourney();
  });

  // #10 Instant 1-Tap Quick Wave to Yeto
  let waves = 0;
  document.getElementById("p2-wave-btn")?.addEventListener("click", (e) => {
    waves++;
    window.spawnYetoXpFloat?.("👋 HI YETO!", e.clientX, e.clientY);
    [523.3, 659.3, 784.0].forEach((f, i) => setTimeout(() => { if (typeof playHudBlip === "function") playHudBlip(f, 0.05, "sine"); }, i * 60));
    if (typeof showHudToast === "function") showHudToast(`👋 Yeto waves back from Cebu, ${who()}! (Wave #${waves})`);
    window.logP2Activity?.(`Waved hi to Yeto (#${waves})`);
  });

  // #5 Quick Poll (Vote on Yeto's Next Build)
  const pollCounts = { ai: 44, game: 34, brand: 22 };
  const pollBtns = Array.from(document.querySelectorAll("#p2-poll-card .p2-poll-btn"));
  const pollStatus = document.getElementById("p2-poll-status");
  const renderPoll = (votedKey) => {
    const total = pollCounts.ai + pollCounts.game + pollCounts.brand;
    ["ai", "game", "brand"].forEach((k) => {
      const el = document.getElementById(`poll-pct-${k}`);
      if (el) el.textContent = `${Math.round((pollCounts[k] / total) * 100)}%`;
    });
    pollBtns.forEach((b) => b.classList.toggle("is-voted", b.dataset.poll === votedKey));
    if (pollStatus && votedKey) pollStatus.textContent = "VOTED ✓";
  };
  let votedPoll = null;
  try { votedPoll = localStorage.getItem("yeto-p2-poll"); } catch { /* ignore */ }
  if (votedPoll) {
    if (pollCounts[votedPoll] !== undefined) pollCounts[votedPoll] += 1;
    renderPoll(votedPoll);
  }
  pollBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const key = btn.dataset.poll;
      if (!key) return;
      if (votedPoll && pollCounts[votedPoll] !== undefined) pollCounts[votedPoll] = Math.max(1, pollCounts[votedPoll] - 1);
      votedPoll = key;
      pollCounts[key] += 1;
      try { localStorage.setItem("yeto-p2-poll", key); } catch { /* ignore */ }
      renderPoll(key);
      window.spawnYetoXpFloat?.("🗳️ VOTED!", e.clientX, e.clientY);
      if (typeof playHudBlip === "function") playHudBlip(860, 0.04, "sine");
      window.logP2Activity?.(`Voted for ${btn.textContent.replace(/\d+%/, "").trim()}`);
    });
  });

  // #2 Lucky Loot Spin Wheel
  const spinBtn = document.getElementById("p2-spin-btn");
  const spinRes = document.getElementById("p2-spin-result");
  let spinning = false;
  spinBtn?.addEventListener("click", (e) => {
    if (spinning) return;
    spinning = true;
    const loot = [
      { txt: "👑 Golden VIP Aura!", fn: () => window.triggerYetoOverdrive?.() },
      { txt: "🥚 Secret Egg Hint!", fn: () => window.showYetoEggVault?.() },
      { txt: "⚡ +50 Bonus Hype!", fn: () => window.spawnYetoXpFloat?.("+50 HYPE!", e.clientX, e.clientY) },
      { txt: "🎰 Lucky Number 77!", fn: () => { if (typeof showHudToast === "function") showHudToast("🎡 LUCKY SPIN: 77 JACKPOT BLESSING!"); } },
      { txt: "🦊 Companion Treat!", fn: () => { petBond++; renderPet(); } },
    ];
    let ticks = 0;
    const iv = setInterval(() => {
      if (spinRes) spinRes.textContent = loot[ticks % loot.length].txt;
      if (typeof playHudBlip === "function") playHudBlip(500 + ticks * 40, 0.025, "sine");
      ticks++;
      if (ticks >= 10) {
        clearInterval(iv);
        const pick = loot[Math.floor(Math.random() * loot.length)];
        if (spinRes) spinRes.textContent = pick.txt;
        pick.fn();
        window.logP2Activity?.(`Lucky Spin won: ${pick.txt}`);
        spinning = false;
      }
    }, 65);
  });

  // #6 Speed Reflex Reaction Test (ms)
  const reflexBtn = document.getElementById("p2-reflex-btn");
  const reflexStatus = document.getElementById("p2-reflex-status");
  let reflexState = "idle"; // idle | wait | go
  let reflexTimer = null;
  let reflexStart = 0;
  let bestReflex = 0;
  try { bestReflex = Number(localStorage.getItem("yeto-p2-reflex") || 0) || 0; } catch { /* ignore */ }
  if (bestReflex && reflexStatus) reflexStatus.textContent = `Best: ${bestReflex}ms · Retry`;

  reflexBtn?.addEventListener("click", (e) => {
    if (reflexState === "idle") {
      reflexState = "wait";
      reflexBtn.classList.add("is-wait");
      reflexBtn.classList.remove("is-go");
      if (reflexStatus) reflexStatus.textContent = "WAIT FOR GREEN...";
      const delay = 1100 + Math.random() * 1900;
      reflexTimer = setTimeout(() => {
        reflexState = "go";
        reflexStart = performance.now();
        reflexBtn.classList.remove("is-wait");
        reflexBtn.classList.add("is-go");
        if (reflexStatus) reflexStatus.textContent = "CLICK NOW! ⚡";
        if (typeof playHudBlip === "function") playHudBlip(1120, 0.06, "sine");
      }, delay);
    } else if (reflexState === "wait") {
      clearTimeout(reflexTimer);
      reflexState = "idle";
      reflexBtn.classList.remove("is-wait", "is-go");
      if (reflexStatus) reflexStatus.textContent = "Too early! Tap again";
    } else if (reflexState === "go") {
      const ms = Math.max(1, Math.round(performance.now() - reflexStart));
      reflexState = "idle";
      reflexBtn.classList.remove("is-wait", "is-go");
      if (!bestReflex || ms < bestReflex) {
        bestReflex = ms;
        try { localStorage.setItem("yeto-p2-reflex", String(bestReflex)); } catch { /* ignore */ }
      }
      const grade = ms < 220 ? "GODLIKE" : ms < 300 ? "PRO" : "NICE";
      if (reflexStatus) reflexStatus.textContent = `${ms}ms (${grade}) · Best ${bestReflex}ms`;
      window.spawnYetoXpFloat?.(`⚡ ${ms}ms`, e.clientX, e.clientY);
      window.logP2Activity?.(`Reflex Test: ${ms}ms (${grade})`);
    }
  });

  // #7 Secret Cheat-Code Input
  const cheatForm = document.getElementById("p2-cheat-form");
  const cheatInput = document.getElementById("p2-cheat-input");
  cheatForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    const code = (cheatInput?.value || "").trim().toUpperCase();
    if (!code) return;
    if (cheatInput) cheatInput.value = "";
    const codes = {
      "777": () => { window.triggerYetoOverdrive?.(); showHudToast?.("🔑 CHEAT 777: LVL 77 JACKPOT OVERDRIVE!"); },
      "CEBU": () => { showHudToast?.("🌴 CHEAT CEBU: Mabuhay from Cebu City, PH!"); },
      "VIP": () => { document.getElementById("hvb-pass-btn")?.click(); },
      "YETO": () => { window.triggerYetoOverdrive?.(); showHudToast?.("⚡ CHEAT YETO: Dum Spiro Spero — Secret Dev Respect!"); },
      "MATRIX": () => { document.querySelector('#p2-skin-pills [data-skin="cybergrid"]')?.click(); showHudToast?.("🟩 CHEAT MATRIX: Cyber Grid Skin Activated!"); },
    };
    if (codes[code]) {
      codes[code]();
      if (typeof playHudBlip === "function") playHudBlip(1080, 0.08, "sine");
      window.logP2Activity?.(`Unlocked cheat code: ${code}`);
    } else {
      if (typeof showHudToast === "function") showHudToast(`🔑 Unknown code "${code}" — try 777, CEBU, VIP, YETO, or MATRIX!`);
    }
  });

  // #3 Custom Callsign Color Picker
  const bigName = document.getElementById("p2-big-name");
  const colorBtns = Array.from(document.querySelectorAll("#p2-name-colors .p2-ncol"));
  const applyNameColor = (val) => {
    if (!bigName) return;
    if (val === "holo") {
      bigName.classList.add("is-holo-text");
      bigName.style.color = "";
    } else {
      bigName.classList.remove("is-holo-text");
      bigName.style.color = val;
    }
    colorBtns.forEach((b) => b.classList.toggle("is-active", b.dataset.ncol === val));
    try { localStorage.setItem("yeto-p2-name-color", val); } catch { /* ignore */ }
  };
  try {
    const savedCol = localStorage.getItem("yeto-p2-name-color");
    if (savedCol) applyNameColor(savedCol);
  } catch { /* ignore */ }
  colorBtns.forEach((b) => b.addEventListener("click", () => {
    applyNameColor(b.dataset.ncol || "#ffffff");
    if (typeof playHudBlip === "function") playHudBlip(820, 0.04);
    window.logP2Activity?.("Customized callsign color");
  }));

  // #4 Focus / Pomodoro 25:00 Mini-Timer
  const pomoTimeEl = document.getElementById("p2-pomo-time");
  const pomoToggle = document.getElementById("p2-pomo-toggle");
  const pomoReset = document.getElementById("p2-pomo-reset");
  let pomoSec = 25 * 60;
  let pomoIv = null;
  const renderPomo = () => {
    if (!pomoTimeEl) return;
    const m = String(Math.floor(pomoSec / 60)).padStart(2, "0");
    const s = String(pomoSec % 60).padStart(2, "0");
    pomoTimeEl.textContent = `${m}:${s}`;
  };
  pomoToggle?.addEventListener("click", () => {
    if (pomoIv) {
      clearInterval(pomoIv);
      pomoIv = null;
      pomoToggle.textContent = "▶";
      pomoToggle.classList.remove("is-on");
    } else {
      pomoToggle.textContent = "⏸";
      pomoToggle.classList.add("is-on");
      window.logP2Activity?.("Started 25:00 Focus Timer");
      pomoIv = setInterval(() => {
        pomoSec = Math.max(0, pomoSec - 1);
        renderPomo();
        if (pomoSec <= 0) {
          clearInterval(pomoIv);
          pomoIv = null;
          pomoToggle.textContent = "▶";
          if (typeof showHudToast === "function") showHudToast(`⏱ FOCUS COMPLETE, ${who()}! Take a breather!`);
        }
      }, 1000);
    }
  });
  pomoReset?.addEventListener("click", () => {
    clearInterval(pomoIv);
    pomoIv = null;
    pomoSec = 25 * 60;
    if (pomoToggle) { pomoToggle.textContent = "▶"; pomoToggle.classList.remove("is-on"); }
    renderPomo();
  });

  // #8 Soft Procedural Ambient Soundscape (Rain / Space) via Web Audio API
  let ambCtx = null;
  let ambNode = null;
  let activeAmb = null;
  const stopAmb = () => {
    try { ambNode?.stop?.(); ambNode?.disconnect?.(); } catch { /* ignore */ }
    ambNode = null;
    activeAmb = null;
    document.querySelectorAll("#p2-sound-box .p2-mini-ctrl").forEach((b) => b.classList.remove("is-on"));
  };
  document.querySelectorAll("#p2-sound-box .p2-mini-ctrl").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.amb;
      if (activeAmb === mode) {
        stopAmb();
        return;
      }
      stopAmb();
      try {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return;
        ambCtx = ambCtx || new AudioCtx();
        if (ambCtx.state === "suspended") ambCtx.resume();
        const gain = ambCtx.createGain();
        gain.gain.value = mode === "rain" ? 0.045 : 0.03;
        if (mode === "rain") {
          const buf = ambCtx.createBuffer(1, ambCtx.sampleRate * 2, ambCtx.sampleRate);
          const data = buf.getChannelData(0);
          let b0 = 0;
          for (let i = 0; i < data.length; i++) {
            b0 = 0.96 * b0 + (Math.random() * 2 - 1) * 0.08;
            data[i] = b0;
          }
          const src = ambCtx.createBufferSource();
          src.buffer = buf;
          src.loop = true;
          const filter = ambCtx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.value = 900;
          src.connect(filter).connect(gain).connect(ambCtx.destination);
          src.start();
          ambNode = src;
        } else {
          const osc = ambCtx.createOscillator();
          osc.type = "sine";
          osc.frequency.value = 82.4;
          osc.connect(gain).connect(ambCtx.destination);
          osc.start();
          ambNode = osc;
        }
        activeAmb = mode;
        btn.classList.add("is-on");
        window.logP2Activity?.(`Turned on ${mode === "rain" ? "🌧️ Soft Rain" : "🌌 Deep Space"}`);
      } catch { /* ignore */ }
    });
  });

  // #9 My Journey Summary Pill
  let totalClicks = 0;
  const journeyEl = document.getElementById("p2-journey-pill");
  const updateJourney = () => {
    if (journeyEl) journeyEl.textContent = `🗺️ ${totalClicks} CLICKS · ${pets[petIdx]} BOND ${petBond}`;
  };
  deck.addEventListener("click", (e) => {
    if (!e.target.closest("button")) return;
    totalClicks++;
    updateJourney();
  });
  updateJourney();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPlayer2Plus10);
} else {
  initPlayer2Plus10();
}


/* ==========================================================================
   10 SPEED & 60FPS RUNTIME OPTIMIZATIONS
   ========================================================================== */
function initSpeed10Pack() {
  if (window._yetoSpeed10Bound) return;
  window._yetoSpeed10Bound = true;

  // Speed #4: Enforce lazy loading + async decoding on all non-hero images
  document.querySelectorAll("img").forEach((img) => {
    if (!img.closest("#home")) {
      if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
    }
    if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
  });

  // Speed #6: Debounce Personal Scratchpad localStorage writes (300ms)
  const notesInput = document.getElementById("p2-notes-input");
  if (notesInput && !notesInput.dataset.debounced) {
    notesInput.dataset.debounced = "1";
    let saveT = null;
    notesInput.addEventListener("input", () => {
      clearTimeout(saveT);
      saveT = setTimeout(() => {
        try { localStorage.setItem("yeto-p2-notes", notesInput.value); } catch { /* ignore */ }
      }, 300);
    }, { passive: true });
  }

  // Speed #1: Pause CSS animations when browser tab is hidden (zero background CPU)
  document.addEventListener("visibilitychange", () => {
    document.documentElement.classList.toggle("is-tab-hidden", document.hidden);
  });

  // Speed #10: Cap concurrent floating +XP DOM nodes (max 6) to prevent rapid-click DOM buildup
  const origFloat = window.spawnYetoXpFloat;
  if (typeof origFloat === "function") {
    window.spawnYetoXpFloat = (text, x, y) => {
      const existing = document.querySelectorAll(".xp-float-pop");
      if (existing.length >= 6) existing[0].remove();
      origFloat(text, x, y);
    };
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initSpeed10Pack);
} else {
  initSpeed10Pack();
}


/* ==========================================================================
   PACK-32: 8 NEW AVATARS + 8 NEW CHEAT CODES + 8 INTERACTIVE MINI-TOOLS
   ========================================================================== */
function initPack32Expansion() {
  if (window._yetoPack32Bound) return;
  window._yetoPack32Bound = true;

  // 8 Bonus Unlockable Player 2 Avatars (total 14)
  const extraAvatars = ["⚡", "🚀", "🎨", "🧠", "🦊", "👑", "🐉", "🛸", "🎯", "💎", "🎸", "🕹️", "🌊", "🔥"];
  const avBtn = document.getElementById("p2-avatar-btn");
  const avIcon = document.getElementById("p2-avatar-icon");
  if (avBtn && avIcon) {
    avBtn.addEventListener("dblclick", (e) => {
      e.preventDefault();
      const pick = extraAvatars[6 + Math.floor(Math.random() * 8)];
      avIcon.textContent = pick;
      try { localStorage.setItem("yeto-p2-avatar", pick); } catch { /* ignore */ }
      window.spawnYetoXpFloat?.(`${pick} RARE!`, e.clientX, e.clientY);
      if (typeof showHudToast === "function") showHudToast(`✨ RARE AVATAR EQUIPPED: ${pick}!`);
      window.logP2Activity?.(`Equipped rare avatar ${pick}`);
    });
  }

  // 8 Bonus Secret Cheat Codes (AKYAT, HANDY, HOSAKU, ROCK, LEVEL77, COFFEE, NINJA, GOLD)
  const cheatForm = document.getElementById("p2-cheat-form");
  const cheatInput = document.getElementById("p2-cheat-input");
  const extraCodes = {
    AKYAT: () => showHudToast?.("⛰️ AKYAT GROUP: Climbing higher every build!"),
    HANDY: () => showHudToast?.("📱 HANDYPLAY: 100+ local Cebu pros on tap!"),
    HOSAKU: () => showHudToast?.("🌱 HOSAKU: Japanese bio-microbe soil science activated!"),
    ROCK: () => showHudToast?.("🎸 ROCKMASTER: Loud, bold, built to last!"),
    LEVEL77: () => { window.triggerYetoOverdrive?.(); showHudToast?.("🏆 LEVEL 77: Legend status acknowledged!"); },
    COFFEE: () => showHudToast?.("☕ CEBU COFFEE: Fresh brew poured for Player 02!"),
    NINJA: () => { document.getElementById("p2-compact-btn")?.click(); showHudToast?.("🥷 NINJA MODE: Stealth Zen Cockpit toggled!"); },
    GOLD: () => { document.querySelector('#p2-skin-pills [data-skin="gold"]')?.click(); showHudToast?.("👑 STEALTH GOLD: VIP Cockpit Skin equipped!"); },
  };
  cheatForm?.addEventListener("submit", () => {
    const code = (cheatInput?.value || "").trim().toUpperCase();
    if (extraCodes[code]) {
      setTimeout(() => {
        extraCodes[code]();
        if (typeof playHudBlip === "function") playHudBlip(1160, 0.08, "sine");
        window.logP2Activity?.(`Bonus code activated: ${code}`);
      }, 20);
    }
  }, true);

  // 8-Tool Player 2 Interactive Mini-Belt
  const quotes = [
    "Design is how it works — and how it makes you feel.",
    "Small details compound into unforgettable brands.",
    "Dum Spiro Spero — While I breathe, I hope.",
    "Ship fast, polish hard, delight every visitor.",
    "Good code is invisible; great UX is unforgettable.",
  ];
  let tapCount = 0;
  try { tapCount = Number(localStorage.getItem("yeto-p2-taps") || 0) || 0; } catch { /* ignore */ }
  const tapEl = document.getElementById("p2-tap-cnt");
  if (tapEl) tapEl.textContent = String(tapCount);

  document.querySelectorAll("#p2-minibelt .p2-tool-pill").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const tool = btn.dataset.p2tool;
      if (tool === "d20") {
        const roll = 1 + Math.floor(Math.random() * 20);
        const tag = roll === 20 ? "NAT 20 CRIT! 🏆" : roll === 1 ? "NAT 1 OOF!" : `Rolled ${roll}`;
        window.spawnYetoXpFloat?.(`🎲 ${roll}`, e.clientX, e.clientY);
        showHudToast?.(`🎲 d20 Roll: ${tag}`);
        if (roll === 20) window.triggerYetoOverdrive?.();
        window.logP2Activity?.(`Rolled d20 → ${roll}`);
      } else if (tool === "coin") {
        const side = Math.random() < 0.5 ? "HEADS 🪙" : "TAILS 🪙";
        window.spawnYetoXpFloat?.(side, e.clientX, e.clientY);
        showHudToast?.(`🪙 Coin Flip: ${side}`);
        window.logP2Activity?.(`Flipped coin → ${side}`);
      } else if (tool === "accent") {
        const dots = Array.from(document.querySelectorAll(".hvb-vibe-dots .vibe-dot"));
        if (dots.length) dots[Math.floor(Math.random() * dots.length)].click();
        window.logP2Activity?.("Randomized HUD Vibe color");
      } else if (tool === "quote") {
        const q = quotes[Math.floor(Math.random() * quotes.length)];
        showHudToast?.(`💬 "${q}"`);
        window.logP2Activity?.("Pulled a fresh builder quote");
      } else if (tool === "lucky") {
        const nums = Array.from({ length: 3 }, () => 1 + Math.floor(Math.random() * 77)).join(" · ");
        window.spawnYetoXpFloat?.(`🎯 ${nums}`, e.clientX, e.clientY);
        showHudToast?.(`🎯 Your Lucky Numbers: ${nums}`);
        window.logP2Activity?.(`Lucky numbers: ${nums}`);
      } else if (tool === "spark") {
        window.triggerYetoOverdrive?.();
        window.spawnYetoXpFloat?.("✨ SPARK!", e.clientX, e.clientY);
        window.logP2Activity?.("Fired a neon spark burst ✨");
      } else if (tool === "tap") {
        tapCount++;
        if (tapEl) tapEl.textContent = String(tapCount);
        try { localStorage.setItem("yeto-p2-taps", String(tapCount)); } catch { /* ignore */ }
        window.spawnYetoXpFloat?.(`+${tapCount}`, e.clientX, e.clientY);
        if (typeof playHudBlip === "function") playHudBlip(640 + (tapCount % 12) * 45, 0.03, "sine");
      } else if (tool === "chord") {
        [523.25, 659.25, 783.99, 987.77].forEach((f, i) => {
          setTimeout(() => { if (typeof playHudBlip === "function") playHudBlip(f, 0.14, "sine"); }, i * 45);
        });
        window.spawnYetoXpFloat?.("🎵 Cmaj7", e.clientX, e.clientY);
        window.logP2Activity?.("Played crystal Cmaj7 synth chord");
      }
    });
  });

  // Smart Image Fallback Guard (prevents broken-icon flash)
  document.querySelectorAll("img").forEach((img) => {
    img.addEventListener("error", () => { img.style.opacity = "0.2"; }, { once: true });
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPack32Expansion);
} else {
  initPack32Expansion();
}


/* ==========================================================================
   77-MEDAL RPG TROPHY SYSTEM (0 / 77)
   ========================================================================== */
function init77MedalsSystem() {
  const strip = document.getElementById("p2-medals-strip");
  if (!strip || strip.dataset.medals77Bound === "1") return;
  strip.dataset.medals77Bound = "1";
  strip.classList.add("is-rpg-77");

  const icons = ["🔥","🥚","🎨","🌱","⚡","✦","🧭","✍","🕹️","🔎","💎","👑","🛡️","⚔️","🚀","🎯","🌟","🔮","🏆","🎖️","🛸","🐉","🦊","🦉","🌊","🎸","🧠","🎲","🪙","✨","📡","🏅"];
  const tiers = [
    { max: 12, cls: "tier-bronze",   name: "BRONZE" },
    { max: 24, cls: "tier-silver",   name: "SILVER" },
    { max: 38, cls: "tier-gold",     name: "GOLD" },
    { max: 52, cls: "tier-platinum", name: "PLATINUM" },
    { max: 64, cls: "tier-diamond",  name: "DIAMOND" },
    { max: 76, cls: "tier-obsidian", name: "OBSIDIAN" },
    { max: 77, cls: "tier-mythic",   name: "MYTHIC 77" },
  ];
  const getTier = (n) => tiers.find((t) => n <= t.max) || tiers[tiers.length - 1];

  // Build 77 distinct medal definitions
  const defs = [];
  const core = [
    { id: "m1",  icon: "🔥", tip: "#01 First Spark — Drop any live reaction", check: (s) => s.xpSet.has("react") },
    { id: "m2",  icon: "🥚", tip: "#02 Egg Seeker — Find 1+ hidden Easter egg", check: (s) => s.eggs >= 1 },
    { id: "m3",  icon: "🎨", tip: "#03 Art Critic — Inspect Yeto's Work tab", check: (s) => s.xpSet.has("work") || s.visited.has("work") },
    { id: "m4",  icon: "🌱", tip: "#04 Bio-Scientist — Inoculate Hosaku soil", check: (s) => s.xpSet.has("hosaku") },
    { id: "m5",  icon: "⚡", tip: "#05 Speed Coder — Complete Terminal typing 'game'", check: (s) => s.xpSet.has("typing") || s.wpm > 0 },
    { id: "m6",  icon: "✦",  tip: "#06 Strategist — Build a Match-Maker blueprint", check: (s) => s.xpSet.has("match") },
    { id: "m7",  icon: "🧭", tip: "#07 World Walker — Explore all 4 Portfolio Tabs", check: (s) => s.visited.size >= 4 },
    { id: "m8",  icon: "✍",  tip: "#08 Wall Signer — Sign the Live Visitor Wall", check: (s) => s.xpSet.has("guestbook") },
    { id: "m9",  icon: "🕹️", tip: "#09 Arcade Ace — Score 77+ in Secret Arcade", check: (s) => s.arcade >= 77 },
    { id: "m10", icon: "🔎", tip: "#10 Relic Hunter — Discover 10+ Easter eggs", check: (s) => s.eggs >= 10 },
    { id: "m11", icon: "💎", tip: "#11 Vault Master — Discover 25+ Easter eggs", check: (s) => s.eggs >= 25 },
    { id: "m12", icon: "🛡️", tip: "#12 Core Vanguard — Earn 3+ core XP achievements", check: (s) => s.xpSet.size >= 3 },
  ];
  core.forEach((c) => defs.push(c));

  // #13–#37: 25 Leveling Milestones (LVL 03 .. LVL 75)
  for (let i = 1; i <= 25; i++) {
    const reqLvl = i * 3;
    const num = defs.length + 1;
    defs.push({
      id: `m${num}`,
      icon: icons[num % icons.length],
      tip: `#${String(num).padStart(2, "0")} Rank Climber — Reach Player 2 LVL ${reqLvl}`,
      check: (s) => s.lvl >= reqLvl,
    });
  }

  // #38–#57: 20 Easter Egg Milestones
  [2, 4, 6, 8, 12, 15, 18, 20, 28, 32, 36, 40, 45, 50, 60, 70, 77, 85, 95, 100].forEach((reqEggs) => {
    const num = defs.length + 1;
    defs.push({
      id: `m${num}`,
      icon: reqEggs >= 77 ? "🥚" : icons[(num + 3) % icons.length],
      tip: `#${String(num).padStart(2, "0")} Egg Hunter — Discover ${reqEggs} Easter eggs`,
      check: (s) => s.eggs >= reqEggs,
    });
  });

  // #58–#67: 10 Companion & Cockpit Mastery Medals
  const mastery = [
    { icon: "🦊", tip: "#58 Pet Pal — Raise Companion Bond to Lv.2", check: (s) => s.petBond >= 2 },
    { icon: "🐉", tip: "#59 Pet Guardian — Raise Companion Bond to Lv.5", check: (s) => s.petBond >= 5 },
    { icon: "🦉", tip: "#60 Pet Legend — Raise Companion Bond to Lv.10", check: (s) => s.petBond >= 10 },
    { icon: "🎨", tip: "#61 Stylist — Equip a custom Cockpit Skin", check: (s) => Boolean(s.skin && s.skin !== "obsidian") },
    { icon: "💬", tip: "#62 Storyteller — Set a custom Player 2 Bio", check: (s) => Boolean(s.bio) },
    { icon: "🗳️", tip: "#63 Voice Heard — Vote in Yeto's Quick Poll", check: (s) => Boolean(s.poll) },
    { icon: "📝", tip: "#64 Note Taker — Write in your Personal Scratchpad", check: (s) => Boolean(s.notes) },
    { icon: "🌈", tip: "#65 Neon Callsign — Customize your Callsign Color", check: (s) => Boolean(s.nameColor && s.nameColor !== "#ffffff") },
    { icon: "🔢", tip: "#66 Tap Rookie — Hit 5+ on the Mini-Belt Counter", check: (s) => s.taps >= 5 },
    { icon: "🚀", tip: "#67 Tap Turbo — Hit 20+ on the Mini-Belt Counter", check: (s) => s.taps >= 20 },
  ];
  mastery.forEach((m) => {
    const num = defs.length + 1;
    defs.push({ id: `m${num}`, ...m });
  });

  // #68–#76: 9 Arcade, Reflex & Speed Medals
  const arcadeMedals = [
    { icon: "🕹️", tip: "#68 Arcade Starter — Score 25+ PTS in Arcade 77", check: (s) => s.arcade >= 25 },
    { icon: "🎯", tip: "#69 Arcade Pro — Score 50+ PTS in Arcade 77", check: (s) => s.arcade >= 50 },
    { icon: "🌟", tip: "#70 Arcade Master — Score 150+ PTS in Arcade 77", check: (s) => s.arcade >= 150 },
    { icon: "🔥", tip: "#71 Arcade God — Score 300+ PTS in Arcade 77", check: (s) => s.arcade >= 300 },
    { icon: "⚡", tip: "#72 Quick Hands — Score under 380ms in Reflex Test", check: (s) => s.reflex > 0 && s.reflex < 380 },
    { icon: "⚔️", tip: "#73 Lightning Reflex — Score under 260ms in Reflex Test", check: (s) => s.reflex > 0 && s.reflex < 260 },
    { icon: "⌨️", tip: "#74 Fast Typer — Reach 35+ WPM in Typing Challenge", check: (s) => s.wpm >= 35 },
    { icon: "🏆", tip: "#75 Full Questline — Complete all 6/6 Core XP", check: (s) => s.xpSet.size >= 6 },
    { icon: "🌌", tip: "#76 Almost Immortal — Reach Player 2 LVL 70+", check: (s) => s.lvl >= 70 },
  ];
  arcadeMedals.forEach((m) => {
    const num = defs.length + 1;
    defs.push({ id: `m${num}`, ...m });
  });

  // #77: THE ULTIMATE CROWN
  defs.push({
    id: "m77",
    icon: "👑",
    tip: "#77 YETO-OS LVL 77 IMMORTAL — Reach MAX LVL 77!",
    check: (s) => s.lvl >= 77,
  });

  // Render all 77 medals cleanly
  strip.innerHTML = "";
  const frag = document.createDocumentFragment();
  defs.forEach((d, idx) => {
    const num = idx + 1;
    const t = getTier(num);
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `p2-medal ${t.cls}`;
    btn.dataset.medal = d.id;
    btn.dataset.tip = `[${t.name}] ${d.tip}`;
    btn.title = `[${t.name}] ${d.tip}`;
    btn.innerHTML = `<span>${d.icon}</span><i>${num}</i>`;
    btn.addEventListener("click", () => {
      if (typeof playHudBlip === "function") playHudBlip(840, 0.04, "sine");
      if (typeof showHudToast === "function") {
        const unlocked = btn.classList.contains("is-unlocked");
        showHudToast(`${unlocked ? "✅ UNLOCKED" : "🔒 LOCKED"} · ${btn.dataset.tip}`);
      }
    });
    frag.appendChild(btn);
  });
  strip.appendChild(frag);

  const sync77Medals = () => {
    let eggs = 0, wpm = 0, arcade = 0, petBond = 1, taps = 0, reflex = 0;
    let xpSet = new Set(), visited = new Set();
    let skin = "", bio = "", poll = "", notes = "", nameColor = "";
    try {
      const eArr = JSON.parse(localStorage.getItem("yeto-found-eggs") || "[]");
      if (Array.isArray(eArr)) eggs = eArr.length;
      const xArr = JSON.parse(localStorage.getItem("yeto-visitor-xp") || "[]");
      if (Array.isArray(xArr)) xArr.forEach((x) => xpSet.add(x));
      const vArr = JSON.parse(sessionStorage.getItem("yeto-visited-views") || "[]");
      if (Array.isArray(vArr)) vArr.forEach((v) => visited.add(v));
      wpm = Number(localStorage.getItem("yeto-visitor-wpm") || 0) || 0;
      arcade = Number(localStorage.getItem("yeto-arcade-best") || 0) || 0;
      petBond = Number(localStorage.getItem("yeto-p2-pet-bond") || 1) || 1;
      taps = Number(localStorage.getItem("yeto-p2-taps") || 0) || 0;
      reflex = Number(localStorage.getItem("yeto-p2-reflex") || 0) || 0;
      skin = localStorage.getItem("yeto-p2-skin") || "";
      bio = localStorage.getItem("yeto-p2-bio") || "";
      poll = localStorage.getItem("yeto-p2-poll") || "";
      notes = localStorage.getItem("yeto-p2-notes") || "";
      nameColor = localStorage.getItem("yeto-p2-name-color") || "";
    } catch { /* ignore */ }

    const badgeTxt = document.getElementById("p2-lvl-badge")?.textContent || "LVL 01";
    const mLvl = badgeTxt.match(/\d+/);
    const lvl = mLvl ? Number(mLvl[0]) : 1;
    const state = { eggs, xpSet, visited, wpm, arcade, petBond, taps, reflex, skin, bio, poll, notes, nameColor, lvl };

    let count = 0;
    const btns = strip.querySelectorAll(".p2-medal");
    defs.forEach((d, idx) => {
      const ok = Boolean(d.check(state));
      if (ok) count++;
      if (btns[idx]) btns[idx].classList.toggle("is-unlocked", ok);
    });

    const medalStatEl = document.getElementById("p2-stat-medals");
    if (medalStatEl) medalStatEl.textContent = `${count} / 77`;
    const msNext = document.getElementById("p2-ms-next");
    const msDesc = document.getElementById("p2-ms-desc");
    if (msNext && msDesc) {
      const nextLocked = strip.querySelector(".p2-medal:not(.is-unlocked)");
      msNext.textContent = `MEDALS: ${count}/77`;
      msDesc.textContent = nextLocked ? nextLocked.dataset.tip : "👑 ALL 77/77 MEDALS UNLOCKED — IMMORTAL LEGEND!";
    }
  };

  sync77Medals();
  document.addEventListener("click", () => setTimeout(sync77Medals, 120), { passive: true });
  setInterval(() => {
    if (!document.hidden) sync77Medals();
  }, 6000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init77MedalsSystem);
} else {
  init77MedalsSystem();
}


/* ==========================================================================
   MAGIC 8-BALL ORACLE MINI-GAME
   ========================================================================== */
function initMagic8BallGame() {
  const dlg = document.getElementById("magic8-dialog");
  const ball = document.getElementById("magic8-ball");
  const ansEl = document.getElementById("magic8-answer");
  const form = document.getElementById("magic8-form");
  const input = document.getElementById("magic8-input");
  const closeBtn = document.getElementById("magic8-close-btn");
  if (!dlg || dlg.dataset.magic8Bound === "1") return;
  dlg.dataset.magic8Bound = "1";

  const answers = [
    "YES! 100%",
    "WITHOUT A DOUBT",
    "SIGNS SAY YES",
    "LVL 77 ENERGY!",
    "MOST LIKELY",
    "BET ON IT!",
    "OUTLOOK GREAT",
    "ASK AGAIN SOON",
    "CONCENTRATE...",
    "HAZY... TRY AGAIN",
    "NOT RIGHT NOW",
    "DOUBTFUL",
    "HIRE YETO NOW!",
    "DESTINY SAYS YES",
    "PURE MAGIC ✨",
  ];

  let shaking = false;
  const shakeBall = (customQ) => {
    if (shaking) return;
    shaking = true;
    const q = (typeof customQ === "string" ? customQ : input?.value || "").trim();
    ball?.classList.remove("is-shaking");
    void ball?.offsetWidth;
    ball?.classList.add("is-shaking");
    [420, 560, 740, 980].forEach((f, i) => setTimeout(() => { if (typeof playHudBlip === "function") playHudBlip(f, 0.05, "sine"); }, i * 80));

    setTimeout(() => {
      let pick = answers[Math.floor(Math.random() * answers.length)];
      if (/yeto|hire|work|collab|project/i.test(q)) {
        const hypeAns = ["YES! 100%", "HIRE YETO NOW!", "WITHOUT A DOUBT", "LVL 77 ENERGY!"];
        pick = hypeAns[Math.floor(Math.random() * hypeAns.length)];
      }
      if (ansEl) ansEl.textContent = pick;
      ball?.classList.remove("is-shaking");
      window.addP2BonusXp?.(8);
      window.logP2Activity?.(`Magic 8-Ball: "${pick}"`);
      if (typeof showHudToast === "function") showHudToast(`🎱 MAGIC 8-BALL SAYS: ${pick} (+8 XP)`);
      shaking = false;
    }, 560);
  };

  window.openMagic8Ball = () => {
    if (!dlg.open) dlg.showModal();
    if (input) setTimeout(() => input.focus(), 60);
  };

  closeBtn?.addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  ball?.addEventListener("click", () => shakeBall());
  ball?.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); shakeBall(); } });
  form?.addEventListener("submit", (e) => { e.preventDefault(); shakeBall(); });

  document.querySelectorAll("#magic8-presets [data-q]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (input) input.value = btn.dataset.q || "";
      shakeBall(btn.dataset.q);
    });
  });

  // Wire the 1-click launcher card in 🎮 PLAY
  document.querySelector('#p2-game-launcher [data-launch="magic8"]')?.addEventListener("click", () => {
    window.openMagic8Ball();
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMagic8BallGame);
} else {
  initMagic8BallGame();
}


/* ==========================================================================
   PACK-20 PLAYER 2 ADDITIONS (MINI-GAMES, DRUM PAD, BUFF, EXPORT, SHORTCUTS)
   ========================================================================== */
function initPlayer2Pack20() {
  const deck = document.getElementById("hero-visitor-banner");
  if (!deck || deck.dataset.p2Pack20Bound === "1") return;
  deck.dataset.p2Pack20Bound = "1";

  const who = () => {
    try { return (localStorage.getItem("yeto-visitor-name") || "VISITOR").toUpperCase(); } catch { return "VISITOR"; }
  };

  // #12 2x XP Power-Up Buff (60s)
  let xpMult = 1;
  const origAddXp = window.addP2BonusXp;
  if (typeof origAddXp === "function") {
    window.addP2BonusXp = (pts) => origAddXp(pts * xpMult);
  }
  const buffBtn = document.getElementById("p2-buff-btn");
  buffBtn?.addEventListener("click", (e) => {
    if (xpMult > 1) {
      showHudToast?.("⚡ 2× XP BUFF is already active!");
      return;
    }
    xpMult = 2;
    buffBtn.textContent = "⚡ 2× ACTIVE!";
    buffBtn.classList.add("is-on");
    window.spawnYetoXpFloat?.("⚡ 2× XP!", e.clientX, e.clientY);
    showHudToast?.(`⚡ 2× XP BUFF ACTIVATED FOR 60s, ${who()}!`);
    window.logP2Activity?.("Activated 60s 2× XP Buff ⚡");
    setTimeout(() => {
      xpMult = 1;
      buffBtn.textContent = "⚡ 2× XP";
      buffBtn.classList.remove("is-on");
    }, 60000);
  });

  // #6 Player 2 Custom Emblem Prefix
  const emblems = ["🛡️", "⚡", "👑", "🔥", "💎", "🚀", "🌟", "🦊"];
  const embBtn = document.getElementById("p2-emblem-btn");
  let embIdx = 0;
  try { embIdx = Number(localStorage.getItem("yeto-p2-emblem") || 0) % emblems.length; } catch { /* ignore */ }
  if (embBtn) embBtn.textContent = emblems[embIdx];
  embBtn?.addEventListener("click", (e) => {
    embIdx = (embIdx + 1) % emblems.length;
    embBtn.textContent = emblems[embIdx];
    try { localStorage.setItem("yeto-p2-emblem", String(embIdx)); } catch { /* ignore */ }
    window.spawnYetoXpFloat?.(emblems[embIdx], e.clientX, e.clientY);
    if (typeof playHudBlip === "function") playHudBlip(880, 0.04, "sine");
    window.logP2Activity?.(`Equipped ${emblems[embIdx]} callsign emblem`);
  });

  // #14 Quick Compliment / Hype Boost
  const boosts = [
    "You've got elite taste in interactive web design!",
    "Main character energy detected — keep climbing to LVL 77!",
    "Yeto built this playground for curious minds like yours!",
    "10/10 explorer — your VIP Pass is looking legendary!",
  ];
  document.getElementById("p2-boost-btn")?.addEventListener("click", (e) => {
    const msg = boosts[Math.floor(Math.random() * boosts.length)];
    window.spawnYetoXpFloat?.("💖 +5 XP", e.clientX, e.clientY);
    window.addP2BonusXp?.(5);
    showHudToast?.(`💖 Hey ${who()}: ${msg}`);
    window.logP2Activity?.("Claimed a Player 2 Hype Boost 💖");
  });

  // #1–#4 New Instant Mini-Games (RPS, Math Blitz, Color Rush, Vibe Oracle)
  document.querySelectorAll("#p2-game-launcher [data-p2extra]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const mode = btn.dataset.p2extra;
      if (mode === "rps") {
        const pick = (window.prompt("✊ RPS ARENA — Type ROCK, PAPER, or SCISSORS:", "ROCK") || "").trim().toUpperCase();
        if (!["ROCK", "PAPER", "SCISSORS"].includes(pick)) return;
        const ai = ["ROCK", "PAPER", "SCISSORS"][Math.floor(Math.random() * 3)];
        const win = (pick === "ROCK" && ai === "SCISSORS") || (pick === "PAPER" && ai === "ROCK") || (pick === "SCISSORS" && ai === "PAPER");
        const draw = pick === ai;
        if (win) { window.addP2BonusXp?.(12); window.triggerYetoOverdrive?.(); }
        const res = draw ? `DRAW (${pick} vs ${ai})` : win ? `YOU WIN! +12 XP (${pick} beats ${ai})` : `YETO-OS WINS (${ai} beats ${pick})`;
        showHudToast?.(`✊ RPS: ${res}`);
        window.logP2Activity?.(`RPS Arena: ${res}`);
      } else if (mode === "math") {
        const a = 7 + Math.floor(Math.random() * 25);
        const b = 6 + Math.floor(Math.random() * 25);
        const ans = window.prompt(`🧮 SPEED MATH BLITZ: What is ${a} + ${b}?`);
        if (ans === null) return;
        if (Number(ans.trim()) === a + b) {
          window.addP2BonusXp?.(12);
          window.spawnYetoXpFloat?.("+12 XP! 🧮", e.clientX, e.clientY);
          showHudToast?.(`🧮 CORRECT! ${a} + ${b} = ${a + b} (+12 XP)`);
          window.logP2Activity?.(`Solved Math Blitz (${a}+${b}) +12 XP`);
        } else {
          showHudToast?.(`🧮 Close! ${a} + ${b} = ${a + b} — try again!`);
        }
      } else if (mode === "color") {
        const cols = ["RED", "BLUE", "GREEN", "GOLD"];
        const target = cols[Math.floor(Math.random() * cols.length)];
        const guess = (window.prompt(`🎯 COLOR RUSH: Pick Yeto's hidden aura color (RED, BLUE, GREEN, GOLD):`, "BLUE") || "").trim().toUpperCase();
        if (!guess) return;
        if (guess === target) {
          window.addP2BonusXp?.(15);
          window.triggerYetoOverdrive?.();
          showHudToast?.(`🎯 SPOT ON! Aura was ${target} (+15 XP!)`);
          window.logP2Activity?.(`Matched Color Rush (${target}) +15 XP`);
        } else {
          window.addP2BonusXp?.(4);
          showHudToast?.(`🎯 It was ${target}! (+4 XP for playing)`);
        }
      } else if (mode === "horoscope") {
        const vibes = [
          "Bold moves pay off today — launch that idea!",
          "Lucky energy around #77 — trust your creative instinct!",
          "A great collaboration is closer than you think.",
          "Your focus is razor-sharp — ship something legendary!",
        ];
        const v = vibes[Math.floor(Math.random() * vibes.length)];
        window.addP2BonusXp?.(6);
        showHudToast?.(`🔮 ${who()}'S DAILY VIBE: ${v}`);
        window.logP2Activity?.("Checked Daily Builder Vibe 🔮");
      }
    });
  });

  // #5 4-Pad Web Audio Synth Drum Kit
  let drumCtx = null;
  document.querySelectorAll("#p2-drumpad .p2-drum-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      try {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return;
        drumCtx = drumCtx || new AC();
        if (drumCtx.state === "suspended") drumCtx.resume();
        const now = drumCtx.currentTime;
        const type = btn.dataset.drum;
        const g = drumCtx.createGain();
        g.connect(drumCtx.destination);

        if (type === "kick" || type === "bass") {
          const osc = drumCtx.createOscillator();
          osc.type = type === "kick" ? "sine" : "triangle";
          osc.frequency.setValueAtTime(type === "kick" ? 150 : 95, now);
          osc.frequency.exponentialRampToValueAtTime(38, now + (type === "kick" ? 0.14 : 0.28));
          g.gain.setValueAtTime(0.28, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + (type === "kick" ? 0.16 : 0.3));
          osc.connect(g);
          osc.start(now);
          osc.stop(now + 0.32);
        } else {
          const dur = type === "snare" ? 0.14 : 0.05;
          const buf = drumCtx.createBuffer(1, Math.floor(drumCtx.sampleRate * dur), drumCtx.sampleRate);
          const d = buf.getChannelData(0);
          for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * Math.exp(-i / (d.length * 0.35));
          const src = drumCtx.createBufferSource();
          src.buffer = buf;
          const flt = drumCtx.createBiquadFilter();
          flt.type = "highpass";
          flt.frequency.value = type === "snare" ? 1100 : 5200;
          g.gain.setValueAtTime(type === "snare" ? 0.22 : 0.14, now);
          src.connect(flt).connect(g);
          src.start(now);
        }
      } catch { /* ignore */ }
    });
  });

  // #7 Glow Intensity Toggle & #8 Font Style Toggle
  const glows = ["med", "max", "low"];
  let gIdx = 0;
  const glowBtn = document.getElementById("p2-glow-btn");
  glowBtn?.addEventListener("click", () => {
    gIdx = (gIdx + 1) % glows.length;
    deck.dataset.p2Glow = glows[gIdx];
    glowBtn.textContent = `✨ Glow: ${glows[gIdx].toUpperCase()}`;
  });

  const fonts = ["tech", "mono", "clean"];
  let fIdx = 0;
  const fontBtn = document.getElementById("p2-font-btn");
  fontBtn?.addEventListener("click", () => {
    fIdx = (fIdx + 1) % fonts.length;
    deck.dataset.p2Font = fonts[fIdx];
    fontBtn.textContent = `Aa Font: ${fonts[fIdx].toUpperCase()}`;
  });

  // #9 Export Player 2 Stats (.txt)
  document.getElementById("p2-export-btn")?.addEventListener("click", () => {
    const lvl = document.getElementById("p2-lvl-badge")?.textContent || "LVL 01/77";
    const medals = document.getElementById("p2-stat-medals")?.textContent || "0 / 77";
    const eggs = document.getElementById("p2-stat-eggs")?.textContent || "0 / 100";
    const best = document.getElementById("p2-stat-best")?.textContent || "0 PTS";
    const txt = `YETO-OS PLAYER 02 STATS CARD\n============================\nPlayer: ${who()}\nLevel:  ${lvl}\nMedals: ${medals}\nEggs:   ${eggs}\nBest:   ${best}\nSite:   https://yetoaberasturi.com\n`;
    const blob = new Blob([txt], { type: "text/plain" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `yeto-os-player2-${who().toLowerCase()}.txt`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    window.logP2Activity?.("Exported Player 2 Stats (.txt) ⬇");
  });

  // #10 Safe Reset Speedrun Button
  document.getElementById("p2-reset-btn")?.addEventListener("click", () => {
    if (!window.confirm("Reset your local Player 2 LVL, Bonus XP & Taps for a fresh Speedrun to LVL 77?")) return;
    ["yeto-p2-bonus-xp", "yeto-p2-taps", "yeto-p2-pet-bond", "yeto-p2-reflex"].forEach((k) => {
      try { localStorage.removeItem(k); } catch { /* ignore */ }
    });
    showHudToast?.("↺ Fresh Speedrun to LVL 77 started! Good luck!");
    window.logP2Activity?.("Started a fresh Speedrun to LVL 77");
  });

  // #16 & #17 Keyboard Shortcuts (Alt+1..4 Cockpit Tabs, Alt+8 Magic 8-Ball)
  window.addEventListener("keydown", (e) => {
    if (!e.altKey) return;
    const map = { "1": "hub", "2": "quests", "3": "play", "4": "loadout" };
    if (map[e.key]) {
      e.preventDefault();
      document.querySelector(`#p2-cockpit-tabs [data-cockpit-tab="${map[e.key]}"]`)?.click();
    } else if (e.key === "8") {
      e.preventDefault();
      window.openMagic8Ball?.();
    }
  });

  // #19 5 More Secret Cheat Codes (FORTUNE, DRUM, BOOST, PEACE, LEGEND)
  const cheatForm = document.getElementById("p2-cheat-form");
  const cheatInput = document.getElementById("p2-cheat-input");
  const moreCodes = {
    FORTUNE: () => { window.openMagic8Ball?.(); },
    DRUM: () => { document.querySelector('#p2-cockpit-tabs [data-cockpit-tab="play"]')?.click(); showHudToast?.("🥁 BEAT PAD READY IN PLAY TAB!"); },
    BOOST: () => { window.addP2BonusXp?.(25); showHudToast?.("⚡ CHEAT BOOST: +25 BONUS XP!"); },
    PEACE: () => { showHudToast?.("🕊️ PEACE: Philippians 4:7 — Guard your heart & mind."); },
    LEGEND: () => { window.addP2BonusXp?.(50); window.triggerYetoOverdrive?.(); showHudToast?.("👑 CHEAT LEGEND: +50 BONUS XP!"); },
  };
  cheatForm?.addEventListener("submit", () => {
    const code = (cheatInput?.value || "").trim().toUpperCase();
    if (moreCodes[code]) setTimeout(() => moreCodes[code](), 25);
  }, true);

  // #20 Returning Visitor Loyalty Bonus (+15 XP)
  try {
    const visits = Number(localStorage.getItem("yeto-p2-visits") || 1) || 1;
    if (visits > 1 && !sessionStorage.getItem("yeto-loyalty-given")) {
      sessionStorage.setItem("yeto-loyalty-given", "1");
      window.addP2BonusXp?.(15);
      window.logP2Activity?.(`Welcome back! +15 Loyalty XP (Visit #${visits})`);
    }
  } catch { /* ignore */ }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initPlayer2Pack20);
} else {
  initPlayer2Pack20();
}


/* ==========================================================================
   GRAND-40: 20 MORE PLAYER 2 ADDITIONS + 20 GLOBAL APP FEATURES
   ========================================================================== */
function initGrand40Expansion() {
  if (window._yetoGrand40Bound) return;
  window._yetoGrand40Bound = true;

  const who = () => {
    try { return (localStorage.getItem("yeto-visitor-name") || "VISITOR").toUpperCase(); } catch { return "VISITOR"; }
  };

  // --- 5 NEW PLAYABLE MINI-GAMES (Emoji Slot, High-Low, Twin Dice, Site Dare, 5s CPS) ---
  let cpsActive = false;
  let cpsTaps = 0;
  document.querySelectorAll("#p2-game-launcher [data-p2grand]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      const mode = btn.dataset.p2grand;
      if (mode === "emojislot") {
        const syms = ["🍒", "⚡", "💎", "👑", "🔥", "7️⃣"];
        const r = [0, 1, 2].map(() => syms[Math.floor(Math.random() * syms.length)]);
        const jackpot = r[0] === r[1] && r[1] === r[2];
        const pair = r[0] === r[1] || r[1] === r[2] || r[0] === r[2];
        const pts = jackpot ? 25 : pair ? 10 : 3;
        window.addP2BonusXp?.(pts);
        if (jackpot) window.triggerYetoOverdrive?.();
        window.spawnYetoXpFloat?.(`${r.join("")} +${pts}XP`, e.clientX, e.clientY);
        showHudToast?.(`🎰 EMOJI SLOT: [ ${r.join(" | ")} ] ${jackpot ? "JACKPOT!" : pair ? "PAIR!" : "SPIN!"} (+${pts} XP)`);
        window.logP2Activity?.(`Emoji Slot: ${r.join("")} (+${pts} XP)`);
      } else if (mode === "hilow") {
        const cur = 2 + Math.floor(Math.random() * 11);
        const nxt = 1 + Math.floor(Math.random() * 13);
        const g = (window.prompt(`🃏 HIGH-LOW: Current card is ${cur}. Will the next card (1-13) be HIGH or LOW?`, "HIGH") || "").trim().toUpperCase();
        if (!g) return;
        const win = (g.startsWith("H") && nxt >= cur) || (g.startsWith("L") && nxt <= cur);
        if (win) window.addP2BonusXp?.(12);
        showHudToast?.(`🃏 Next card was ${nxt} — ${win ? "YOU WIN! +12 XP" : "Nice try!"}`);
        window.logP2Activity?.(`High-Low: ${cur} → ${nxt} (${win ? "WIN" : "MISS"})`);
      } else if (mode === "dice") {
        const d1 = 1 + Math.floor(Math.random() * 6);
        const d2 = 1 + Math.floor(Math.random() * 6);
        const dbl = d1 === d2;
        const pts = dbl ? 18 : 5;
        window.addP2BonusXp?.(pts);
        if (dbl) window.triggerYetoOverdrive?.();
        window.spawnYetoXpFloat?.(`🎲 ${d1}+${d2}`, e.clientX, e.clientY);
        showHudToast?.(`🎲 TWIN DICE: ${d1} & ${d2} = ${d1 + d2}${dbl ? " · DOUBLES BONUS!" : ""} (+${pts} XP)`);
        window.logP2Activity?.(`Rolled Twin Dice: ${d1} + ${d2}`);
      } else if (mode === "dare") {
        const dares = [
          "Open 02 WORK and test the Live Brand Color Lab!",
          "Find 2 hidden Easter eggs in 03 SKILLS!",
          "Type 'battle' in Command Prompt and beat a Boss!",
          "Sign the Live Visitor Wall in 04 CONTACT!",
          "Score 77+ PTS in Arcade 77 on PRO mode!",
        ];
        const pick = dares[Math.floor(Math.random() * dares.length)];
        showHudToast?.(`🧭 SITE DARE FOR ${who()}: ${pick}`);
        window.logP2Activity?.("Accepted a Site Dare 🧭");
      } else if (mode === "cps") {
        if (!cpsActive) {
          cpsActive = true;
          cpsTaps = 1;
          btn.querySelector("span").textContent = "TAP FAST! (1)";
          setTimeout(() => {
            cpsActive = false;
            const cps = (cpsTaps / 5).toFixed(1);
            const pts = Math.min(25, cpsTaps);
            window.addP2BonusXp?.(pts);
            btn.querySelector("span").textContent = `Best: ${cps} CPS`;
            showHudToast?.(`⚡ 5s SPEED TAP: ${cpsTaps} taps (${cps} CPS) +${pts} XP!`);
            window.logP2Activity?.(`Speed Tap: ${cps} CPS (${cpsTaps} taps)`);
          }, 5000);
        } else {
          cpsTaps++;
          btn.querySelector("span").textContent = `TAP FAST! (${cpsTaps})`;
          if (typeof playHudBlip === "function") playHudBlip(700 + cpsTaps * 20, 0.02, "sine");
        }
      }
    });
  });

  // --- CRT Scanlines Toggle, Remix Everything, Personal Invite URL, Auto-Save Tab ---
  const crtBtn = document.getElementById("p2-crt-btn");
  crtBtn?.addEventListener("click", () => {
    const on = document.documentElement.classList.toggle("is-crt-mode");
    crtBtn.classList.toggle("is-on", on);
    window.logP2Activity?.(on ? "Enabled Retro CRT Scanlines 📺" : "Disabled CRT Scanlines");
  });

  document.getElementById("p2-remix-btn")?.addEventListener("click", (e) => {
    const skins = Array.from(document.querySelectorAll("#p2-skin-pills .p2-skin-btn"));
    const cols = Array.from(document.querySelectorAll("#p2-name-colors .p2-ncol"));
    if (skins.length) skins[Math.floor(Math.random() * skins.length)].click();
    if (cols.length) cols[Math.floor(Math.random() * cols.length)].click();
    document.getElementById("p2-emblem-btn")?.click();
    window.spawnYetoXpFloat?.("🎲 REMIXED!", e.clientX, e.clientY);
    showHudToast?.("🎲 COCKPIT REMIXED! Fresh Skin + Color + Emblem!");
  });

  document.getElementById("p2-shareurl-btn")?.addEventListener("click", () => {
    const refUrl = `${window.location.origin}${window.location.pathname}?ref=${encodeURIComponent(who())}`;
    navigator.clipboard?.writeText(refUrl).catch(() => {});
    showHudToast?.(`🔗 Personal invite link copied: ?ref=${who()}`);
    window.logP2Activity?.("Copied personal invite link 🔗");
  });

  // Auto-save active Cockpit Tab
  document.querySelectorAll("#p2-cockpit-tabs .p2-ctab").forEach((t) => {
    t.addEventListener("click", () => {
      try { localStorage.setItem("yeto-p2-last-tab", t.dataset.cockpitTab || "hub"); } catch { /* ignore */ }
    });
  });

  // 5 Bonus Secret Cheat Codes (VAPOR, FROST, CRT, JACKPOT, CEBU77)
  const cheatForm = document.getElementById("p2-cheat-form");
  const cheatInput = document.getElementById("p2-cheat-input");
  const grandCodes = {
    VAPOR: () => document.querySelector('#p2-skin-pills [data-skin="vapor"]')?.click(),
    FROST: () => document.querySelector('#p2-skin-pills [data-skin="frost"]')?.click(),
    CRT: () => document.getElementById("p2-crt-btn")?.click(),
    JACKPOT: () => { window.addP2BonusXp?.(77); window.triggerYetoOverdrive?.(); showHudToast?.("🎰 CHEAT JACKPOT: +77 BONUS XP!"); },
    CEBU77: () => { window.addP2BonusXp?.(40); showHudToast?.("🌴 CEBU77: Queen City of the South Bonus (+40 XP)!"); },
  };
  cheatForm?.addEventListener("submit", () => {
    const code = (cheatInput?.value || "").trim().toUpperCase();
    if (grandCodes[code]) setTimeout(() => grandCodes[code](), 30);
  }, true);

  // --- 20 GLOBAL APP FEATURES (ACROSS ALL 5 SCREENS) ---

  // Global #21: Floating Quick-Dock Actions
  document.querySelectorAll("#global-quick-dock .gqd-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.gqd;
      if (act === "8ball") window.openMagic8Ball?.();
      else if (act === "vault") window.showYetoEggVault?.();
      else if (act === "cmd") document.getElementById("cmd-trigger")?.click();
      else if (act === "contrast") {
        const on = document.documentElement.classList.toggle("is-high-contrast");
        showHudToast?.(on ? "◐ High-Contrast Mode ON" : "◐ High-Contrast Mode OFF");
      } else if (act === "print") window.print();
    });
  });

  // Global #22: Online/Offline Network Detector
  window.addEventListener("offline", () => showHudToast?.("📡 You're offline — Local YETO-OS games still work!"));
  window.addEventListener("online", () => showHudToast?.("⚡ Back online — Live feeds & counters reconnected!"));

  // Global #23: Top Cyber Flash Bar on Screen Navigation
  const navFlash = document.getElementById("global-nav-flash");
  document.querySelectorAll("a[data-nav], button[data-p2-tab]").forEach((el) => {
    el.addEventListener("click", () => {
      if (!navFlash) return;
      navFlash.classList.add("is-active");
      setTimeout(() => navFlash.classList.remove("is-active"), 320);
    });
  });

  // Global #24 & #29: Keys 1-5 for Instant Screen Switching + Alt+H High Contrast
  window.addEventListener("keydown", (e) => {
    const tag = (e.target?.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || e.target?.isContentEditable) return;
    if (e.altKey && e.key.toLowerCase() === "h") {
      e.preventDefault();
      const on = document.documentElement.classList.toggle("is-high-contrast");
      showHudToast?.(on ? "◐ High-Contrast Mode ON" : "◐ High-Contrast Mode OFF");
      return;
    }
    if (!e.ctrlKey && !e.metaKey && !e.altKey) {
      const views = { "1": "home", "2": "work", "3": "services", "4": "about", "5": "contact" };
      if (views[e.key]) document.querySelector(`a[data-nav="${views[e.key]}"]`)?.click();
    }
  });

  // Global #25: ?ref= Referral Welcome Detector
  try {
    const params = new URLSearchParams(window.location.search);
    const ref = (params.get("ref") || "").trim().slice(0, 24);
    if (ref) {
      setTimeout(() => showHudToast?.(`✦ Invited by ${ref.toUpperCase()} — Welcome to YETO-OS!`), 1400);
    }
  } catch { /* ignore */ }

  // Global #26: Double-Click Header Brand Logo Celebration
  document.querySelector(".brand-mark")?.addEventListener("dblclick", (e) => {
    e.preventDefault();
    window.triggerYetoOverdrive?.();
    showHudToast?.("⚡ YETO ABERASTURI · AKYAT GROUP — Thanks for visiting!");
  });

  // Global #27: Dynamic Tab Title When Away
  const origTitle = document.title;
  document.addEventListener("visibilitychange", () => {
    document.title = document.hidden ? `👋 Come back, ${who()} · YETO-OS` : origTitle;
  });

  // Global #28: Auto-Copy Email & Phone on Click
  document.querySelectorAll('a[href^="mailto:"], a[href^="tel:"]').forEach((link) => {
    link.addEventListener("click", () => {
      const val = link.getAttribute("href").replace(/^(mailto:|tel:)/, "");
      navigator.clipboard?.writeText(val).catch(() => {});
      showHudToast?.(`📋 Copied ${val} to clipboard!`);
    });
  });

  // Global #37: Save-Data / Slow Network Auto-Turbo
  try {
    if (navigator.connection?.saveData) {
      document.documentElement.classList.add("is-turbo-mode");
    }
  } catch { /* ignore */ }

  // Global #39: Styled Developer Console Welcome Banner
  try {
    console.log(
      "%c YETO-OS // LVL 77 %c Built with craft in Cebu City, PH — https://yetoaberasturi.com ",
      "background:#0ea5e9;color:#040814;font-weight:900;padding:4px 8px;border-radius:4px 0 0 4px;",
      "background:#0f172a;color:#e2e8f0;padding:4px 8px;border-radius:0 4px 4px 0;"
    );
  } catch { /* ignore */ }

  // Global #40: Cross-Tab State Sync (keeps callsign & skin synced if user opens 2 tabs)
  window.addEventListener("storage", (e) => {
    if (e.key === "yeto-p2-skin" && e.newValue) {
      const deck = document.getElementById("hero-visitor-banner");
      if (deck) deck.dataset.p2Skin = e.newValue;
    }
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initGrand40Expansion);
} else {
  initGrand40Expansion();
}


/* ==========================================================================
   GLOBAL-30 APP FEATURES (DEEP LINKS, A11Y, FULLSCREEN, DRAFTS, ECO & MORE)
   ========================================================================== */
function initGlobal30Features() {
  if (window._yetoGlobal30Bound) return;
  window._yetoGlobal30Bound = true;
  const bootStart = performance.now();

  // Global #15: Reliable Clipboard Fallback Helper
  window.copyYetoText = (text) => {
    if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(text).catch(() => {});
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); } catch { /* ignore */ }
    ta.remove();
  };

  // Global #1, #2, #3, #4: Extended Quick-Dock Actions (Top, Focus Dim, A+, Fullscreen)
  const fontScales = [100, 108, 114];
  let fsIdx = 0;
  try {
    const savedFs = Number(localStorage.getItem("yeto-font-scale") || 100);
    const idx = fontScales.indexOf(savedFs);
    if (idx >= 0) {
      fsIdx = idx;
      if (savedFs !== 100) document.documentElement.style.fontSize = `${savedFs}%`;
    }
  } catch { /* ignore */ }

  const cycleFont = () => {
    fsIdx = (fsIdx + 1) % fontScales.length;
    const val = fontScales[fsIdx];
    document.documentElement.style.fontSize = val === 100 ? "" : `${val}%`;
    try { localStorage.setItem("yeto-font-scale", String(val)); } catch { /* ignore */ }
    showHudToast?.(`Aa Global Text Size: ${val}%`);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
      showHudToast?.("⛶ Fullscreen Game-OS Mode ON");
    } else {
      document.exitFullscreen?.().catch(() => {});
      showHudToast?.("⛶ Exited Fullscreen Mode");
    }
  };

  const toggleFocusDim = () => {
    const on = document.documentElement.classList.toggle("is-focus-dim");
    showHudToast?.(on ? "🌙 Focus Dim Mode ON" : "🌙 Focus Dim Mode OFF");
  };

  document.querySelectorAll("#global-quick-dock .gqd-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const act = btn.dataset.gqd;
      if (act === "top") {
        window.scrollTo({ top: 0, behavior: "smooth" });
        document.querySelector(".os-view.is-active")?.scrollTo?.({ top: 0, behavior: "smooth" });
      } else if (act === "focus") toggleFocusDim();
      else if (act === "font") cycleFont();
      else if (act === "full") toggleFullscreen();
    });
  });

  // Global #5, #14, #30: Global Shortcuts (? Cheat Sheet, Alt+F Fullscreen, Alt+D Dim, Alt+S Share Tab)
  window.addEventListener("keydown", (e) => {
    const tag = (e.target?.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || e.target?.isContentEditable) return;
    if (e.key === "?") {
      showHudToast?.("⌨️ HOTKEYS: 1–5 Tabs · ⌘K Palette · Alt+1–4 Cockpit · Alt+8 8-Ball · Alt+F Full · Alt+D Dim · Alt+H Contrast · Alt+S Share");
    } else if (e.altKey && e.key.toLowerCase() === "f") {
      e.preventDefault();
      toggleFullscreen();
    } else if (e.altKey && e.key.toLowerCase() === "d") {
      e.preventDefault();
      toggleFocusDim();
    } else if (e.altKey && e.key.toLowerCase() === "s") {
      e.preventDefault();
      const activeId = document.querySelector(".os-view.is-active")?.id || "home";
      const url = `${window.location.origin}${window.location.pathname}#${activeId}`;
      window.copyYetoText(url);
      showHudToast?.(`🔗 Copied direct tab link: #${activeId}`);
    }
  });

  // Global #6 & #7: Deep-Link Hash Activation + Browser Back/Forward Sync
  const validViews = new Set(["home", "work", "services", "about", "contact"]);
  const syncFromHash = () => {
    const h = (window.location.hash || "").replace("#", "").toLowerCase();
    if (validViews.has(h)) {
      document.querySelector(`a[data-nav="${h}"]`)?.click();
    }
  };
  if (window.location.hash) setTimeout(syncFromHash, 180);
  window.addEventListener("hashchange", syncFromHash);

  // Global #9: External Link Security Hardening
  document.querySelectorAll('a[target="_blank"]').forEach((a) => {
    const rel = (a.getAttribute("rel") || "").toLowerCase();
    if (!rel.includes("noopener")) a.setAttribute("rel", `${rel} noopener noreferrer`.trim());
  });

  // Global #11: Gentle Idle Welcome-Back Spark (90s)
  let idleTimer = null;
  let wasIdle = false;
  const resetIdle = () => {
    if (wasIdle) {
      wasIdle = false;
      showHudToast?.("👋 Welcome back to YETO-OS!");
    }
    clearTimeout(idleTimer);
    idleTimer = setTimeout(() => { wasIdle = true; }, 90000);
  };
  ["pointerdown", "keydown"].forEach((ev) => window.addEventListener(ev, resetIdle, { passive: true }));
  resetIdle();

  // Global #12: Battery-Aware Eco Mode (< 20% unplug -> Turbo)
  try {
    navigator.getBattery?.().then((bat) => {
      if (bat && !bat.charging && bat.level <= 0.2) {
        document.documentElement.classList.add("is-turbo-mode");
      }
    }).catch(() => {});
  } catch { /* ignore */ }

  // Global #16: Smooth Lazy-Image Reveal
  document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
    img.setAttribute("data-img-fade", "1");
    if (img.complete) img.classList.add("is-loaded");
    else img.addEventListener("load", () => img.classList.add("is-loaded"), { once: true });
  });

  // Global #17: Contact Form Unsaved-Draft Auto-Save
  const contactForm = document.querySelector("#contact form");
  if (contactForm) {
    const fields = contactForm.querySelectorAll("input[name], textarea[name]");
    fields.forEach((f) => {
      const k = `yeto-draft-${f.name}`;
      try {
        const saved = localStorage.getItem(k);
        if (saved && !f.value) f.value = saved;
      } catch { /* ignore */ }
      f.addEventListener("input", () => {
        try { localStorage.setItem(k, f.value); } catch { /* ignore */ }
      }, { passive: true });
    });
    contactForm.addEventListener("submit", () => {
      fields.forEach((f) => { try { localStorage.removeItem(`yeto-draft-${f.name}`); } catch { /* ignore */ } });
    });
  }

  // Global #18: Auto-Sync Copyright Year
  const yr = String(new Date().getFullYear());
  document.querySelectorAll(".js-year").forEach((el) => { el.textContent = yr; });

  // Global #21: Header Scroll-Shadow Elevation
  const header = document.querySelector(".site-header");
  if (header) {
    window.addEventListener("scroll", () => {
      header.classList.toggle("is-scrolled", window.scrollY > 12);
    }, { passive: true });
  }

  // Global #22: Dynamic Mobile Browser Theme-Color Meta Sync
  const themeColors = { blue: "#070b18", emerald: "#061a16", crimson: "#1a0810", gold: "#17130a" };
  const syncMetaTheme = () => {
    const meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) return;
    const t = document.documentElement.getAttribute("data-theme") || "blue";
    meta.setAttribute("content", themeColors[t] || "#070b18");
  };
  new MutationObserver(syncMetaTheme).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  syncMetaTheme();

  // Global #28 & #29: Boot Telemetry & Graceful Error Guard
  window._yetoBootMs = Math.round(performance.now() - bootStart);
  window.addEventListener("error", () => { /* graceful non-blocking guard */ });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initGlobal30Features);
} else {
  initGlobal30Features();
}


/* ==========================================================================
   MOTIONSITES-INSPIRED INTERACTIVE CONTROLS (SEGMENTED CAPSULE, EDGE RAIL,
   POINTER RIM SPOTLIGHT & PROGRESSIVE HOVER MICRO-HUD)
   ========================================================================== */
function initMotionSitesShowcase() {
  if (window._yetoMotionSitesBound) return;
  window._yetoMotionSitesBound = true;

  // 1. Sliding Active Capsule inside Segmented Filter Bar
  const track = document.querySelector(".ms-seg-track");
  const indicator = document.getElementById("ms-seg-indicator");
  const pills = track ? Array.from(track.querySelectorAll(".filter-pill")) : [];

  const moveIndicator = (targetBtn) => {
    if (!track || !indicator || !targetBtn) return;
    const tr = track.getBoundingClientRect();
    const br = targetBtn.getBoundingClientRect();
    if (!br.width) return;
    indicator.style.width = `${Math.round(br.width)}px`;
    indicator.style.transform = `translate3d(${Math.round(br.left - tr.left - 4)}px, 0, 0)`;
  };

  pills.forEach((p) => {
    p.addEventListener("click", () => {
      requestAnimationFrame(() => moveIndicator(p));
    });
  });

  // Position indicator once Work tab is visible or window resizes
  const syncActivePill = () => {
    const active = track?.querySelector(".filter-pill.is-active") || pills[0];
    if (active) moveIndicator(active);
  };
  setTimeout(syncActivePill, 150);
  window.addEventListener("resize", syncActivePill, { passive: true });
  document.querySelectorAll('a[data-nav="work"], button[data-p2-tab="work"]').forEach((el) => {
    el.addEventListener("click", () => setTimeout(syncActivePill, 120));
  });

  // 2. Edge-Faded Horizontal Category Rail + Chevron Scroller
  const rail = document.getElementById("ms-cat-rail");
  const railNext = document.getElementById("ms-rail-next");
  railNext?.addEventListener("click", () => {
    if (!rail) return;
    const atEnd = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 8;
    rail.scrollTo({ left: atEnd ? 0 : rail.scrollLeft + 180, behavior: "smooth" });
    if (typeof playHudBlip === "function") playHudBlip(760, 0.035, "sine");
  });

  // Clicking a quick brand chip opens its spec modal or focuses the matching card
  document.querySelectorAll("#ms-cat-rail [data-ms-jump]").forEach((chip) => {
    chip.addEventListener("click", () => {
      const id = chip.dataset.msJump;
      const specBtn = document.querySelector(`[data-project-id="${id}"]`);
      if (specBtn) {
        specBtn.click();
      } else {
        const card = document.querySelector(`.facecard[data-id*="${id}"], .facecard[data-project*="${id}"]`);
        if (card) {
          card.scrollIntoView({ behavior: "smooth", block: "center" });
          card.click();
        }
      }
      if (typeof playHudBlip === "function") playHudBlip(840, 0.04, "sine");
    });
  });

  // 3. Pointer-Tracking Obsidian Spotlight + Progressive Hover Micro-HUD on Facecards
  const attachCardPolish = () => {
    const isFinePointer = window.matchMedia?.("(pointer: fine)")?.matches;
    document.querySelectorAll("#facecard-grid .facecard").forEach((card) => {
      if (card.dataset.msPolished === "1") return;
      card.dataset.msPolished = "1";

      // Add Progressive Hover Micro-HUD badge if not already present
      if (!card.querySelector(".ms-card-hud")) {
        const hud = document.createElement("span");
        hud.className = "ms-card-hud";
        hud.textContent = "INSPECT ↗";
        card.appendChild(hud);
      }

      if (isFinePointer) {
        let rafPending = false;
        card.addEventListener("pointermove", (e) => {
          if (rafPending) return;
          rafPending = true;
          requestAnimationFrame(() => {
            const r = card.getBoundingClientRect();
            card.style.setProperty("--ms-x", `${Math.round(e.clientX - r.left)}px`);
            card.style.setProperty("--ms-y", `${Math.round(e.clientY - r.top)}px`);
            rafPending = false;
          });
        }, { passive: true });
      }
    });
  };

  attachCardPolish();
  const grid = document.getElementById("facecard-grid");
  if (grid) {
    new MutationObserver(attachCardPolish).observe(grid, { childList: true });
  }
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initMotionSitesShowcase);
} else {
  initMotionSitesShowcase();
}
