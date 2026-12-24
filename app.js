/* ==========================================================================
   YETO® Portfolio — Visual Content, Motion & Interactions
   Edit PROJECTS, SERVICES, and EXPERIENCE below to update your site anytime.
   ========================================================================== */

const PROJECTS = [
  {
    id: "hesreal-equipment",
    title: "HESREAL Equipment Rental",
    category: "branding",
    badge: "Heavy Equipment · B2B",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    image: "assets/project-hesreal.jpg",
    featured: true,
    summary:
      "Fleet spec sheets, rental catalogs, and equipment showcase reels engineered for B2B contractors and logistics teams in Cebu.",
    deliverables: [
      "Fleet specification sheets & rental catalogs",
      "Operator demos & heavy equipment showcase reels",
      "Consistent brand templates via Meta Business Suite",
    ],
    tags: ["Catalogs", "Spec Sheets", "Reels"],
    liveUrl: "https://www.facebook.com/hesrealequipment",
    liveLabel: "Visit Facebook Page ↗",
  },
  {
    id: "aplus-towing",
    title: "A-Plus Towing Services",
    category: "digital",
    badge: "24/7 Emergency Ops",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    image: "assets/project-aplus.jpg",
    featured: false,
    summary:
      "High-contrast 24/7 hotline posters, rescue spotlights, and boosted local Meta campaigns built for instant roadside response.",
    deliverables: [
      "24/7 emergency hotline graphics & trust badges",
      "Roadside rescue videos & rapid-response reels",
      "Geotargeted Meta ads across Cebu & Visayas",
    ],
    tags: ["Hotline Posters", "Meta Ads", "Reels"],
    liveUrl: "https://www.facebook.com/aplustowingservices",
    liveLabel: "Visit Facebook Page ↗",
  },
  {
    id: "rockmaster-dev",
    title: "Rockmaster Dev Corp",
    category: "branding",
    badge: "Sand & Aggregates",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    image: "assets/project-rockmaster.jpg",
    featured: false,
    summary:
      "Structured bulk aggregate promos, grade spec infographics, and convoy showcases for construction supply buyers.",
    deliverables: [
      "Bulk aggregate pricing charts & promos",
      "Material grade specification infographics",
      "Stockpile updates & logistics photography",
    ],
    tags: ["Price Charts", "Infographics", "Photo"],
    liveUrl: "https://www.facebook.com/RockmasterDevCorp",
    liveLabel: "Visit Facebook Page ↗",
  },
  {
    id: "pump-n-go",
    title: "Pump n' Go Fuel Supply",
    category: "digital",
    badge: "Bulk Commercial Fuel",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    image: "assets/project-pumpngo.jpg",
    featured: false,
    summary:
      "Direct B2B commercial diesel rate sheets, fleet fueling promos, and safety compliance visuals for transport clients.",
    deliverables: [
      "Commercial diesel price sheets & delivery notices",
      "Fleet refueling campaign graphics",
      "Scheduled multi-channel Meta publishing",
    ],
    tags: ["Diesel Sheets", "Delivery Banners"],
    liveUrl: "https://www.facebook.com/PumpnGoFuel",
    liveLabel: "Visit Facebook Page ↗",
  },
  {
    id: "spacedepot-ph",
    title: "SpaceDepot.ph Real Estate",
    category: "digital",
    badge: "Commercial Warehousing",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    image: "assets/project-spacedepot.jpg",
    featured: false,
    summary:
      "Commercial warehouse leasing listings, property walkthrough videos, site maps, and tenant acquisition campaigns.",
    deliverables: [
      "Warehouse listing cards & lease highlight decks",
      "Site tour videos & location map graphics",
      "Lead-generation Meta campaign management",
    ],
    tags: ["Listings", "Site Tours", "Maps"],
    liveUrl: "https://www.facebook.com/spacedepot.ph",
    liveLabel: "Visit Facebook Page ↗",
  },
  {
    id: "abs-hosaku",
    title: "Applied Bio-Solutions (Hosaku)",
    category: "branding",
    badge: "Agri-Biotech Venture",
    year: "2015 – 2023",
    role: "Co-Founder / Sales & Marketing Head",
    image: "assets/project-hosaku.jpg",
    featured: false,
    summary:
      "Brand positioning, farmer education materials, and nationwide dealer outreach for Hosaku microbial inoculant.",
    deliverables: [
      "Product positioning & farmer field guides",
      "Dealer pitch decks & trade partnership collateral",
      "Sustainable agriculture brand storytelling",
    ],
    tags: ["Positioning", "Venture", "Education"],
    liveUrl: "https://www.facebook.com/ABSHosaku",
    liveLabel: "Visit Facebook Page ↗",
  },
  {
    id: "editable-slot-01",
    title: "Next Case Study [Editable Slot]",
    category: "template",
    badge: "Editable Placeholder",
    year: "Add Year",
    role: "Drop in your next branding or design project",
    image: "",
    featured: false,
    summary:
      "Ready-to-edit project slot. Drop an image into assets/ and update this item in app.js — no invented clients or fake metrics.",
    deliverables: [
      "Add your real project deliverables here",
      "Attach a live link, Canva deck, or Behance showcase",
    ],
    tags: ["Editable Slot", "Ready for Upload"],
    liveUrl: "",
    liveLabel: "",
  },
];

