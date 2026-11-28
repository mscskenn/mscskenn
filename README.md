# Hi, I'm Kenn 👋

Backend dev who won't stop talking about how he wants to be a data engineer.

🎓 Fourth-year Computer Science student at STI College Lucena · graduating July 2027  
🛠️ I build backends with an AI pair programmer  
📊 Aspiring data engineer, working through two DataCamp SQL tracks  
💼 Looking for an OJT in web, backend or data — on-site, hybrid or remote

---

## 🚀 About Me

Fourth-year CS student. I build backends with an AI pair programmer, think out loud, fill whiteboards with ideas, and get way too excited about a clean schema. Looking for an OJT in web, backend or data.

I'm from Sariaya, Quezon, Philippines.

---

## 🛠️ Technologies

### Backend
Node.js · Express · MySQL · PostgreSQL · Vercel Functions · REST APIs · Google OAuth · JWT auth · role-based access · rate limiting

### Languages
JavaScript · TypeScript · Python · SQL · Dart

### Mobile & On-Device AI
Flutter · Android (arm64) · ONNX Runtime · OpenCV · ML Kit OCR · AES-256-GCM

### Testing and Tools
Vitest · Supertest · Node Test Runner · PGlite · Flutter Test · Docker · Git · GitHub

### Frontend
Next.js · React · Vite · Tailwind CSS · Three.js · Remotion

### Vibecoding
Claude · Gemini · Antigravity · Codex

---

## 📌 Featured Projects

### thReady — a brainstorm that shipped
*Group thesis · Thesis lead · Backend & database · Defended November 2026*

An AI-enhanced production management system for a garment manufacturer. I led the team and owned everything behind the screens: the APIs, the database and the tests.

- Led the thesis team through development and defense — tasks, progress and teammates.
- Built the backend and MySQL database for garment orders, inventory and production.
- Wrote Express APIs for orders, production plans, material requests and weekly piece-rate pay.
- Stock-checked approvals and order-to-production workflows with MySQL transactions and row-level locking.
- Hardened auth and sessions with single-session locking and audit-log protections.
- 2,467 backend tests passing with Vitest and Supertest.

**Stack:** Node.js, Express, MySQL, Vitest, Supertest · Next.js (team)

### Siloed — private paper, locked offline
*Solo project · Android & Web · Shipped v1.1.0 · November 2026* · [Live landing page](https://siloed-app.pages.dev) · [Android APK releases](https://github.com/mscskenn/siloed-releases)

An encrypted, 100% offline Android document vault for receipts, bills, warranties and IDs — accompanied by an interactive Three.js & Remotion landing page.

- Encrypted every blob, thumbnail and metadata record with 1 MiB chunked AES-256-GCM (15.8× faster on arm64), wrapped with Argon2id (64 MiB), HKDF-SHA256 26-char recovery keys and optional Android Keystore biometrics.
- Stripped `INTERNET`, `ACCESS_NETWORK_STATE` and `RECORD_AUDIO` permissions in the release manifest — audited automatically by release tests.
- Built an on-device vision & OCR pipeline with DocAligner ONNX edge detection, OpenCV homography warping, in-memory ML Kit Latin OCR and PDFium text extraction.
- Designed a bilingual English / Tagalog Warm Paper interface with bundled OFL fonts, `FLAG_SECURE` screen protection and streamed `.siloed` encrypted backups.
- 1,276 Flutter host tests passing + 20 landing page Vitest tests and 2 Android release manifest audits.

**Stack:** Flutter, Dart, ONNX Runtime, OpenCV, ML Kit, PDFium, AES-256-GCM · Vite, React, TypeScript, Three.js, Remotion

### ResiBilis — paper-crisp receipts, built for one shop
*Solo project · Web app · Shipped · November 2026* · [Live landing page](https://resibilis-receipts.vercel.app)

A bespoke Delivery and Counter receipt studio custom-built for a garment workshop — with numbered 2-up A4 PDF generation, transactional PostgreSQL issuance, isolated Google Sign-In workspaces, and direct Siloed handoff.

- Built transactional Delivery (`D`) and Counter (`C`) receipt issuance on PostgreSQL with `FOR UPDATE` row locks, UUID idempotency keys, and SHA-256 PDF integrity checksums.
- Engineered a server-side `pdf-lib` A4 renderer with embedded Noto Sans fonts, 2-up perforated Delivery sheets, adaptive multi-page Counter tables, and `siloed:v1` PDF metadata.
- Implemented multi-format draft import (CSV, TSV, XLSX, DOC, DOCX, PDF) and formula-safe CSV export with exact BigInt centavo math and half-up rounding.
- Secured per-Google-account private workspaces and invite-only onboarding using HMAC-signed OAuth nonces, `__Host-` HttpOnly sessions, and cross-tab sync.
- 63 automated tests passing across 10 test files with Node Test Runner and PGlite.

**Stack:** React, TypeScript, Vite, Node.js, Vercel Functions, PostgreSQL, PGlite, `pdf-lib`, Google Identity Services

---

## 📜 Certifications

- [Introduction to SQL](https://www.datacamp.com/completed/statement-of-accomplishment/course/c5226c01e41cffcfdd1634bdaf100ad9efa7776d) — DataCamp, Aug 27, 2026
- [Intermediate SQL](https://www.datacamp.com/completed/statement-of-accomplishment/course/e7520ea6bd1463e66aa02a2590be819c66f81271) — DataCamp, Aug 29, 2026
- Java Fundamentals — Oracle Academy, Jun 19, 2024

## 🎯 Currently Learning

- DataCamp: Associate Data Engineer in SQL (in progress)
- DataCamp: Data Engineer in SQL (in progress)

---

## 🏆 Hackathons and Activities

- Shipped ResiBilis (bespoke A4 receipt studio on PostgreSQL & pdf-lib, connected to Siloed) — Nov 2026
- Shipped Siloed v1.1.0 (offline encrypted Android document vault) — Nov 2026
- Defended our thesis, thReady — Nov 2026
- 15th I.T. Skills Olympics, Database Programming, University of Makati — Nov 2026
- DICT Hackathon with Team JDK — Oct 2026
- STI College Lucena Hackathon — Feb 2026
- Joined STI Shiba Esports — 2026

---

## 📫 Connect With Me

- Portfolio: [mscskenn.github.io/mscskenn](https://mscskenn.github.io/mscskenn/)
- GitHub: [@mscskenn](https://github.com/mscskenn)
- LinkedIn: [kenn-moscosa](https://www.linkedin.com/in/kenn-moscosa)
- Email: [moscosajohnkenneth1@gmail.com](mailto:moscosajohnkenneth1@gmail.com)
