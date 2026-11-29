# Hi, I'm Kenn 👋

Backend, database, and full-stack developer — building transactional systems, reliable schemas, and offline-first software.

🎓 Fourth-year Computer Science student at STI College Lucena · graduating July 2027  
🛠️ Shipped transactional MySQL & PostgreSQL systems, full-stack TypeScript web apps, and an offline encrypted Android vault  
📊 Currently deepening SQL & data engineering foundations via DataCamp  
💼 Looking for an OJT in backend, database, or full-stack web development — on-site, hybrid, or remote  
🌐 Portfolio: [mscskenn.me](https://mscskenn.me)

---

## 🚀 About Me

Fourth-year CS student from Sariaya, Quezon, Philippines. I enjoy designing clean relational schemas, locking down concurrent write paths with proper database transactions, and backing everything I ship with thorough automated tests (3,800+ passing tests across my recent projects).

---

## 🛠️ Technologies

### Languages
TypeScript · JavaScript · SQL · Dart

### Backend & Databases
Node.js · Express · MySQL · PostgreSQL · Vercel Functions · REST APIs · Google OAuth · JWT Auth · RBAC · Rate Limiting

### Frontend
React · Vite · Tailwind CSS · Three.js · Remotion

### Mobile & Security
Flutter · Android (arm64) · ONNX Runtime · OpenCV · ML Kit OCR · PDFium · AES-256-GCM · Argon2id

### Testing & Tools
Vitest · Supertest · Node Test Runner · PGlite · Flutter Test · Git · GitHub

---

## 📌 Featured Projects

### thReady — Production Management System
*Group thesis · Thesis Leader & Backend/Database Developer · Defended November 2026*

A production management system built for a garment manufacturer. I led the team through development and defense while owning the backend architecture, relational schema, and test suite.

- Architected the Express API and MySQL database for garment orders, inventory, production plans, material requests, and weekly piece-rate payroll.
- Prevented inventory overselling and concurrent write conflicts via MySQL transactions and row-level locking.
- Hardened authentication and session security with single-session locking and tamper-resistant audit logs.
- Built a regression suite of **2,467 passing backend tests** with Vitest and Supertest.

**Stack:** Node.js, Express, MySQL, Vitest, Supertest

### ResiBilis — A4 Receipt Studio & Issuance System
*Solo project · Web app · Shipped November 2026* · [Live app](https://resibilis-receipts.vercel.app)

A bespoke Delivery and Counter receipt studio built to replace manual paper receipt workflows for a garment workshop — with numbered 2-up A4 PDF generation, transactional PostgreSQL issuance, isolated Google Sign-In workspaces, and direct Siloed handoff.

- Built transactional Delivery (`D`) and Counter (`C`) receipt issuance on PostgreSQL with `FOR UPDATE` row locks, UUID idempotency keys, and SHA-256 PDF integrity checksums.
- Engineered a server-side `pdf-lib` A4 renderer with embedded Noto Sans fonts, 2-up perforated Delivery sheets, adaptive multi-page Counter tables, and `siloed:v1` PDF metadata.
- Implemented 6-format draft import (CSV, TSV, XLSX, DOC, DOCX, PDF) and formula-safe CSV export with exact BigInt centavo math and half-up rounding.
- Isolated per-Google-account private workspaces and invite-only onboarding using HMAC-signed OAuth nonces, `__Host-` HttpOnly sessions, and cross-tab sync.
- Verified with **63 automated tests** across 10 test files using Node Test Runner and PGlite.

**Stack:** React, TypeScript, Vite, Node.js, Vercel Functions, PostgreSQL, PGlite, `pdf-lib`, Google Identity Services

### Siloed — Offline Encrypted Android Document Vault
*Solo project · Android & Web · Shipped v1.1.0 · November 2026* · [Live landing page](https://siloed-app.pages.dev) · [Android APK releases](https://github.com/mscskenn/siloed-releases)

A 100% offline, encrypted Android document vault for receipts, bills, warranties, and IDs — accompanied by an interactive Three.js & Remotion landing page.

- Encrypted every blob, thumbnail, and metadata record with 1 MiB chunked AES-256-GCM (**15.8× faster on arm64**), wrapped with Argon2id (64 MiB), HKDF-SHA256 26-char recovery keys, and optional Android Keystore biometrics.
- Stripped `INTERNET`, `ACCESS_NETWORK_STATE`, and `RECORD_AUDIO` permissions in the release manifest — verified automatically by release manifest audits.
- Built an on-device vision & OCR pipeline with DocAligner ONNX corner detection, OpenCV homography warping, in-memory ML Kit Latin OCR, and PDFium text extraction.
- Designed a bilingual English / Tagalog Warm Paper interface with bundled OFL fonts, `FLAG_SECURE` screen protection, direct in-memory PDF handoff from ResiBilis, and streamed `.siloed` encrypted backups.
- Verified with **1,276 Flutter tests**, 20 landing-page Vitest tests, and 2 Android release manifest audits.

**Stack:** Flutter, Dart, ONNX Runtime, OpenCV, ML Kit, PDFium, AES-256-GCM · Vite, React, TypeScript, Three.js, Remotion

---

## 📜 Certifications & Coursework

- [Introduction to SQL](https://www.datacamp.com/completed/statement-of-accomplishment/course/c5226c01e41cffcfdd1634bdaf100ad9efa7776d) — DataCamp, Aug 2026
- [Intermediate SQL](https://www.datacamp.com/completed/statement-of-accomplishment/course/e7520ea6bd1463e66aa02a2590be819c66f81271) — DataCamp, Aug 2026 *(Associate Data Engineer in SQL Track — In Progress)*
- Java Fundamentals — Oracle Academy, Jun 2024

---

## 🏆 Competitions & Hackathons

- Competitor, 15th I.T. Skills Olympics – Database Programming, University of Makati — Nov 2026
- Competitor, DICT Hackathon (Team JDK) — Oct 2026
- Competitor, STI College Lucena Hackathon — Feb 2026

---

## 📫 Connect With Me

- Portfolio: [mscskenn.me](https://mscskenn.me)
- GitHub: [@mscskenn](https://github.com/mscskenn)
- LinkedIn: [kenn-moscosa](https://www.linkedin.com/in/kenn-moscosa)
- Email: [moscosajohnkenneth1@gmail.com](mailto:moscosajohnkenneth1@gmail.com)