const SERVICES = [
  {
    title: "Brand Identity",
    desc: "Distinctive marks and cohesive visual systems built to scale across single or multi-brand groups.",
    items: ["Logo & vector marks", "Brand guidelines", "Multi-brand systems"],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  },
  {
    title: "Graphic Design",
    desc: "High-impact social graphics, catalogs, pitch decks, and print-ready commercial collateral.",
    items: ["Posters & price sheets", "Catalogs & pitch decks", "Photo restoration"],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
  },
  {
    title: "Digital Campaigns",
    desc: "End-to-end Meta Business Suite operations from concept hooks and ads to weekly analytics.",
    items: ["Campaign concepts", "Meta ads & boosting", "Calendars & insights"],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  },
  {
    title: "Video & AI Visuals",
    desc: "Fast-turnaround short-form reels, on-site photography, and prompt-engineered AI concepts.",
    items: ["CapCut short-form reels", "Equipment & site photo", "AI concept mockups"],
    icon: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2" ry="2"/></svg>`,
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
      "Supported data validation, legacy record auditing, and workflow coordination for Cebu International Airport's enterprise SAP migration.",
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
   Init & Motion
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderProjects("all");
  renderServices();
  renderExperience();
  initFilters();
  initMobileMenu();
  initEarlierRolesToggle();
  initDialog();
  initCopyEmail();
  initContactForm();
  initScrollReveal();
  initCounters();
  initHeroParallax();
});

