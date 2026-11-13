# Requirements

## 1. Project type

NutriZerno is a static marketing and storefront website for a wellness brand. It is not a server-rendered application and does not include a backend service or package-based build pipeline.

## 2. Programming languages

- HTML5
- CSS3
- JavaScript (vanilla ES6-style browser scripting)

## 3. Frameworks and libraries

The project does not declare a framework such as React, Vue, Angular, Next.js, or Node.js application code.

Current external libraries and services used by the site include:

- Google Fonts (`Cormorant Garamond`, `DM Sans`)
- WhatsApp deep-link flow (`wa.me` links)
- Facebook and Instagram links

## 4. Runtime requirements

The site runs in a modern web browser with JavaScript enabled.

Typical runtime assumptions:

- modern desktop browser
- modern mobile browser
- support for localStorage
- support for CSS media queries and responsive layouts

## 5. Software requirements

No application server or DBMS is required to run the current static site.

Required software for ordinary local use:

- any modern browser
- optional local web server such as Python's `http.server`

## 6. Dependencies and versions

No `package.json` file is present in the repository, so no Node package versions are declared.

The project uses browser-native features and CDN-hosted fonts; there are no pinned dependency versions in project configuration files.

## 7. Development environment

This repository currently supports a simple static-site workflow:

- edit HTML, CSS, and JavaScript files directly;
- preview in a browser or serve locally via a static file server;
- no transpilation step or tooling installation is required.

## 8. Environment variables

No environment variables are defined in the repository.

The project does not currently include:

- `.env` files;
- `.env.example` files;
- runtime configuration variables for API endpoints or secrets.

## 9. External services

The following external services are referenced in the code:

- WhatsApp (`https://wa.me/923335558306`)
- Google Fonts (CSS import)
- Facebook profile link
- Instagram profile link

## 10. Browser compatibility

The repository does not provide an explicit browser compatibility matrix. Based on implementation patterns, the site targets modern evergreen browsers, including:

- Chrome
- Edge
- Firefox
- Safari mobile/desktop

The code relies on standard DOM APIs and `localStorage`, which are available in modern browsers.

## 11. Build requirements

No formal build system is configured.

The current build requirement is effectively:

- keep static assets in the correct relative paths;
- ensure HTML references to `style.css`, scripts, and images remain correct;
- serve the project over a static web host or local static server.

## 12. Hosting requirements

The project is designed for static hosting.

Suitable hosting options include:

- GitHub Pages
- Netlify
- Vercel static deployment
- any standard static file host

The repository includes a custom domain mapping in [CNAME](./CNAME):

```text
www.nutrizerno.com
```

## 13. Production environment requirements

For production hosting, the site requires:

- static file hosting for HTML, CSS, JS, and image files;
- proper DNS and domain mapping if using the custom domain;
- support for absolute or relative asset URLs to [images](./images);
- no backend environment or database infrastructure.

## 14. Current technical limitations

The current implementation is intentionally lightweight, but the tradeoff is that it lacks:

- server-side validation;
- database persistence;
- payment processing;
- account management;
- background job processing;
- API-based order infrastructure.

## 15. Summary

NutriZerno currently operates as a front-end static marketing storefront. It is technically simple to host and maintain, but it does not yet provide the full stack requirements of a complete transactional e-commerce or health-tech platform.
