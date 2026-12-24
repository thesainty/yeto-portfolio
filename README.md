# YETO — Creative Director Portfolio

Bold, Swiss-inspired creative portfolio website for **Jacinto "Yeto" Aberasturi Jr.**, built with pure HTML, CSS, and vanilla JavaScript — zero build step, mobile-responsive, and ready for Netlify + GitHub.

## Palette & Style
- **White** (`#FFFFFF`) & **Studio Surface** (`#F4F5F7`)
- **Ink Black** (`#09090B`)
- **Electric Blue** (`#0047FF`)
- **Signal Red Accents** (`#FF2400`)

## How to Customize

1. **Add Your Portrait Photo**
   - Save your portrait image as `assets/portrait.jpg` (4:5 aspect ratio recommended).
   - In `index.html`, replace the `<div class="portrait-placeholder">...</div>` block with:
     ```html
     <img src="assets/portrait.jpg" alt="Jacinto Yeto Aberasturi Jr." class="portrait-img" />
     ```
2. **Edit Projects, Services, or Experience**
   - Open `app.js` and edit the `PROJECTS`, `SERVICES`, or `EXPERIENCE` arrays at the top of the file.
   - Two editable placeholder slots (`editable-slot-01` and `editable-slot-02`) are ready for new case studies.
3. **Contact Form (Netlify Forms)**
   - The contact form is pre-configured with `data-netlify="true"` and spam honeypot protection. Enable Forms in Netlify site settings to receive submissions automatically.
