# Product Requirements Document (PRD)

## 1. Product overview

NutriZerno is a static web-based wellness brand presence for a dietitian-led health and nutrition business in Pakistan. The product is centered on women-focused wellness and functional nutrition, with a focus on products, educational content, diet plans, and digital consultation pathways.

The current implementation is a marketing and commerce site, not a full transactional platform. It combines brand storytelling, product promotion, sales inquiries, and support calls-to-action through WhatsApp-driven conversion.

## 2. Problem statement

The brand addresses a common need in the market: accessible, nutrition-focused wellness support for women dealing with hormonal imbalance, PCOS, weight-management goals, digestive comfort, and lifestyle-based health improvement. The website positions NutriZerno as a trusted resource that blends nutrition science with practical daily habits.

The project currently solves this by:

- explaining the brand mission and founder story;
- showcasing product benefits and suitable use cases;
- simplifying purchase inquiries through WhatsApp messaging;
- offering diet plans and consultation touchpoints.

## 3. Product objectives

The implemented business objectives visible in the current project are:

- build trust around a dietitian-led nutrition brand;
- educate users about Talbeena, seed cycling, and wellness nutrition;
- convert product interest into direct WhatsApp orders;
- present premium wellness products in a polished storefront style;
- position the brand as both a nutrition resource and a health-support business in Pakistan.

## 4. Target audience

The user base implied by the current website is primarily:

- women in Pakistan seeking hormone health, PCOS-related support, or wellness support;
- adults interested in natural nutrition, functional blends, and lifestyle improvement;
- families seeking senior-friendly nutrition products;
- customers browsing wellness products via mobile-first shopping flows;
- people looking for diet plans and online consultation guidance.

## 5. Existing features implemented

### Marketing and brand content

The home page in [index.html](./index.html) includes:

- brand introduction and wellness positioning;
- product collections and featured benefits;
- diet plan pricing and plan breakdowns;
- medical consultation section with Dr. Muhammad Abdullah;
- brand story sections and mission/vision messaging;
- contact and support channels.

### Product catalog

The product catalog in [products.html](./products.html) and [products.js](./products.js) includes products such as:

- HormoBalance Talbeena;
- NutriZerno METORA — Herbal Metabolism Tea;
- Golden Age Talbeena;
- Luteal Phase Seed Mix;
- Follicular Phase Seed Mix;
- Almonds (Badam);
- Foxnuts (Makhana).

These entries include pricing, special offers, descriptions, benefits, suitable-for profiles, and review snippets.

### Product detail experience

The detail page in [product.html](./product.html) dynamically renders:

- image and pricing;
- product intro and description;
- benefit and suitability lists;
- review cards;
- purchase and WhatsApp order actions.

### Cart and ordering

The cart flow in [index.js](./index.js) and [cart-utils.js](./cart-utils.js) includes:

- add-to-cart behavior using browser `localStorage`;
- quantity updates;
- item removal and cart clearing;
- order form generation;
- validation for required fields, email format, and Pakistani mobile numbers;
- final order composition and opening of a WhatsApp order message.

### Consultation and planner services

The website includes:

- dietary plan marketing and pricing in [index.html](./index.html);
- online medical consultation messaging in [index.html](./index.html);
- She Thrives monthly planner landing page in [e-planner.html](./e-planner.html).

### Contact and legal content

The project includes:

- contact page at [contact.html](./contact.html);
- terms page at [terms.html](./terms.html);
- social links, email, WhatsApp, and Instagram references.

## 6. Functional requirements

The current system satisfies the following functional requirements:

1. The site must present NutriZerno as a wellness and nutrition brand.
2. Users must be able to browse products and view product details.
3. Users must be able to add products to a browser-based cart.
4. Users must be able to modify cart quantities and remove items.
5. A purchase order must collect required customer information.
6. The system must validate form input before creating a WhatsApp order message.
7. Users must be able to contact the brand via WhatsApp or email.
8. Static content pages must be navigable via direct links and anchor navigation.
9. Product pricing and promotional offers must be shown visually on cards and detail pages.
10. The website must provide a planner and consultation funnel for lead generation.

## 7. Non-functional requirements

The project currently implies the following non-functional characteristics:

- responsiveness across mobile, tablet, and desktop layouts through CSS media queries in [style.css](./style.css);
- low-complexity static deployment with lightweight asset usage;
- performance optimization through lazy-loaded images on product and gallery elements;
- accessibility considerations such as `aria-label` attributes on social and navigation controls;
- use of semantic HTML structure and descriptive alt text for product images.

## 8. User workflows

### Product discovery workflow

1. User lands on the homepage.
2. User browses product cards and benefit messaging.
3. User opens a product detail page.
4. User reviews benefits, suitability, and reviews.
5. User clicks a purchase or WhatsApp link.

### Ordering workflow

1. User adds products to the cart.
2. User opens the cart modal.
3. User reviews the order summary.
4. User enters delivery and contact information.
5. User submits the form.
6. Browser opens a WhatsApp order message with the brand number.

### Consultation workflow

1. User clicks a consultation or plan CTA.
2. User is directed to WhatsApp messaging.
3. Brand contacts the user for diet planning or medical guidance.

## 9. Business logic

The current business logic is intentionally simple:

- product data is defined in a static JavaScript array;
- cart state is stored in browser localStorage;
- order submission is a WhatsApp pre-fill message rather than database-backed processing;
- contact and consultation requests are externalized to WhatsApp and email; 
- marketing, lifestyle messaging, and product positioning are content-driven rather than data-driven.

## 10. System constraints

The implementation is constrained by the fact that the project is static and front-end-only. The current repository does not include:

- a backend service;
- database schema;
- user authentication system;
- integrated payment processor;
- admin dashboard;
- inventory management system.

## 11. Current limitations

The following limitations are visible in the implementation:

- no persistent, server-backed order storage;
- no checkout payment flow;
- no customer account or login system;
- no automated inventory checks;
- no testing suite or CI pipeline;
- no CMS or editorial workflow;
- no server-side validation beyond front-end input checks.

## 12. Future recommendations

These are not currently implemented, but they would improve the product if added later:

- server-backed order management and admin panel;
- payment integration for COD, digital wallets, and bank transfer confirmation;
- product inventory and stock tracking;
- user accounts and saved addresses;
- email or CRM integration;
- multilingual support for Urdu and English;
- blog or article content system for wellness education;
- analytics and funnel tracking.

## 13. Product status

The project is currently a functioning static wellness website and lead-generation storefront. It is effective for brand presentation and direct WhatsApp conversions, but it does not yet function as a complete e-commerce or health-tech platform.
