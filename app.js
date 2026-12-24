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
  {
    id: "editable-slot-01",
    title: "Add New Brand [Editable Slot]",
    category: "template",
    categoryLabel: "Editable Facecard",
    year: "Add Year",
    role: "Drop logo in assets/logos/ & edit in app.js",
    monogram: "+",
    logoImage: "",
    logoSlotHint: "",
    shortSub: "Click for quick setup instructions",
    summary:
      "Editable brand facecard slot. Drop your client's logo into assets/logos/ and update this entry in app.js.",
    deliverables: [
      "Replace with real project deliverables",
      "Add Facebook, Instagram, or live website URL",
    ],
    liveUrl: "",
    liveLabel: "",
  },
];

const SERVICES = [
  {
    tier: "TIER S // CODE",
    title: "App Development & Coding",
    desc: "Custom web apps, interactive portfolios, portals, and full-stack tools engineered from UI design to live Netlify & GitHub deployment.",
    items: ["React, TypeScript & modern JS", "Supabase, Firebase & Netlify", "Interactive UI & dashboards"],
    highlight: true,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>`,
  },
  {
    tier: "TIER S // BRAND",
    title: "Brand Identity",
    desc: "Distinctive logos, vector marks, and cohesive brand systems built to hold together across single or multi-brand groups.",
    items: ["Logo & vector marks", "Visual guidelines & lockups", "Multi-brand consistency"],
    highlight: false,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  },
  {
    tier: "TIER A // VISUAL",
    title: "Graphic Design",
    desc: "High-hierarchy social graphics, catalogs, pitch decks, price sheets, and crisp photo editing & restoration.",
    items: ["Banners, flyers & price sheets", "Catalogs & pitch decks", "Photo editing & restoration"],
    highlight: false,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/></svg>`,
  },
  {
    tier: "TIER S // GROWTH",
    title: "Digital Campaigns & Meta",
    desc: "Full-cycle Meta Business Suite command: multi-page calendars, boosted ads, geotargeting, inbox triage, and weekly insights.",
    items: ["Campaign concepts & hooks", "Meta Ads & boosting", "Multi-page analytics"],
    highlight: false,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  },
  {
    tier: "TIER A // MOTION",
    title: "Video & AI Visuals",
    desc: "Short-form CapCut reels, on-site equipment & property photography, and prompt-engineered AI concept visuals.",
    items: ["Short-form reels & demos", "Commercial photography", "AI-assisted concept renders"],
    highlight: false,
    icon: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
  },
  {
    tier: "TIER A // WEB",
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
  initGsapAnimations();
});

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
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `Inspect ${brand.title}`);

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
      <div class="facecard-logo-box">${logoHtml}</div>
      <div class="facecard-info">
        <span class="facecard-cat">${brand.categoryLabel}</span>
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
  const grid = document.getElementById("services-grid");
  if (!grid) return;

  grid.innerHTML = SERVICES.map(
    (s) => `
      <article class="service-card${s.highlight ? " is-highlight" : ""} gsap-service">
        <div class="service-top">
          <div class="service-icon" aria-hidden="true">${s.icon}</div>
          <span class="service-tier">${s.tier}</span>
        </div>
        <h3 class="service-title">${s.title}</h3>
        <p class="service-desc">${s.desc}</p>
        <ul class="service-list">
          ${s.items.map((item) => `<li>${item}</li>`).join("")}
        </ul>
      </article>
    `
  ).join("");
}

function renderExperience() {
  const listEl = document.getElementById("experience-list");
  if (!listEl) return;

  listEl.innerHTML = EXPERIENCE.map(
    (item) => `
      <li class="exp-card${item.earlier ? " is-hidden" : ""}" data-earlier="${item.earlier}">
        <span class="exp-period">${item.period}</span>
        <h4 class="exp-role">${item.role}</h4>
        <p class="exp-org">${item.org}</p>
        <p class="exp-summary">${item.summary}</p>
      </li>
    `
  ).join("");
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
    });
  });
}

function initSfxToggle() {
  const btn = document.getElementById("sfx-toggle");
  const label = document.getElementById("sfx-label");
  if (!btn || !label) return;

  btn.addEventListener("click", () => {
    sfxEnabled = !sfxEnabled;
    btn.setAttribute("aria-pressed", String(sfxEnabled));
    label.textContent = sfxEnabled ? "SFX ON" : "SFX OFF";
    if (sfxEnabled) playHudBlip(880, 0.08, "sine");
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
  const portrait = document.getElementById("portrait-stage");
  const glow = document.getElementById("cursor-glow");
  if (window.innerWidth >= 900) {
    const px = portrait ? gsap.quickTo(portrait, "x", { duration: 0.45, ease: "power3" }) : null;
    const py = portrait ? gsap.quickTo(portrait, "y", { duration: 0.45, ease: "power3" }) : null;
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
   Lightweight Ambient Cyber-Particle Canvas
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

  const tick = () => {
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
  if (!form || !statusEl || !submitBtn) return;

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    statusEl.className = "form-status";
    statusEl.textContent = "";

    const name = form.elements.name.value.trim();
    const email = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    if (!name || !email || !email.includes("@") || !message) {
      statusEl.classList.add("is-error");
      statusEl.textContent = "Please fill in your name, valid email, and project brief.";
      return;
    }

    submitBtn.disabled = true;

    try {
      const encoded = new URLSearchParams(new FormData(form)).toString();
      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded,
      });

      if (res.ok) {
        playHudBlip(920, 0.1, "sine");
        statusEl.classList.add("is-success");
        statusEl.textContent = "Transmission sent! Yeto will get back to you soon.";
        form.reset();
      } else {
        throw new Error("Non-OK");
      }
    } catch {
      statusEl.classList.add("is-error");
      statusEl.textContent = "Use live Netlify hosting or email yeto.aberasturi@gmail.com directly.";
    } finally {
      submitBtn.disabled = false;
    }
  });
}
