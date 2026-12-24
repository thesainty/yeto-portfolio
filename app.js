/* ==========================================================================
   YETO Portfolio — Editable Content & Interactions
   Edit PROJECTS, SERVICES, and EXPERIENCE below to update your site anytime.
   No build step required.
   ========================================================================== */

const PROJECTS = [
  {
    id: "hesreal-equipment",
    title: "HESREAL Equipment Rental",
    category: "branding",
    categoryLabel: "Brand Systems & B2B",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    posterTitle: "HEAVY IRON, CLEAR SPECS.",
    posterMeta: "Heavy Equipment · Cebu B2B",
    theme: "theme-blue",
    featured: true,
    summary:
      "Visual direction and social content system for heavy equipment rentals serving contractors and project logistics teams in Cebu.",
    deliverables: [
      "Fleet specification sheets and rental catalogs",
      "Operator demo and equipment showcase reels",
      "Consistent Facebook & Instagram campaign templates via Meta Business Suite",
    ],
    tags: "Catalogs · Spec Sheets · Reels",
    liveUrl: "https://www.facebook.com/hesrealequipment",
    liveLabel: "Visit Facebook Page",
  },
  {
    id: "aplus-towing",
    title: "A-Plus Towing Services",
    category: "digital",
    categoryLabel: "Digital Campaigns",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    posterTitle: "24/7 ROAD RESPONSE",
    posterMeta: "Emergency Roadside Ops",
    theme: "theme-black",
    featured: false,
    summary:
      "High-clarity emergency hotline visuals and boosted local awareness campaigns built for motorists and commercial fleets.",
    deliverables: [
      "24/7 hotline posters engineered for instant mobile legibility",
      "Rescue spotlight graphics and roadside breakdown reels",
      "Geotargeted Meta ads and inbox response coordination",
    ],
    tags: "Hotline Posters · Meta Ads · Reels",
    liveUrl: "https://www.facebook.com/aplustowingservices",
    liveLabel: "Visit Facebook Page",
  },
  {
    id: "rockmaster-dev",
    title: "Rockmaster Dev Corp",
    category: "branding",
    categoryLabel: "Brand Systems & B2B",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    posterTitle: "BULK GRADE & SUPPLY",
    posterMeta: "Sand & Aggregates",
    theme: "theme-light",
    featured: false,
    summary:
      "Structured pricing graphics, aggregate grade sheets, and quarry logistics visuals tailored for construction buyers.",
    deliverables: [
      "Bulk aggregate promo cards and price charts",
      "Grade specification infographics and stockpile updates",
      "Contractor showcase posts and convoy photography",
    ],
    tags: "Price Charts · Infographics · Photo",
    liveUrl: "https://www.facebook.com/RockmasterDevCorp",
    liveLabel: "Visit Facebook Page",
  },
  {
    id: "pump-n-go",
    title: "Pump n' Go Fuel Supply",
    category: "digital",
    categoryLabel: "Digital Campaigns",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    posterTitle: "COMMERCIAL DIESEL",
    posterMeta: "Bulk Fuel Logistics",
    theme: "theme-split",
    featured: false,
    summary:
      "Direct B2B fuel delivery notices, fleet refueling graphics, and safety compliance visuals for commercial transport clients.",
    deliverables: [
      "Diesel rate sheets and delivery schedule banners",
      "Fleet fueling promos and safety compliance graphics",
      "Scheduled Meta Business Suite publishing",
    ],
    tags: "Diesel Sheets · Delivery Banners",
    liveUrl: "https://www.facebook.com/PumpnGoFuel",
    liveLabel: "Visit Facebook Page",
  },
  {
    id: "spacedepot-ph",
    title: "SpaceDepot.ph Real Estate",
    category: "digital",
    categoryLabel: "Digital Campaigns",
    year: "2025 – Present",
    role: "Creative Communications · HESREAL Group",
    posterTitle: "WAREHOUSE LEASING",
    posterMeta: "Commercial Real Estate",
    theme: "theme-black",
    featured: false,
    summary:
      "Tenant acquisition campaigns, property walkthrough videos, and clean listing graphics for commercial warehouse spaces.",
    deliverables: [
      "Warehouse listing graphics and lease highlight decks",
      "Site tour videos and location map visuals",
      "Lead-focused social publishing across Meta channels",
    ],
    tags: "Listings · Site Tours · Maps",
    liveUrl: "https://www.facebook.com/spacedepot.ph",
    liveLabel: "Visit Facebook Page",
  },
  {
    id: "abs-hosaku",
    title: "Applied Bio-Solutions (Hosaku)",
    category: "branding",
    categoryLabel: "Brand Systems & Venture",
    year: "2015 – 2023",
    role: "Co-Founder / Sales & Marketing Head",
    posterTitle: "HOSAKU AGRI-BIOTECH",
    posterMeta: "Microbial Inoculant Venture",
    theme: "theme-blue",
    featured: false,
    summary:
      "Brand positioning, farmer education materials, and nationwide dealer outreach for a Philippine agricultural biotechnology venture.",
    deliverables: [
      "Product positioning and educational field materials",
      "Sales decks for agricultural dealers and cooperatives",
      "Brand storytelling for sustainable soil microbiology",
    ],
    tags: "Positioning · Education · Venture",
    liveUrl: "https://www.facebook.com/ABSHosaku",
    liveLabel: "Visit Facebook Page",
  },
  {
    id: "editable-slot-01",
    title: "Brand Identity Case Study [Editable Slot]",
    category: "template",
    categoryLabel: "Editable Placeholder",
    year: "Add Year",
    role: "Replace with your role & project scope",
    posterTitle: "YOUR NEXT IDENTITY",
    posterMeta: "Drop-in Case Study · Edit in app.js",
    theme: "theme-placeholder",
    featured: false,
    summary:
      "Use this editable slot to showcase a custom logo system, packaging concept, or rebrand. Update the title, summary, and link inside app.js.",
    deliverables: [
      "Logo lockups & typography scale (replace with actual deliverables)",
      "Color palette & brand guidelines sheet",
      "Real-world mockups or live link",
    ],
    tags: "Editable Slot · Branding & Digital",
    liveUrl: "",
    liveLabel: "",
  },
];

