# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Static HTML website for Dr. Luis Tomás Nicolás García Galván, a psychiatrist based in Córdoba, Argentina. The site handles appointment booking, service information, and payments — all in Spanish. Domain: drgarcia.ar.

There is no build step, no package manager, and no test suite. Development means editing HTML and JS files directly, then committing and pushing.

## Running Locally

Any static HTTP server works:

```bash
python3 -m http.server 8080
# or
npx serve .
```

## Dynamic Pricing System — Core Architecture

The most important piece of non-trivial logic lives in `code/precios.js`. All service prices are calculated from a single base value:

```javascript
const valorDolarBlue = 5500;               // ARS per USD (update with inflation)
const precioConsultaParticularDolares = 10; // base price in USD
```

Prices are rounded to the nearest 500 ARS via `redondear()`, then stored in a `precios` object. Two regional variants are derived via `obtenerPreciosGba(porcentaje)`:
- `preciosGba15` — GBA region (+15%)
- `preciosCABA` — CABA region (+30% base, +15% stacked = effective ~49.5%)

HTML elements display prices using a `data-precio-key` attribute and a `.precio` class. JavaScript fills them in on page load. When adding prices to any page, follow this pattern:

```html
<span class="precio" data-precio-key="consulta"></span>
```

**When updating prices:** only edit `code/precios.js`. Never hard-code prices in HTML — they will become stale.

## File Layout

- `index.html` — main landing page (bio, services, appointment links, pricing dropdowns)
- `pagos.html` — payment methods (Mercado Pago links, bank transfer, CBU alias `drgarcia.ar`)
- `code/precios.js` — pricing engine (the only active JS logic)
- `code/precios.html` — standalone pricing display (uses the same JS)
- `premiun_services/` — premium appointment pages (sobreturnos, XL sessions)
- `notas/` — drafts and reference files, not linked from the public site

Stub files (`certificados.html`, `turnos.html`, `precios.html` in root) are empty placeholders for future pages.

## External Integrations

- **Appointments:** Calendly (multiple endpoints per service type — particular, OSDE, certificates, international)
- **Payments:** Mercado Pago payment links (one per service); CBU/alias for bank transfer
- **Messaging:** WhatsApp (`+54 351 651 8301`), `sms://`, and email links
- **Scheduling:** Google Calendar and Google Forms (therapy group list)
- **CSS/JS:** Bootstrap 5.3.1 and jQuery 3.6.0 loaded from CDN — no local copies

`notas/paypal.js` is an abandoned Node/Express PayPal sandbox draft; it is not deployed and not referenced from any public page.

## Conventions

- All content is in Spanish; variable and function names in `precios.js` are also Spanish.
- Bootstrap 5 grid and utility classes are used for all layout and styling — no custom CSS files.
- Line endings are LF (enforced by `.gitattributes`).
- Modal IDs follow the pattern `MODAL_PRECIOS`, `MODAL_SOBRETURNO`, etc.
- The `notas/` directory is a scratch space — files there are not part of the public site.
