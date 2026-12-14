# Vimal M – Portfolio Website

A plain HTML, CSS and JavaScript website. No build step, no npm, nothing to install.

## Files

```
index.html     page structure and SEO meta tags
style.css      all styles (colours and fonts are at the top, under "Design tokens")
script.js      all behaviour (all text, links, images and icons are at the top, under "config")
images/
  hero.jpg         your photo
  alder-oak/       project 1
  kanya-smile/     project 2
```

## Coding conventions used

- Class names follow BEM: `block__element--modifier` (for example `project-card__title`, `carousel--phone`).
- State classes start with `is-` (`is-open`, `is-visible`, `is-active`, `is-near`).
- IDs are used only as JavaScript hooks (`#menu-toggle`, `#projects`), never for styling.
- `style.css` and `script.js` are divided into numbered sections (see the comment at the top of each file).

## Run it in VS Code

1. Unzip the folder and open it in VS Code (File > Open Folder).
2. Install the extension "Live Server" (by Ritwick Dey).
3. Right-click `index.html` > "Open with Live Server".

Internet is needed while testing, because the fonts (Google Fonts) and the animation library (GSAP) load from a CDN.

## Upload to GitHub and make it live (GitHub Pages)

1. On github.com click New repository. Name it `portfolio` (or `vimal721.github.io` for a root URL). Public. Create.
2. Click "uploading an existing file". Drag in everything INSIDE the unzipped folder (not the zip itself). Commit changes.
3. Settings > Pages > Source: Deploy from a branch > Branch `main`, folder `/ (root)` > Save.
4. After about a minute the site is live at https://vimal721.github.io/portfolio/

Using Git instead:

```
git init
git add .
git commit -m "Portfolio"
git branch -M main
git remote add origin https://github.com/Vimal721/portfolio.git
git push -u origin main
```

## Common edits

- Text, links, services, steps and projects: top of `script.js` (section "config")
- Kanya Smile live link: `url` of that project in `script.js`
- Colours and fonts: top of `style.css` (section "Design tokens")
- Email: `script.js` (copy button) and the link in `index.html`
- Your photo: replace `images/hero.webp` (keep the name)
