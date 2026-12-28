# SEO audit

## Pages optimized
- JECRC University admissions landing page: title, description, canonical, Open Graph/Twitter, one H1, scannable programme content, FAQs, enquiry CTAs, breadcrumbs, responsive image dimensions/lazy loading, JSON-LD.
- Static prerendering enabled for the public page; sitemap, robots, llms.txt, and `/all` 301 redirect rule added.
- Keyword files contain programme-derived query ideas and one primary keyword plus four secondary terms mapped to the same landing URL.

## Remaining issues
- Local mobile Lighthouse, first to latest run: performance 88→78, accessibility 93→100, best practices 96→100, SEO 100→100. Latest LCP 3.6s, CLS 0.037, TBT 480ms; performance varied between runs and LCP/TBT still miss targets.
- Search Console verification and GA4 remain inactive until real `VITE_GSC_VERIFICATION` and `VITE_GA4_MEASUREMENT_ID` values are set in the local environment.
- Confirm production host serves Vite output and honors the `/all` 301 rule; `_redirects` is supported by Netlify, but hosting platform is unconfirmed.
- No confirmed StepinStudent WhatsApp business number; no WhatsApp contact link was invented. The event hook is ready for an authorized link.
- Legacy host-level HTTPS/WWW redirects, domain-root robots.txt, and 404 handling require hosting configuration not present in this project.
- External photographs remain remote, uncompressed originals (latest Lighthouse estimated 530 KiB image savings); WebP conversion was not made because source-image rights are unverified. Remote fonts use `display=swap`.

## Unverified data
- Search volume, keyword difficulty, Google Search Console performance, and keyword-planner exports were unavailable; volume/difficulty are marked `unverified`. Candidate queries also reflect the public titles/descriptions of Poornima University and Manipal University Jaipur.
- No verified programme-level fees, cutoffs, eligibility, scholarships, or current seat availability; direct users to verify with JECRC University.
- Lighthouse results are local lab data, not field Core Web Vitals.
- SearchAction and LocalBusiness schema omitted because no site search or verified StepinStudent office details exist.
