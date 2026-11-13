# NutriZerno

NutriZerno is a static wellness brand website built for a dietitian-led nutrition business in Pakistan. The project promotes functional products, wellness education, consultation services, and direct WhatsApp-based customer conversion for women's health and lifestyle support.

## Project overview

This website presents NutriZerno as a premium nutrition brand focused on:

- hormonal health and PCOS support;
- seed cycling and functional nutrition blends;
- senior wellness nutrition;
- herbal and metabolic wellness products;
- personalized diet plans and medical consultation guidance;
- everyday healthy routines and self-care.

## Main features

- Home page with hero, brand story, benefits, plan sections, consultation information, and contact area.
- Product catalog page with product cards and pricing information.
- Product detail page for each item with benefits, suitability, and reviews.
- Browser-based shopping cart using `localStorage`.
- WhatsApp order and inquiry flows for direct customer communication.
- E-Planner landing page for wellness planning.
- Contact and legal information pages.

## Tech stack

- HTML5
- CSS3
- Vanilla JavaScript
- Google Fonts
- Static asset-based design with local images

## Project structure

```text
.
├── CNAME
├── README.md
├── cart-utils.js
├── contact.html
├── e-planner.html
├── index.html
├── index.js
├── product.html
├── products.html
├── products.js
├── robots.txt
├── sitemap.xml
├── style.css
├── terms.html
├── images/
│   ├── BIG_Ads_Image.jpeg
│   ├── Dr.Abdullah Ads.png
│   ├── E-Planner1.jpeg
│   ├── E-Planner2.jpeg
│   ├── E-Planner3.jpeg
│   ├── E-Planner4.jpeg
│   ├── Hero.jpeg
│   ├── Product1.jpeg
│   ├── Product2.png
│   ├── Product3.png
│   ├── Product4.jpeg
│   ├── Product5.png
│   ├── Product6.png
│   ├── Product7.jpeg
│   ├── Product8.jpeg
│   ├── Product9.jpeg
│   ├── logo.png
│   ├── logoSquare.png
│   └── og-image.jpg
└── .git/
```

## Setup and run

No package installation is required.

### Option 1: open directly
Open `index.html` in a browser.

### Option 2: use a local static server
From the project root, run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000/
```

## Deployment

This project is intended for static hosting. The repository includes a custom domain setting in [CNAME](./CNAME):

```text
www.nutrizerno.com
```

It also includes [robots.txt](./robots.txt) and [sitemap.xml](./sitemap.xml) for sitemap and crawler configuration.

## Important notes

- The shopping cart is browser-based and stored in `localStorage`.
- Orders are primarily routed through WhatsApp links rather than a server-side backend.
- There is no user authentication, database, or payment gateway in the current implementation.
- The site is a marketing and storefront website, not a full e-commerce platform.

## Current limitations

- No backend API or database
- No transactional payment flow
- No login or user accounts
- No admin dashboard
- No automated tests or build process

## Summary

NutriZerno is a front-end wellness brand website focused on product education, brand trust, and WhatsApp-driven lead conversion. It is designed to look premium and professional while working as a lightweight static website for marketing and sales support.