const SERVICES = [
  {
    name: "Brand Identity",
    description:
      "Cohesive visual systems that keep a single business — or a multi-brand group — unmistakable across every touchpoint.",
    outputs: [
      "Logo design & vector marks",
      "Brand lockups & visual guidelines",
      "Multi-brand consistency systems",
    ],
  },
  {
    name: "Graphic Design",
    description:
      "Sharp, high-hierarchy print and digital collateral designed for clarity, speed, and real-world commercial use.",
    outputs: [
      "Banners, flyers & price sheets",
      "Rental catalogs & pitch decks",
      "Photo editing & restoration",
    ],
  },
  {
    name: "Digital Campaigns",
    description:
      "Full-cycle social media production and Meta Business Suite operations from concept hook to scheduled delivery and performance review.",
    outputs: [
      "Campaign concepts & social carousels",
      "Meta Business Suite scheduling & ads",
      "Weekly insights & inbox triage",
    ],
  },
  {
    name: "Video & AI Visuals",
    description:
      "Fast-turnaround short-form video, on-site photography, and prompt-engineered AI concept visuals for modern social feeds.",
    outputs: [
      "Short-form reels & demos (CapCut)",
      "Equipment & property photography",
      "AI-assisted concept renders & mockups",
    ],
  },
];

const EXPERIENCE = [
  {
    role: "Creative Communications Staff",
    org: "HESREAL Group of Companies (5-Brand Business Group)",
    period: "Sep 2025 – Present",
    summary:
      "Direct and produce social media graphics, short-form videos, campaign concepts, photography, and AI-assisted visuals across five distinct industries using Canva Pro, CapCut, and Meta Business Suite.",
    earlier: false,
  },
  {
    role: "S4/HANA SAP Migration Project (Project Based)",
    org: "Aboitiz GMR MEGAWIDE Cebu Airport Corporation",
    period: "May 2024 – Aug 2024",
    summary:
      "Supported data validation, legacy record checking, and workflow coordination for Cebu International Airport's enterprise SAP transition.",
    earlier: false,
  },
  {
    role: "Co-Founder / Sales & Marketing Head",
    org: "Applied Bio-Solutions Philippines Inc. (Hosaku)",
    period: "May 2015 – 2023",
    summary:
      "Spearheaded commercialization, product positioning, farmer education, and nationwide distributor partnerships for Hosaku microbial inoculant.",
    earlier: false,
  },
  {
    role: "Business Development Manager",
    org: "PHILAM Life (AIA Group)",
    period: "Sep 2011 – May 2014",
    summary:
      "Handled corporate consultative sales, group benefits presentations, executive consultations, and client policy retention.",
    earlier: false,
  },
  {
    role: "Admin / HR Officer",
    org: "Global Connect eSolutions",
    period: "Nov 2007 – May 2008",
    summary:
      "Managed recruitment screening, new-hire onboarding, 201 file management, and shift attendance tracking.",
    earlier: true,
  },
  {
    role: "Admin Staff",
    org: "Visayan Electric Company (VECO)",
    period: "Mar 2003 – Jan 2006",
    summary:
      "Maintained customer account records, corporate correspondence, and inter-office departmental documentation.",
    earlier: true,
  },
  {
    role: "Personnel Staff / Payroll Assistant",
    org: "Arn Builders Contractor",
    period: "Mar 2001 – Sep 2002",
    summary:
      "Handled construction timekeeping, DTR hours computation, and statutory compliance for on-site personnel.",
    earlier: true,
  },
  {
    role: "Junior Sales",
    org: "Coca-Cola Products Distributor",
    period: "Oct 1999 – Jan 2001",
    summary:
      "Executed territory route visits, store stock checks, merchandising, and retail client relationship development.",
    earlier: true,
  },
];

