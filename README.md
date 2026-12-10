# CyberSafe — Interactive Digital Fraud Awareness & Scam Detection Web App

A zero-dependency, client-side interactive web application for cyber safety education, scam simulation, local QR/barcode/URL/message threat inspection, and cybercrime reporting guidance in India (`1930` & `cybercrime.gov.in`).

## Key Features

- **Home Dashboard & Cyber Readiness Meter**: Tracks progress across completed lessons, solved scam scenarios, and best quiz scores using `localStorage`, plus a rotatable Daily Safety Tip and light/dark theme toggle.
- **Scam Awareness Academy (`#awareness`)**: Searchable and filterable lessons covering Phishing, UPI & OTP Fraud, Fake Job Offers, Digital Arrest Scams, Malicious Applications (`.apk`), and Fake Prize Messages.
- **Spot the Scam Simulator (`#simulator`)**: Interactive roleplay scenarios (SMS KYC, Marketplace UPI Collect, Digital Arrest video call, WhatsApp `.apk` invite, Telegram task offer) with clue inspection and immediate feedback.
- **Threat Analyzer (`#analyzer`)**:
  - **Xorlab-Style QR Code Scam Detector**: Local pixel decoding (`jsQR`), bounding-box highlighting, `upi://pay` parameter inspection, structural URL checks, sender/action behavioral evaluation, drag-and-drop / upload / paste / camera scan, and 5 live scannable sample QR codes (`qrcode-generator`).
  - **Xorlab-Style Barcode Scam & GS1 Integrity Scanner**: Local 1D/2D barcode decoding (`@zxing/library`), GS1 Modulo-10 check-digit verification, GS1 prefix classification (`890` India vs restricted `200–299`), embedded URL/URI inspection, behavioral context evaluation, and 5 live sample barcodes (`JsBarcode`).
  - **URL Checker & SMS/WhatsApp Analyzer**: Inspects URLs (`http:` vs `https:`, `@` userinfo, Punycode, raw IPv4, shorteners, suspicious TLDs, `.apk`, brand keywords) and pasted scam messages locally.
- **Interactive Cyber Safety Quiz (`#quiz`)**: 10-question randomized quiz with Practice and Timed Challenge (`20s/question`) modes, instant explanations, and full answer review.
- **Emergency Response & Report Builder (`#report`)**: India cybercrime helpline (`1930`), link to `https://cybercrime.gov.in/`, 5-step immediate action checklist, and local incident summary generator with Copy and `.txt` download.

## Host Locally

This project has zero runtime dependencies and ships with a built-in Node.js static server:

1. **Using npm or Node.js** (recommended):
   ```bash
   npm start
   # or
   node server.js
   # custom port:
   node server.js --port 8080
   ```
2. **Windows 1-Click Launcher**:
   Double-click `start-local.bat` to launch the local server and open `http://127.0.0.1:4173` automatically.
3. **Alternative static server**:
   ```bash
   npx serve . -l 4173
   ```

Then open `http://127.0.0.1:4173` in your browser.

## Deploy to Vercel

`vercel.json` and `.vercelignore` are preconfigured for zero-build static deployment with security headers, immutable `/vendor/` caching, and HTTPS camera permissions (`Permissions-Policy: camera=(self)`).

1. **Via Vercel Dashboard (Recommended)**:
   - Open `https://vercel.com/new` and import `karthikgondhali-glitch/cybersafe`.
   - Keep **Framework Preset** as **Other** (automatically read from `vercel.json`) and click **Deploy**.
2. **Via Vercel CLI**:
   ```bash
   npx vercel --prod
   ```

## Third-Party Libraries (Bundled Locally)

- `vendor/jsQR.js` — Apache-2.0
- `vendor/qrcode.js` — MIT
- `vendor/zxing.min.js` — MIT (`@zxing/library`)
- `vendor/JsBarcode.all.min.js` — MIT
