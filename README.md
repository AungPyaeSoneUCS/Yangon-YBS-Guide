<div align="center">

![YBS Guide — Animated Banner](./docs/header.svg)

# 🚌 Yangon YBS Guide

**Your colorful, offline-first companion for Yangon bus routes, stops & smart transfers.**

<p>
  <img src="https://img.shields.io/badge/License-AGPL--3.0-7c3aed?style=for-the-badge" alt="License: AGPL-3.0" />
  <img src="https://img.shields.io/badge/React-19-0ea5e9?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178c6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Flutter-Android%20%7C%20iOS-06b6d4?style=for-the-badge&logo=flutter&logoColor=white" alt="Flutter" />
  <img src="https://img.shields.io/badge/PWA-Installable-14b8a6?style=for-the-badge" alt="Installable PWA" />
  <img src="https://img.shields.io/badge/Privacy-First-f472b6?style=for-the-badge" alt="Privacy First" />
</p>

**Developer:** [AungPyaeSoneUCS](https://github.com/AungPyaeSoneUCS) · **Contact:** aungpyaesone.ucsm@gmail.com · **App:** YBS Guide

[🚀 Quick Start](#-quick-start) · [✨ Features](#-highlights) · [📱 Install as an App](#-install-as-an-app-pwa) · [🛡️ Security](./SECURITY.md) · [🤝 Contributing](./CONTRIBUTING.md) · [💛 Support](#-support--donate)

</div>

![Animated route divider](./docs/divider.svg)

## ✨ Highlights

| | Feature | What you get |
| --- | --- | --- |
| 🗺️ | **Route search & planning** | Find direct routes or smart transfer options between stops |
| 🚏 | **Stop directory** | Browse and search stops with route connections and map view |
| 📍 | **Nearby stops (GPS optional)** | Locate nearby stops only when you allow location access |
| 🚌 | **Live map & arrival predictions** | See live bus markers and predictions when service data is available |
| ⭐ | **Favorites & recent trips** | Save routes/stops and revisit recent plans |
| 💾 | **Offline-friendly cache** | Route/stop data cached locally for faster repeat use |
| 📲 | **Installable PWA** | Add YBS Guide to your home screen or desktop |
| 🔒 | **Privacy-first controls** | Location is optional, local data can be cleared anytime |

## 🎨 Modern UI / UX

- Clean card-based layout with colorful soft gradients and clear typography
- Animated route-themed banners and micro-interactions
- Mobile-first navigation with safe-area support for modern phones
- Responsive grids and touch-friendly controls
- Accessible, readable spacing for both Burmese and English content

<details>
<summary><b>🏗️ How the pieces fit together</b></summary>

```mermaid
flowchart LR
    A[👤 Web / Flutter App] -->|route & stop lookup| B[💾 Local Cache]
    A -->|optional feedback & updates| C[⚡ Vercel Functions /api]
    C -->|parameterized queries| D[(🗄️ Turso DB)]
    A -->|cached shell & assets| E[🌐 Service Worker]
```

</details>

![Animated route divider](./docs/divider.svg)

## 📱 Install as an App (PWA)

YBS Guide is an installable Progressive Web App:

- **Android (Chrome):** tap **⋮ → Install app / Add to Home screen**, or use the **Install App** button in Settings.
- **iPhone / iPad (Safari):** tap **Share → Add to Home Screen**.
- **Desktop (Chrome / Edge):** click the install icon in the address bar.
- **Offline support:** the app shell, icons, cached route/stop data, and privacy page are served by the service worker (`public/sw.js`). API requests stay live.

Manifest and icons: [`public/manifest.webmanifest`](./public/manifest.webmanifest), [`public/icons/`](./public/icons/).

## 🧰 Tech Stack

### 🌐 Web App (this folder)
- **React 19 + TypeScript**
- **Vite**
- **React Router**
- **Leaflet** (maps)
- **Lucide React** (icons)
- **Vercel Serverless Functions** (`/api`) for feedback/updates/notifications

### 📱 Mobile / Cross-platform App
- **Flutter** app in [`flutter_app/`](./flutter_app/) (Android/iOS/web/desktop)

## 📂 Project Structure

```text
.
├── docs/                   # Animated banners & documentation assets
├── App.tsx                 # Main web app UI/routes
├── index.css               # Design tokens + modern UI styles
├── index.html              # Web metadata / entry HTML
├── api/                    # Serverless API endpoints
├── public/                 # Static assets + public privacy page
├── src/                    # Search/utility logic
├── scripts/                # Data/build scripts
├── flutter_app/            # Flutter cross-platform app
├── SECURITY.md             # Security policy & reporting
└── CONTRIBUTING.md         # Contribution guide
```

![Animated route divider](./docs/divider.svg)

## 🚀 Quick Start

### Prerequisites
- Node.js (LTS recommended)
- npm

### Install & run locally
```bash
npm install
npm run dev
```

### Verify & build
```bash
npm run typecheck
npm run build
npm run preview
```

### 🔧 Environment Variables (Optional)

Create a `.env.local` file for features you use:

```env
# Turso (community updates / feedback / notifications APIs)
TURSO_DATABASE_URL=your_turso_database_url
TURSO_AUTH_TOKEN=your_turso_auth_token

# Admin dashboard (optional)
ADMIN_PASSWORD=change_me
```

> The app can still be used for core route browsing/search with local cached route data.
> Never commit real secrets — see [SECURITY.md](./SECURITY.md#secret-handling).

## 🔒 Privacy & Security

YBS Guide is built with a privacy-first approach:

- **No account required** for core route features
- **Location is optional** and only used for location-based features (Nearby, map position, arrival alerts)
- **In-app disclosure before location permission** (user consent first)
- **No sale of personal data**
- **No GPS coordinates sent to YBS app API for normal route search**
- **Local storage control**: users can clear cached/local app data from settings or device storage
- **HTTPS used when available** for network requests

Read the full policy:
- In-app: `/privacy`
- Static page: [`public/privacy/index.html`](./public/privacy/index.html)
- Security policy & vulnerability reporting: **[SECURITY.md](./SECURITY.md)**

> Only submit data you are comfortable sharing in feedback. Feedback submissions may include route/stop context and an anonymous local ID for service quality. For privacy/security questions or deletion requests: **aungpyaesone.ucsm@gmail.com**.

## 📱 Flutter App

The Flutter version is available in [`flutter_app/`](./flutter_app/).

```bash
cd flutter_app
flutter pub get
flutter analyze
flutter test
```

![Animated route divider](./docs/divider.svg)

## 💛 Support / Donate

YBS Guide is free and ad-free. To support development and server costs, you can send a donation via:

| Service | Phone Number |
| --- | --- |
| 🟣 KBZ Pay | `09674000113` |
| 🔵 Wave Pay | `09674000113` |

These numbers can also be copied from the **Support This Project** card in the app's Settings.

## 🤝 Contributing

Bug reports, route/stop corrections, docs improvements, and pull requests are welcome! Start with the **[Contributing Guide](./CONTRIBUTING.md)**.

## 👤 Developer

- **Name:** AungPyaeSoneUCS
- **Email:** aungpyaesone.ucsm@gmail.com
- **Project:** YBS Guide

## 📄 License

This project is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**. See [`LICENSE`](./LICENSE).

<div align="center">
  <sub>Made with 💛 for Yangon commuters · 🚌 YBS Guide</sub>
</div>
