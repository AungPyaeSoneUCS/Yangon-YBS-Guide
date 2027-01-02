<div align="center">

![YBS Guide — Animated Banner](./docs/header.svg)

# 🛡️ Security Policy

**Keeping YBS Guide safe, private, and trustworthy for every Yangon commuter.**

<p>
  <img src="https://img.shields.io/badge/Policy-Responsible%20Disclosure-7c3aed?style=for-the-badge" alt="Responsible Disclosure" />
  <img src="https://img.shields.io/badge/Version-0.1.x%20Beta-0ea5e9?style=for-the-badge" alt="Version 0.1.x Beta" />
  <img src="https://img.shields.io/badge/Response-Aim%3A%2072h-14b8a6?style=for-the-badge" alt="Aim to respond within 72 hours" />
  <img src="https://img.shields.io/badge/Privacy-First-f472b6?style=for-the-badge" alt="Privacy First" />
</p>

[🚨 Report a Vulnerability](#-reporting-a-vulnerability) · [✅ Supported Versions](#-supported-versions) · [🔐 Security Practices](#-security-practices) · [🎯 Scope](#-in-scope--out-of-scope) · [📮 Contact](#-contact)

</div>

![Animated route divider](./docs/divider.svg)

## 🚨 Reporting a Vulnerability

**Please do not open a public GitHub issue for security vulnerabilities.** Public disclosure before a fix can put users at risk.

Instead, email **[aungpyaesone.ucsm@gmail.com](mailto:aungpyaesone.ucsm@gmail.com)** with the subject:

```text
[YBS Guide Security] <short summary>
```

Include as much of the following as you can:

| | What to include | Example |
| --- | --- | --- |
| 🧩 | **Affected area** | Web app, Flutter app, `/api` function, or specific file |
| 📋 | **Vulnerability type** | Injection, auth bypass, data exposure, XSS, secret leak |
| 🔁 | **Steps to reproduce** | Request payload, route, or minimal proof of concept |
| 💥 | **Impact** | What data or behavior an attacker could affect |
| 💡 | **Suggested fix** | Optional, but very helpful |

**What to expect:**

1. 🟢 **Acknowledgment** within **72 hours** (best effort — solo-maintained project).
2. 🟡 **Triage & status update** within **7 days**.
3. 🔵 **Fix or mitigation** targeted within **30 days** for confirmed issues, with severity guiding priority.
4. 🟣 **Credit** in the release notes or security advisory if you would like to be acknowledged.

> Please give us reasonable time to investigate and patch before publishing details publicly.

## ✅ Supported Versions

YBS Guide is currently in **0.1.x beta**. Security fixes are applied to the latest `main` branch and the currently deployed web app.

| Version | Supported |
| --- | --- |
| `0.1.x` (current beta / `main`) | ✅ Yes |
| Older commits, forks, and local builds | ❌ No — please update to `main` |

![Animated route divider](./docs/divider.svg)

## 🔐 Security Practices

### 🧭 Privacy by design
- **No account required** for core route search, stops, maps, favorites, and trip history.
- **Location is opt-in**: requested only after an in-app disclosure, and only for features that need it (Nearby, map position, arrival alerts).
- **No precise GPS coordinates** are sent to the YBS app API for normal route search.
- **No sale of personal data** and no third-party advertising profiles.
- Users can clear favorites, recent trips, caches, and local data from Settings or device/browser storage at any time.
- Full details: [`public/privacy/index.html`](./public/privacy/index.html).

### 🔑 Secret handling
- All secrets live in environment variables (see [`.env.example`](./.env.example)) and local files such as `.env.local` are git-ignored (see [`.gitignore`](./.gitignore)).
- `TURSO_DATABASE_URL`, `TURSO_AUTH_TOKEN`, `ADMIN_PASSWORD`, and `GEMINI_API_KEY` are **server-side only** — never expose them via `VITE_` variables or client bundles.
- `ADMIN_PASSWORD` is currently a shared-secret check in `api/admin-auth.ts`; treat it as sensitive, use a long unique value, and rotate it immediately if exposed.
- Android signing secrets (`key.properties`, `*.jks`, `*.keystore`) are git-ignored and must never be committed.
- If you suspect a secret has leaked, **rotate it first**, then report the incident using the email above.

### 🗄️ Data & API handling
- Serverless functions under [`api/`](./api/) use **parameterized SQL queries** against Turso rather than string-interpolated input.
- Feedback types are validated against an allowlist and request limits are bounded.
- Community feedback records are subject to automated cleanup (old records are pruned in `api/feedback.ts`).
- Network requests use **HTTPS** when available and send only the data needed for the requested feature.
- Only submit feedback you are comfortable sharing: messages may include route/stop context and an anonymous local ID for service quality.

### 📱 Client & build safety
- Production builds should be served over HTTPS so PWA install, service worker, and geolocation features work securely.
- Keep dependencies updated (`npm audit`, Flutter pub upgrades) and avoid adding untrusted scripts to `index.html`.
- Review changes to `public/sw.js` cache behavior so sensitive or stale API responses are not cached offline.

## 🎯 In Scope & Out of Scope

| ✅ In scope | ❌ Out of scope |
| --- | --- |
| Authentication bypass in `/api` or admin endpoints | Social engineering or phishing against maintainers/users |
| SQL injection, XSS, or unsafe input handling | Denial-of-service, traffic flooding, or load testing |
| Exposure of secrets, private data, or user-submitted feedback | Issues in third-party services (Vercel, Turso, YBS API, Google Fonts/Analytics) |
| Service worker or cache poisoning that leaks data | Vulnerabilities in unmodified dependencies already publicly disclosed (report upstream too) |
| Geolocation/permission misuse or data leaks in the web/Flutter apps | Pure UI/UX bugs, typos, or route/stop data corrections → use [CONTRIBUTING.md](./CONTRIBUTING.md) |

## 📮 Contact

For security reports, privacy questions, or deletion requests related to submitted feedback:

**✉️ [aungpyaesone.ucsm@gmail.com](mailto:aungpyaesone.ucsm@gmail.com)**

- Developer: **AungPyaeSoneUCS**
- Project: **YBS Guide**
- General contributions: **[CONTRIBUTING.md](./CONTRIBUTING.md)**

---

<div align="center">
  <sub>🛡️ Report privately · Patch quickly · Ride safely 🚌</sub>
</div>
