# JECRC University × StepinStudent — Admissions Enquiry Project

A responsive JECRC University admissions enquiry landing page with React JSX, Vite, Tailwind CSS and Lucide React; Java 17 Spring Boot REST backend; and MySQL persistence.

## Branding and visual assets
- Colour palette follows the supplied JECRC University website screenshots: vivid institutional red, white, charcoal/black and light neutral backgrounds.
- Display headings use Playfair Display, with DM Sans for body and navigation to echo the serif headline + clean sans-serif style shown on the official site.
- The JECRC logo crop in `frontend/public/assets/jecrc-logo-from-official-site-screenshot.png` is cropped from the user-provided screenshot of the official JECRC website header. It includes the JECRC University mark, not the hospital logo.
- Campus/student images use real JECRC campus photos found in university-related gallery sources; the sources are recorded below. They are live external images, not bundled offline.

## Official JECRC details checked 23 December 2026
- Official website: https://jecrcuniversity.edu.in/
- Overview: https://jecrcuniversity.edu.in/overview/
- Gallery: https://jecrcuniversity.edu.in/gallery/
- Sports: https://jecrcuniversity.edu.in/sports-at-ju/
- Contact: https://jecrcuniversity.edu.in/contact-us/
- Application portal: https://jecrcuapplication.jecrcuniversity.edu.in/
- Address: Plot No. IS-2036 to IS-2039, Ramchandrapura Industrial Area, Vidhani, Sitapura Extension, Jaipur – 303905, Rajasthan, India.
- Admission helpline: 1800-120-5616
- Admissions email: admission@jecrcu.edu.in
- The official website currently announces applications for UG, PG and lateral/migration admissions for AY 2027–28.
- The official site lists programme categories across Engineering & Technology, Jaipur School of Business, Computer Applications, Sciences, Humanities & Social Sciences, Law, Mass Communication, Design, Economics, Allied Health Sciences, Hospitality and Ph.D.

## Image source notes
- Campus courtyard: https://jecrcconference.in/2022/icritdme2022/images/JECRC-Univ1.jpg
- Campus buildings: https://assets.findmycollege.com/FMC_IMAGES/55360/assets/12-2.jpg
- Student campus image: https://www.vidyavision.com/CollegeUploads/Photos/2021-10-6-10-00-55_sj23.PNG
- Volleyball/sports image: https://image-static.collegedunia.com/public/college_data/images/campusimage/163100370515561702772617.jpg
- Sports photo: https://timesofindia.indiatimes.com/photo/msid-68188698/68188698.jpg?resizemode=4
These are real campus/student photographs identified in JECRC-related campus galleries and media. Check licensing/permission before commercial advertising or publication.

## Authorization and privacy
This is a StepinStudent-operated admission enquiry and lead-management page, NOT JECRC University's official website or application portal. Do not imply university ownership, endorsement or authorized partnership unless a written agreement exists. Obtain written permission before using institutional logo, name, marks or imagery in paid campaigns or production publication. The separate optional checkbox for sharing student data with JECRC must remain optional; do not share student details without explicit opt-in and an appropriate data-processing/partner agreement.

## Frontend setup
Requires Node.js LTS and npm.
```powershell
cd frontend
npm install
npm run dev
```
Open the Vite URL printed in terminal (normally http://localhost:5173).

## SEO build and deployment
- `npm run build` generates the keyword files in `../seo/`, builds the Vite app, prerenders the admissions page into `dist/index.html`, and checks the output.
- Set `VITE_BASE_PATH`, `VITE_CANONICAL_URL`, `VITE_GA4_MEASUREMENT_ID`, and `VITE_GSC_VERIFICATION` in the frontend build environment. The example uses `/admission/jecrc_university/` and the supplied hosting URL; replace the canonical URL if production differs.
- The public assets include sitemap, robots, `llms.txt`, and a Netlify-compatible `/all` 301 rule. Deploy the build through a host that supports `_redirects` or configure the equivalent redirect at the host; domain-root robots/redirect rules may also need to be added to the main site's web-server configuration.
- Production Lighthouse/Core Web Vitals checks require the deployed URL. Search Console and GA4 also require valid property IDs; do not use placeholder IDs.

## Backend setup — Java 17
Requires JDK 17, Maven and MySQL.
1. Create/configure MySQL using `backend/src/main/resources/db/schema.sql`.
2. Configure environment variables from `backend/.env.example`.
3. In a second PowerShell terminal:
```powershell
cd backend
mvn clean install
mvn spring-boot:run
```
The Maven project uses Spring Boot 3.4.1 and `java.version` 17. Confirm `java -version` reports 17 before running.

Set `LEAD_NOTIFICATION_EMAIL` to your StepinStudent inbox and configure SMTP credentials. Gmail SMTP generally requires an App Password.

## Features
- Responsive JECRC-themed landing page and logo.
- Programme catalogue across UG, PG and doctoral disciplines.
- Campus, student life, research, placements and admissions sections.
- Lead form with phone/email validation and separate consent controls.
- UTM campaign attribution.
- Unique lead ID, MySQL persistence and email notification.
- Admin endpoints to list, assign and update lead status.

## API endpoints
- `POST /api/leads`
- `GET /api/health`
- `GET /api/admin/leads` (X-Admin-Key)
- `PATCH /api/admin/leads/{id}/assign` (X-Admin-Key)
- `PATCH /api/admin/leads/{id}/status` (X-Admin-Key)

## Production checklist
Before production, add proper admin authentication/authorization (JWT/OIDC), CAPTCHA, rate limiting, audit logging, encrypted storage, privacy notice, retention/deletion process, HTTPS, secret management, SPF/DKIM/DMARC, backups and monitoring. The admin-key starter implementation is not a production identity system.
