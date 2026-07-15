# Portfolio-VanillaJS

Personal portfolio site for **Kritika Modi** — Backend Developer.

Built with **HTML5**, **CSS3**, and **vanilla JavaScript** (no frameworks, no build step).

## What’s included

- Hero with clear CTAs and social links  
- About, In Production, Experience, Projects (incl. RideShare screenshot gallery)  
- Education, Leadership, Skills, Certifications, Achievements  
- Contact form (opens your email client via `mailto:`)  
- Resume download: `Portfolio-VanillaJS/KritikaModi_CV.docx`

## Project structure

```
Portfolio-VanillaJS/
├── index.html
├── style.css
├── script.js
├── KritikaModi_CV.docx
└── images/
    ├── profile.jpg          # About photo
    ├── projects/            # RideShare UI screenshots
    └── …
README.md
```

## Live site

Once GitHub Pages is enabled, the site is published at:

**https://kritikamodi-17.github.io/Portfolio-VanillaJS/**

Deploys automatically from the `main` branch via GitHub Actions (`.github/workflows/deploy-pages.yml`).

## Run locally

From the repo root:

```bash
cd Portfolio-VanillaJS
python3 -m http.server 8765
```

Open [http://127.0.0.1:8765](http://127.0.0.1:8765) in your browser.

You can also open `Portfolio-VanillaJS/index.html` directly, but a local server is recommended so assets and downloads resolve correctly.

## Customization notes

- Content lives in `index.html` (hardcoded — no CMS).  
- Visual tokens (colors, type, spacing) live in `:root` in `style.css`.  
- Smooth scroll, mobile menu, contact mailto, and scroll reveals are in `script.js`.

## License

Personal portfolio — use for your own site as needed.
