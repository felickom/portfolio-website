# portfolio-website

A simple, responsive single-page portfolio website for **Felic Komarno** (`.NET / Software Developer`).

It uses plain HTML, CSS, JavaScript, and Bootstrap 5—no build tools or frameworks required.

## What's Inside

- **Navbar (`#home`)** — Sticky dark top bar that highlights the active section as you scroll (`Home`, `Projects`, `About`).
- **Projects (`#projects`)** — A `3×2` responsive card grid. Clicking any card opens a popup modal with full details (company, tech stack, highlights, and documentation link).
- **About Me (`#about`)** — Profile photo, short bio, contact details, and a quick snapshot of experience, education, and core skills.
- **Footer** — Simple dark bar at the bottom.

## Featured Projects & Certification

| # | Title | Summary |
|---|-------|---------|
| 1 | **CRM** | Management platform with role-based menus, SLA ticketing, opportunity tracking, automated daily renewals, and Syncfusion Excel exports. |
| 2 | **iPay88 Payment Integration** | End-to-end payment gateway integration with automated confirmation and status reconciliation across 13 live production transactions (100% success rate). |
| 3 | **Permintaan Jasa** | Internal workflow system for PJ, SPK, and Berita Acara with JWT login, BCrypt hashing, and role-based access control. |
| 4 | **AWS Developer Associate** | Verified AWS Certified Developer – Associate badge for cloud app development, serverless, and deployment skills. |
| 5 | **Automated Reports (PDF / Excel)** | Reporting automation that exports application data directly into formatted PDF and Excel files using Crystal Reports and Syncfusion. |
| 6 | **EDC & XML Automation** | Electronic Data Capture (EDC) integration, C# XML parsing optimization, and PHP 7 (Destoon) customizations. |

## How the Files Work

```text
portfolio-website/
├── index.html          # Main page layout, project cards, modals, and About Me content
├── assets/
│   ├── css/
│   │   └── style.css   # Colors, typography, card shadows, hover effects, and fade-in styles
│   ├── js/
│   │   └── main.js     # Scroll-spy navbar highlight, card fade-in animation, mobile menu close
│   └── img/
│       ├── AWS.png     # AWS certification badge image
│       ├── foto.jpg    # Profile photo in the About Me section
│       └── project-*.svg # Thumbnail graphics for the project cards
├── LICENSE
└── README.md
```

## Quick Guide to Customize

1. **Change text or projects** — Edit the card titles, descriptions, and modal content in `index.html`.
2. **Swap images** — Replace files inside `assets/img/` and update the matching `src="..."` path in `index.html`.
3. **Adjust colors or spacing** — Edit the CSS variables at the top of `assets/css/style.css` (`--dark-bg`, `--red-start`, `--red-end`, `--light-bg`).
4. **Run locally** — Open `index.html` directly in any web browser.

## Contact

- **Email:** felickom@gmail.com
- **LinkedIn:** Felic Komarno (`in/felickom`)

## License

Licensed under the terms of the [LICENSE](LICENSE) file in this repository.
