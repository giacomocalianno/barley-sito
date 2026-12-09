# Barley Pub – Website with WhatsApp Ordering

A fast, responsive website for **Barley Pub**, a pub in Martina Franca (Italy). Customers can browse the menu and order **takeaway or delivery** straight from their phone. The order is sent to the pub as a ready-to-send **WhatsApp message**, and payment is made on pickup or delivery.

The site is plain **HTML, CSS and JavaScript**: no framework, no build step, no backend and no database. It started from a WordPress export and was rebuilt as a small static site that the pub's staff can update by editing a single file.

> Site content is in Italian, since it is aimed at the pub's local customers.

## Screenshots

![Desktop homepage](docs/screenshots/desktop-home.png)

![Mobile flow: homepage, menu and cart](docs/screenshots/mobile-flow.png)

![Menu category and dish customisation](docs/screenshots/menu-and-extras.png)

*The customer data in the cart screenshot is made up.*

## Features

- **Interactive menu carousel** with categories, swipe/drag navigation on touch and mouse, and expandable cards listing every dish with its price.
- **Cart with extras and variants**: each dish can get extras, a variant and a note. Prices are computed in cents to avoid floating-point errors.
- **WhatsApp checkout**: the order, customer details and total are formatted into a `wa.me` link that opens a pre-filled message. There is no online payment, so there is nothing to host or secure server-side.
- **Order rules enforced in the browser**: delivery fee, minimum order for delivery, order type (delivery or takeaway), requested time within opening hours, and "closed today" handling. Opening hours are evaluated in the `Europe/Rome` time zone, whatever the visitor's time zone.
- **Cart persistence**: the cart is kept in `localStorage`, so a page refresh does not lose it. Prices are re-read from the menu file on load, so a stale cart can never show outdated prices.
- **Adaptive call to action**: the "Order now" button scrolls to the menu when the cart is empty, and turns into "Complete your order (N)" once it has items.
- **Responsive, mobile-first layout** with a black and gold visual identity, custom scrollbars and scroll-triggered fade-ins and parallax. Animations are disabled for visitors who prefer reduced motion.
- **Accessible details**: native `<dialog>` elements for the cart and extras, labelled controls, keyboard-friendly carousel buttons.

## Tech and design decisions

| Decision | Why |
|---|---|
| Plain HTML/CSS/JS, global scripts | The owner edits a file and re-uploads it. There is no tooling to install or break. |
| Data-driven menu (`js/menu.js`) | Dishes, prices, extras and variants live in one place; the page is rendered from it. |
| DOM built with a small `el()` helper and `textContent` | Menu text is never injected as HTML. |
| WhatsApp instead of online payments | No payment provider, no PCI scope, no backend, no running costs. |
| Hosting on any static host | Works on GitHub Pages and Cloudflare Pages. All asset paths are relative. |

## Project structure

```
.
├── public/                  # The website – this is the folder that gets deployed
│   ├── index.html           # Page structure and texts
│   ├── css/styles.css       # Styles and design tokens (colours, fonts)
│   ├── js/
│   │   ├── config.js        # Opening hours, address, WhatsApp number, delivery rules
│   │   ├── menu.js          # Dishes, prices, extras, variants
│   │   ├── menu-view.js     # Renders the menu carousel and the info section
│   │   ├── order.js         # Cart, extras dialog, validation, WhatsApp message
│   │   ├── effects.js       # Scroll reveal and gallery parallax
│   │   └── hero.js          # Mobile navigation and hero buttons
│   ├── assets/              # Images and icons
│   ├── _headers             # Cache and security headers (Cloudflare Pages)
│   └── _redirects           # Redirect rules (Cloudflare Pages)
├── docs/screenshots/        # Images used in this README
└── .github/workflows/       # GitHub Pages deployment
```

## Run locally

No installation is needed. Open `public/index.html` in a browser.

To serve it over HTTP instead, run any static server from the `public` folder, for example:

```bash
npx serve public
```

## Updating the content

| What | File |
|---|---|
| Dishes, prices, extras, drinks | `public/js/menu.js` |
| Opening hours, address, WhatsApp number, delivery cost and minimum order | `public/js/config.js` |
| Page texts, social links and map | `public/index.html` |
| Colours, fonts and layout | `public/css/styles.css` |

## Deployment

### GitHub Pages

1. Push the repository to GitHub with `main` as the default branch.
2. In **Settings → Pages**, set **Source** to **GitHub Actions**.
3. Every push to `main` runs [`pages.yml`](.github/workflows/pages.yml) and publishes the `public` folder. The site is available at `https://<user>.github.io/<repository>/`.

### Cloudflare Pages

Create a Pages project with direct upload and drag in the `public` folder, or connect the repository and set the build output directory to `public` with no build command.

## Roadmap

- [ ] Test order end to end on the pub's real WhatsApp number
- [ ] Allergen information for each dish
- [ ] Privacy policy and company details in the footer
- [ ] Drinks list (the section shows a "coming soon" message for now)
- [ ] Real photos of the pub (some images are still placeholders from Unsplash)
- [ ] Taco prices (displayed, but not orderable yet)
- [ ] Brand font "CS Bailey" (instructions at the top of `styles.css`)

## Built with Claude Code

This project was developed with [Claude Code](https://claude.com/claude-code), Anthropic's AI coding agent. I defined the requirements, ordering rules and user flow, compared design alternatives as mockups before choosing one, and reviewed and refined every change on desktop and mobile.

## Notes

The pub's name, logo, photos and menu belong to their owners. No licence has been chosen for the code yet.
