# Manith — Information Systems & IT Support Portfolio

Complete static developer portfolio with interactive system architecture layers, live project search, printable CV modal, and custom Facebook Open Graph preview banner (`og-preview.png`).

## Structure

```text
manith-portfolio/
├── index.html          # Semantic HTML5, Open Graph metadata, & favicon link
├── favicon.svg         # Custom vector monogram icon
├── og-preview.png      # 1200x630 social preview card for Facebook sharing
├── css/
│   └── style.css       # Light/dark theme tokens, responsive layout, & print CV rules
├── js/
│   └── main.js         # Data-driven PORTFOLIO_DATA config, live search, & modals
├── vercel.json         # Clean URL deployment config for Vercel
└── README.md           # Documentation
```

## Updating Content Later
Open `js/main.js` and edit `PORTFOLIO_DATA` (`projects`, `pillars`, `architectureLayers`, or `timeline`). Every card, filter, CV entry, and metric counter updates automatically.
