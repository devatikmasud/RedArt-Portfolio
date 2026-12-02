# Digital Art Portfolio

A responsive, multi-page portfolio and shop website for digital artists, customized and maintained by **Atik Masud**.

The project started from a ThemeForest HTML template and was reorganised, cleaned up and extended with a white/black theme switcher and light motion, with the goal of a lightweight static site that is easy to read, edit and deploy.

---

## Table of contents

1. [Overview](#overview)
2. [Features](#features)
3. [Tech stack](#tech-stack)
4. [Project structure](#project-structure)
5. [How the site was built](#how-the-site-was-built)
6. [Theme switcher (white / black)](#theme-switcher-white--black)
7. [Responsive design](#responsive-design)
8. [Animations](#animations)
9. [Performance and cleanup](#performance-and-cleanup)
10. [Running locally](#running-locally)
11. [Customizing](#customizing)
12. [Credits and licences](#credits-and-licences)

---

## Overview

A static website (no backend, no build step) with 20 pages:

| Area | Pages |
|------|-------|
| Main | Home, About, Contact |
| Gallery | Gallery grid, three gallery-detail layouts (full width, left sidebar, right sidebar) |
| Shop | Product listing, product detail, cart, checkout |
| Blog | Blog list, three blog-detail layouts |
| UI reference | Buttons, tabs/accordions, typography, columns, progress bars |

## Features

- Fully static, works by opening `index.html`
- Responsive layout from 320 px phones up to wide desktops
- White / black theme switcher in the header, remembered between visits
- Portfolio filtering and masonry gallery (Isotope)
- Lightbox image viewer (prettyPhoto)
- Image sliders (bxSlider)
- Contact and newsletter forms with client-side validation
- Light, minimal animations that respect the "reduce motion" setting
- Clean, organised assets: `css/`, `js/`, `images/`, `fonts/.`

## Tech stack

- HTML5
- CSS3 (custom properties, flexbox, media queries)
- JavaScript with jQuery 1.11
- Font Awesome 4 icons
- Libraries: Isotope, bxSlider, prettyPhoto, jQuery Validate, Raphael, Morris, Sparkline, and a few small jQuery plugins

## Project structure

    Digital_Art_Portfolio/
    ├── index.html, about.html, contact.html, ...   page files
    ├── css/
    │   ├── style.css          base layout and components
    │   ├── responsive.css     breakpoints
    │   ├── shortcodes.css     reusable UI components
    │   ├── skin-red.css       accent colours
    │   ├── dark.css           black theme colours
    │   ├── theme.css          white theme + switcher + motion
    │   └── animations.css, reset.css, font-awesome.min.css, ...
    ├── js/
    │   ├── custom.js          site behaviour
    │   ├── theme.js           theme switcher
    │   └── jQuery and plugins
    ├── images/                all images
    └── fonts/                 icon and web fonts

## How the site was built

1. **Base.** The base is a ThemeForest HTML template ("Red Art" by WeDesignThemes), used as the starting point for layout and components.
2. **Restructure.** Stylesheets were moved into `css/`, scripts into `js/` and images into `images/`. Every file path in the HTML and CSS was updated and then verified, with no missing local references.
3. **Clean-up.** Unused demo files, the demo style picker, tracking scripts, vendor demo links and placeholder contact details were removed. Formatting was normalised in the CSS and JS. Third-party licence headers were kept.
4. **Content and branding.** The footer and year were updated to 2026, and vendor email, website and form actions were replaced with neutral placeholders to be filled in.
5. **Theme system.** A white/black theme switcher was added (see below).
6. **Motion.** A small animation layer was added (see below).
7. **Optimisation.** Images were compressed (about 9.1 MB down to 8.0 MB) and the layout was tested on all 20 pages at five screen widths.
8. **Quality checks.** Pages were checked automatically for horizontal overflow and for low text contrast in both themes, and the issues found were fixed.

## Theme switcher (white / black)

- Two round buttons in the header: white and black.
- `js/theme.js` sets `data-theme` on `<html>`, enables or disables `css/dark.css`, and saves the choice in `localStorage`. The saved theme is applied before the page paints, so there is no flash.
- The black theme uses `dark.css`. The white theme is defined in `css/theme.css` under `html[data-theme="light"]`.
- Default theme: black.
- Buttons have `aria-label` and `aria-pressed` for accessibility and keyboard use.

## Responsive design

- Viewport meta tag on every page and breakpoints in `responsive.css`.
- Images and media use `max-width: 100%`, and tables never push the page wider than the screen.
- On small screens the menu collapses into a toggle, and the theme switcher sits next to it.
- Tested at 320, 375, 768, 1024 and 1366 px. Please also test on real devices before publishing.

## Animations

- Page fade-in on load
- Smooth colour transition when switching theme
- Hover lift on buttons, gallery items and blog cards, with a slight image zoom
- All motion is disabled for users with `prefers-reduced-motion`

## Performance and cleanup

- No backend or build tools
- Compressed images
- Removed unused scripts and files
- Deferred work kept to a minimum: no tracking and no remote analytics

## Running locally

Open `index.html` in a browser. Or serve the folder:

    python3 -m http.server 8000

Then visit `http://localhost:8000`.

## Customizing

- **Accent colour:** change the colour values in `css/skin-red.css`.
- **Black theme colours:** edit `css/dark.css`.
- **White theme colours:** edit the `html[data-theme="light"]` rules in `css/theme.css`.
- **Default theme:** change `'dark'` in `js/theme.js` to `'light'`.
- **Contact details and forms:** replace `hello@example.com`, `example.com` and the form `action="#"` values with real ones.
- **Images:** replace files in `images/` and keep the same file names, or update the HTML.
- **Maps:** the contact page expects the Google Maps script. Add your own API key if needed.

## Credits and licences
- **Libraries:** jQuery, Isotope, bxSlider, prettyPhoto, jQuery Validate, Raphael, Morris, Sparkline, Font Awesome and others keep their own licences. The licence headers inside the files are intentionally left in place.
- **Artwork and photos:** the images in the template are demo images. Replace them with your own artwork, or confirm you have the right to use them.
- **Customization, theme system, animations and maintenance:**  Atik Masud.

## Author

**Atik Masud**
