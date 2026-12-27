# Yangon YBS Guide

**YBS Guide** is a modern Yangon bus companion for finding routes, stops, and transfer options quickly on web and mobile.

- **Developer:** AungPyaeSoneUCS  
- **Contact:** aungpyaesone.ucsm@gmail.com  
- **App:** YBS Guide

## Highlights

- **Route search & planning** — find direct routes or smart transfer options between stops.
- **Stop directory** — browse/search stops with route connections and map view.
- **Nearby stops (GPS optional)** — locate nearby stops when you allow location access.
- **Live map & arrival predictions** — see live bus markers and predictions on the route map when service data is available.
- **Favorites & recent trips** — save routes/stops and revisit recent plans.
- **Offline-friendly cache** — route/stop data is cached locally for faster repeat use.
- **Responsive modern UI** — designed for mobile, tablet, and desktop screens.
- **Installable PWA** — add YBS Guide to your home screen/desktop with offline-friendly access.
- **Privacy-first controls** — location is optional, local data can be cleared anytime.

## Modern UI / UX

- Clean card-based layout with soft gradients and clear typography
- Mobile-first navigation with safe-area support for modern phones
- Responsive grids and touch-friendly controls
- Accessible, readable spacing for both Burmese and English content

## Install as an App (PWA)

YBS Guide is an installable Progressive Web App:

- **Android (Chrome):** tap **⋮ → Install app / Add to Home screen**, or use the **Install App** button in Settings.
- **iPhone / iPad (Safari):** tap **Share → Add to Home Screen**.
- **Desktop (Chrome / Edge):** click the install icon in the address bar.
- **Offline support:** the app shell, icons, cached route/stop data, and privacy page are served by the service worker (`public/sw.js`). API requests stay live.

Manifest and icons: [`public/manifest.webmanifest`](./public/manifest.webmanifest), [`public/icons/`](./public/icons/).

## Tech Stack

### Web App (this folder)
- **React 19 + TypeScript**
- **Vite**
- **React Router**
- **Leaflet** (maps)
- **Lucide React** (icons)
- **Vercel Serverless Functions** (`/api`) for feedback/updates/notifications

### Mobile / Cross-platform App
- **Flutter** app in [`flutter_app/`](./flutter_app/) (Android/iOS/web/desktop)

## Project Structure

```text
.
├── App.tsx                 # Main web app UI/routes
├── index.css               # Design tokens + modern UI styles
├── index.html              # Web metadata / entry HTML
├── api/                    # Serverless API endpoints
├── public/                 # Static assets + public privacy page
├── src/                    # Search/utility logic
├── scripts/                # Data/build scripts
└── flutter_app/            # Flutter cross-platform app
```

## Getting Started (Web)

### Prerequisites
- Node.js (LTS recommended)
- npm

### Install
```bash
npm install
```

### Run locally
```bash
npm run dev
```

### Type check
```bash
npm run typecheck
```

### Build
```bash
npm run build
```

### Preview production build
```bash
npm run preview
```

## Environment Variables (Optional)

Create a `.env.local` file for features you use:

```env
# Turso (community updates / feedback / notifications APIs)
TURSO_DATABASE_URL=your_turso_database_url
TURSO_AUTH_TOKEN=your_turso_auth_token

# Admin dashboard (optional)
ADMIN_PASSWORD=change_me
```

> The app can still be used for core route browsing/search with local cached route data.

## Privacy & Security

YBS Guide is designed with a privacy-first approach:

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

## Security Notes

- Only submit data you are comfortable sharing in feedback.
- Feedback submissions may include route/stop context and an anonymous local ID for service quality.
- For privacy/security questions or deletion requests: **aungpyaesone.ucsm@gmail.com**

## Flutter App

The Flutter version is available in [`flutter_app/`](./flutter_app/).

Quick checks:
```bash
cd flutter_app
flutter pub get
flutter analyze
flutter test
```

## Support / Donate

YBS Guide is free and ad-free. To support development and server costs, you can send a donation via:

| Service | Phone Number |
| --- | --- |
| KBZ Pay | `09674000113` |
| Wave Pay | `09674000113` |

These numbers can also be copied from the **Support This Project** card in the app's Settings.

## Developer

- **Name:** AungPyaeSoneUCS
- **Email:** aungpyaesone.ucsm@gmail.com
- **Project:** YBS Guide

## License

This project is licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**. See [`LICENSE`](./LICENSE).