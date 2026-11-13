# Architecture

## 1. Overview

NutriZerno is implemented as a static, front-end-only website that serves product marketing, educational wellness content, and conversion flows. The application architecture is intentionally lightweight and relies on browser-side rendering rather than a backend server.

The site is composed of multiple static HTML pages, a central stylesheet, and JavaScript modules that render products and manage cart state. Order and inquiry functions are currently routed to WhatsApp and email rather than through an application backend.

## 2. High-level system architecture

```mermaid
flowchart LR
    A[Browser User] --> B[index.html / products.html / product.html / contact.html / e-planner.html / terms.html]
    B --> C[style.css]
    B --> D[index.js]
    B --> E[products.js]
    B --> F[cart-utils.js]
    D --> G[localStorage cart state]
    E --> H[Product data array]
    B --> I[WhatsApp order links]
    B --> J[External Social / Google Fonts]
```

## 3. Frontend architecture

### Static page model

The application is organized as a multi-page static site, not a single-page app.

Primary pages:

- [index.html](./index.html): homepage with branding, diet plans, consultation, story, benefits, and contact sections.
- [products.html](./products.html): catalog page rendering the product grid.
- [product.html](./product.html): detail page for a selected product.
- [contact.html](./contact.html): inquiry and support page.
- [e-planner.html](./e-planner.html): planner landing page.
- [terms.html](./terms.html): legal terms page.

### Styling system

- [style.css](./style.css) contains the design system and all page styles.
- The stylesheet uses CSS custom properties for visual tokens such as green, cream, and muted tones.
- Responsive behavior is implemented through media queries for mobile, tablet, and desktop layouts.

### Client-side scripting

- [products.js](./products.js) defines the product catalog as a JavaScript array.
- [index.js](./index.js) renders product cards, cart contents, order forms, and purchase flows.
- [cart-utils.js](./cart-utils.js) manages browser cart persistence using `localStorage`.

### Navigation model

Navigation is standard anchor-based browser navigation:

- `href` links jump to sections or pages;
- no JavaScript router is used;
- no SPA navigation state management exists.

## 4. Content and data flow

### Product data flow

1. Product definitions are stored in the `window.products` array in [products.js](./products.js).
2. [index.js](./index.js) reads that array and creates UI cards dynamically.
3. Product detail pages read the `id` query parameter and render the selected item.
4. Product names, prices, sale offers, descriptions, benefits, review snippets, and image paths are all static data values.

### Cart data flow

1. The cart is read from `localStorage` using the key `nz_cart`.
2. Item quantity and names are stored as a JSON array.
3. The UI updates the visible badge count and summary list.
4. The user fills a form and submits an order.
5. The app generates a WhatsApp URL used to continue the transaction outside the site.

### Inquiry and conversion flow

1. Users click WhatsApp, email, or form submission triggers.
2. A pre-filled message is generated in the browser.
3. The browser opens a WhatsApp conversation with `+92 333 555 8306`.
4. The actual customer conversation happens externally in WhatsApp rather than in a tracked backend system.

## 5. Backend architecture

There is no dedicated backend server in this repository.

The current implementation does not include:

- an API server;
- database layer;
- authentication service;
- admin services;
- payment gateway integration;
- inventory service;
- analytics pipeline.

The only persisted state occurs in the browser via `localStorage`.

## 6. Routing and navigation

The app uses direct page URLs and anchor links rather than an application router.

Examples:

- `index.html` for homepage
- `products.html` for catalog
- `product.html?id=0` for a product detail view
- `contact.html` for contact
- `e-planner.html` for planner landing page

The navigation is driven by `<a href="...">` and anchor IDs such as `#about`, `#plans`, `#story`, and `#contact`.

## 7. API and external integration architecture

### External services and integrations currently used

- WhatsApp deep links (`wa.me`): used for product ordering, consultation booking, and customer support.
- Google Fonts CDN for typography.
- Facebook and Instagram social links.
- Custom domain via [CNAME](./CNAME).

### Notable absence of integrations

- no payment processor;
- no database-driven API;
- no email backend;
- no CMS;
- no analytics SDK.

## 8. Database architecture

There is no database architecture implemented in the repository.

The site uses:

- browser-side `localStorage` for cart persistence;
- static HTML and JavaScript content for all product information;
- external WhatsApp for real-world transaction handling.

## 9. Authentication flow

No authentication flow is implemented.

The project does not include:

- login or signup pages;
- secured sessions;
- protected user data;
- user management.

## 10. Dependency and tool architecture

### Runtime dependencies discovered

The project does not include a `package.json` file or package manager configuration. Dependencies are limited to:

- browser rendering engine;
- external Google Fonts;
- browser local storage and JavaScript execution;
- external social/WhatsApp links.

### Asset architecture

- product images and brand assets are stored in the [images](./images) directory;
- marketing imagery and campaign visuals are included as static binary assets.

## 11. Folder and responsibility map

```text
.
├── index.html                # homepage and main marketing site
├── products.html             # catalog page
├── product.html              # detail page
├── contact.html              # support and inquiry page
├── e-planner.html            # planner marketing page
├── terms.html                # legal page
├── style.css                 # single stylesheet and design system
├── index.js                  # cart/order logic and product card rendering
├── products.js               # product catalog data
├── cart-utils.js             # localStorage-based cart helpers
├── images/                   # all media assets
├── CNAME                     # custom domain mapping
├── robots.txt                # crawler configuration
├── sitemap.xml               # sitemap metadata
└── README.md                 # project overview
```

## 12. Architectural assessment

This project follows a static marketing-commerce architecture with a small browser-only storefront layer. It is well suited for simple product marketing and WhatsApp-based conversion but is not designed as a full transactional or managed-content platform.

The strengths of the current architecture are simplicity, fast deployment, and ease of hosting. The main limitation is the absence of a server-side data and commerce layer.