/* ==========================================================================
   Rendering & UI Behavior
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
    card.className = `project-card${isFeatured ? " is-featured" : ""}`;

    card.innerHTML = `
      <div class="project-visual ${project.theme}" data-project-id="${project.id}" role="button" tabindex="0" aria-label="Open details for ${project.title}">
        <div class="poster-top">
          <span>${project.posterMeta}</span>
          <span class="poster-dot" aria-hidden="true"></span>
        </div>
        <div>
          <div class="poster-display">${project.posterTitle}</div>
          <p class="poster-sub">${project.categoryLabel}</p>
        </div>
      </div>
      <div class="project-body">
        <div>
          <div class="project-meta-line">
            <span>${project.categoryLabel}</span>
            <span>${project.year}</span>
          </div>
          <h3 class="project-title">${project.title}</h3>
          <p class="project-desc">${project.summary}</p>
        </div>
        <div class="project-footer">
          <span class="project-tags">${project.tags}</span>
          <button class="card-action" type="button" data-project-id="${project.id}">
            Inspect Scope
          </button>
        </div>
      </div>
    `;

    grid.appendChild(card);
  });
}

function renderServices() {
  const listEl = document.getElementById("services-list");
  if (!listEl) return;

  listEl.innerHTML = SERVICES.map(
    (service) => `
      <article class="service-row">
        <h3 class="service-name">${service.name}</h3>
        <p class="service-desc">${service.description}</p>
        <ul class="service-outputs">
          ${service.outputs.map((item) => `<li>${item}</li>`).join("")}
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
      <li class="exp-item${item.earlier ? " is-hidden" : ""}" data-earlier="${item.earlier}">
        <div class="exp-top">
          <h4 class="exp-role">${item.role}</h4>
          <span class="exp-period">${item.period}</span>
        </div>
        <p class="exp-org">${item.org}</p>
        <p class="exp-summary">${item.summary}</p>
      </li>
    `
  ).join("");
}

function initFilters() {
  const buttons = document.querySelectorAll(".filter-btn");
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

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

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
    const items = document.querySelectorAll('.exp-item[data-earlier="true"]');
    items.forEach((el) => el.classList.toggle("is-hidden", expanded));
    btn.setAttribute("aria-expanded", String(!expanded));
    btn.textContent = expanded
      ? "Show Earlier Career Roles (1999 – 2008)"
      : "Hide Earlier Career Roles";
  });
}

function initDialog() {
  const dialog = document.getElementById("project-dialog");
  const closeBtn = document.getElementById("dialog-close");
  const workGrid = document.getElementById("work-grid");
  if (!dialog || !closeBtn || !workGrid) return;

  let lastTrigger = null;

  const openProject = (id, trigger) => {
    const project = PROJECTS.find((p) => p.id === id);
    if (!project) return;
    lastTrigger = trigger;

    document.getElementById("dialog-category").textContent = `${project.categoryLabel} · ${project.year}`;
    document.getElementById("dialog-title").textContent = project.title;
    document.getElementById("dialog-role").textContent = project.role;
    document.getElementById("dialog-summary").textContent = project.summary;

    const deliverablesEl = document.getElementById("dialog-deliverables");
    deliverablesEl.innerHTML = project.deliverables.map((d) => `<li>${d}</li>`).join("");

    const actionsEl = document.getElementById("dialog-actions");
    actionsEl.innerHTML = "";

    if (project.liveUrl) {
      const liveLink = document.createElement("a");
      liveLink.className = "btn btn-primary";
      liveLink.href = project.liveUrl;
      liveLink.target = "_blank";
      liveLink.rel = "noopener noreferrer";
      liveLink.textContent = project.liveLabel || "View Live Page";
      actionsEl.appendChild(liveLink);
    }

    const inquireLink = document.createElement("a");
    inquireLink.className = "btn btn-outline";
    inquireLink.href = "#contact";
    inquireLink.textContent = "Discuss a Similar Project";
    inquireLink.addEventListener("click", () => dialog.close());
    actionsEl.appendChild(inquireLink);

    dialog.showModal();
  };

  workGrid.addEventListener("click", (event) => {
    const target = event.target.closest("[data-project-id]");
    if (target) openProject(target.dataset.projectId, target);
  });

  workGrid.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      const target = event.target.closest(".project-visual[data-project-id]");
      if (target) {
        event.preventDefault();
        openProject(target.dataset.projectId, target);
      }
    }
  });

  closeBtn.addEventListener("click", () => dialog.close());

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });

  dialog.addEventListener("close", () => {
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  });
}

function initCopyEmail() {
  const btn = document.getElementById("copy-email-btn");
  if (!btn) return;

  btn.addEventListener("click", async () => {
    const email = btn.dataset.email || "yeto.aberasturi@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
      btn.textContent = "Copied: " + email;
      setTimeout(() => {
        btn.textContent = "Copy Email Address";
      }, 2400);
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
      statusEl.textContent = "Please fill in your name, a valid email address, and project details.";
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";

    try {
      const formData = new FormData(form);
      const encoded = new URLSearchParams(formData).toString();

      const res = await fetch("/", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: encoded,
      });

      if (res.ok) {
        statusEl.classList.add("is-success");
        statusEl.textContent = "Inquiry sent. Yeto will get back to you soon.";
        form.reset();
      } else {
        throw new Error("Non-OK response");
      }
    } catch {
      statusEl.classList.add("is-error");
      statusEl.textContent =
        "Form submission needs live Netlify hosting. You can email yeto.aberasturi@gmail.com directly.";
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Inquiry";
    }
  });
}