function renderProjects(filter) {
  const grid = document.getElementById("work-grid");
  if (!grid) return;

  const list =
    filter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === filter);

  grid.innerHTML = "";

  list.forEach((project, idx) => {
    const card = document.createElement("article");
    const isFeatured = filter === "all" && project.featured && idx === 0;
    card.className = `work-card${isFeatured ? " is-featured" : ""}`;
    card.dataset.projectId = project.id;
    card.setAttribute("tabindex", "0");
    card.setAttribute("role", "button");
    card.setAttribute("aria-label", `View ${project.title}`);

    const mediaHtml = project.image
      ? `
        <div class="work-media">
          <img src="${project.image}" alt="${project.title}" class="work-img" loading="${idx === 0 ? "eager" : "lazy"}" />
          <span class="work-badge">${project.badge}</span>
          <span class="work-open-dot" aria-hidden="true">↗</span>
        </div>
      `
      : `
        <div class="work-media is-slot">
          <div class="slot-inner">
            <div class="slot-plus">+</div>
            <strong>Drop New Project Here</strong>
            <span>Replace image &amp; copy in app.js</span>
          </div>
          <span class="work-badge">${project.badge}</span>
        </div>
      `;

    card.innerHTML = `
      ${mediaHtml}
      <div class="work-info">
        <div>
          <div class="work-meta-row">
            <span>${project.badge}</span>
            <span>${project.year}</span>
          </div>
          <h3 class="work-title">${project.title}</h3>
          <p class="work-desc">${project.summary}</p>
        </div>
        <div class="work-tags-row">
          ${project.tags.map((t) => `<span class="work-tag">${t}</span>`).join("")}
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

function renderServices() {
  const grid = document.getElementById("services-grid");
  if (!grid) return;

  grid.innerHTML = SERVICES.map(
    (s, i) => `
      <article class="service-card reveal" style="--reveal-delay: ${i * 0.07}s">
        <div class="service-icon" aria-hidden="true">${s.icon}</div>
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
      buttons.forEach((b) => {
        b.classList.remove("is-active");
        b.setAttribute("aria-selected", "false");
      });
      btn.classList.add("is-active");
      btn.setAttribute("aria-selected", "true");
      renderProjects(btn.dataset.filter || "all");
    });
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
  const workGrid = document.getElementById("work-grid");
  const visualWrap = document.getElementById("dialog-visual-wrap");
  const dialogImg = document.getElementById("dialog-img");
  if (!dialog || !closeBtn || !workGrid) return;

  let lastTrigger = null;

  const openProject = (id, trigger) => {
    const project = PROJECTS.find((p) => p.id === id);
    if (!project) return;
    lastTrigger = trigger;

    if (project.image) {
      visualWrap.style.display = "block";
      dialogImg.src = project.image;
      dialogImg.alt = project.title;
    } else {
      visualWrap.style.display = "none";
    }

    document.getElementById("dialog-category").textContent = `${project.badge} · ${project.year}`;
    document.getElementById("dialog-title").textContent = project.title;
    document.getElementById("dialog-role").textContent = project.role;
    document.getElementById("dialog-summary").textContent = project.summary;
    document.getElementById("dialog-deliverables").innerHTML = project.deliverables
      .map((d) => `<li>${d}</li>`)
      .join("");

    const actionsEl = document.getElementById("dialog-actions");
    actionsEl.innerHTML = "";

    if (project.liveUrl) {
      const liveLink = document.createElement("a");
      liveLink.className = "btn-pill btn-blue";
      liveLink.href = project.liveUrl;
      liveLink.target = "_blank";
      liveLink.rel = "noopener noreferrer";
      liveLink.textContent = project.liveLabel || "Visit Live Page ↗";
      actionsEl.appendChild(liveLink);
    }

    const inquireLink = document.createElement("a");
    inquireLink.className = "btn-pill btn-red";
    inquireLink.href = "#contact";
    inquireLink.textContent = "Start a Similar Project →";
    inquireLink.addEventListener("click", () => dialog.close());
    actionsEl.appendChild(inquireLink);

    dialog.showModal();
  };

  workGrid.addEventListener("click", (event) => {
    const card = event.target.closest("[data-project-id]");
    if (card) openProject(card.dataset.projectId, card);
  });

  workGrid.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      const card = event.target.closest("[data-project-id]");
      if (card) {
        event.preventDefault();
        openProject(card.dataset.projectId, card);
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

function initScrollReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  els.forEach((el) => obs.observe(el));
}

function initCounters() {
  const counters = document.querySelectorAll(".counter");
  if (!counters.length) return;

  const animate = (el) => {
    const target = Number(el.dataset.target || 0);
    const duration = 900;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = String(Math.round(eased * target));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };

  if (!("IntersectionObserver" in window)) {
    counters.forEach((c) => (c.textContent = c.dataset.target || "0"));
    return;
  }

  const obs = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animate(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((c) => obs.observe(c));
}

function initHeroParallax() {
  const stage = document.getElementById("portrait-stage");
  if (!stage || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  document.addEventListener("mousemove", (event) => {
    if (window.innerWidth < 900) return;
    const x = (event.clientX / window.innerWidth - 0.5) * 14;
    const y = (event.clientY / window.innerHeight - 0.5) * 10;
    stage.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  });
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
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
        statusEl.classList.add("is-success");
        statusEl.textContent = "Message sent! Yeto will reply soon.";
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
