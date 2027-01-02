<div align="center">

![YBS Guide — Animated Banner](./docs/header.svg)

# 🤝 Contributing to YBS Guide

**Every route correction, bug fix, and idea helps Yangon commuters get where they're going.**

<p>
  <img src="https://img.shields.io/badge/PRs-Welcome-14b8a6?style=for-the-badge" alt="PRs Welcome" />
  <img src="https://img.shields.io/badge/Good%20First%20Issues-f59e0b?style=for-the-badge" alt="Good First Issues" />
  <img src="https://img.shields.io/badge/Code%20of%20Conduct-Kindness-f472b6?style=for-the-badge" alt="Code of Conduct: Kindness" />
  <img src="https://img.shields.io/badge/License-AGPL--3.0-7c3aed?style=for-the-badge" alt="License: AGPL-3.0" />
</p>

[🌱 Ways to Contribute](#-ways-to-contribute) · [⚙️ Dev Setup](#️-dev-setup) · [📏 Conventions](#-conventions) · [📬 Pull Request Flow](#-pull-request-flow) · [💬 Conduct](#-code-of-conduct)

</div>

![Animated route divider](./docs/divider.svg)

## 🌱 Ways to Contribute

You don't need to write code to make a real difference:

| | Contribution | How to start |
| --- | --- | --- |
| 🚌 | **Route & stop corrections** | Open an issue with the route number, wrong stop, and the correct information/source |
| 🐞 | **Bug reports** | Include device/browser, app version, steps to reproduce, and expected vs. actual behavior |
| ✨ | **Feature ideas** | Open an issue describing the commuter problem you want solved |
| 💻 | **Code & UI improvements** | Fork, branch, implement, and open a pull request |
| 📚 | **Docs & translations** | Improve README, SECURITY, privacy copy, or Burmese/English wording |
| 🧪 | **Testing** | Add or run checks for web and Flutter; report flaky behavior |

> **Found a security vulnerability?** Please do **not** open a public issue — follow [SECURITY.md](./SECURITY.md#-reporting-a-vulnerability) instead.

## ⚙️ Dev Setup

### 🌐 Web App (React + Vite + TypeScript)

```bash
git clone https://github.com/AungPyaeSoneUCS/Yangon-YBS-Guide.git
cd Yangon-YBS-Guide
npm install
cp .env.example .env.local   # optional: fill in only the services you use
npm run dev
```

Before opening a PR, verify:

```bash
npm run typecheck
npm run build
```

### 📱 Flutter App

```bash
cd flutter_app
flutter pub get
flutter analyze
flutter test
flutter build web --release --no-wasm-dry-run
```

Flutter CI runs `pub get`, `analyze`, `test`, and a web release build on PRs touching `flutter_app/**` (see [`.github/workflows/flutter.yml`](./.github/workflows/flutter.yml)).

### 🔑 Local secrets

- Use `.env.local` for local credentials; it is git-ignored.
- Never commit `TURSO_AUTH_TOKEN`, `ADMIN_PASSWORD`, `GEMINI_API_KEY`, signing keys (`*.jks`, `key.properties`), or real user data.
- See [SECURITY.md](./SECURITY.md#-secret-handling) for details.

![Animated route divider](./docs/divider.svg)

## 📏 Conventions

- **TypeScript first:** keep types in [`types.ts`](./types.ts) and avoid `any` in new code where practical.
- **Path alias:** `@/*` maps to the repo root (see [`tsconfig.json`](./tsconfig.json)).
- **Styling:** follow the design tokens in [`index.css`](./index.css) and Tailwind utilities; keep components using `@layer components` so utility overrides keep working.
- **UI language:** support both English and Burmese with readable spacing and touch-friendly targets.
- **Privacy:** location access must stay opt-in with an in-app disclosure; never add tracking or send precise GPS coordinates during normal route search.
- **API endpoints:** validate inputs, use parameterized SQL statements, and avoid leaking secrets or stack traces in responses.
- **Commits:** write clear, imperative messages, e.g. `Fix stop search for uppercase queries`, `Add animated docs header`.

## 📬 Pull Request Flow

1. 🍴 **Fork** the repository and create a focused branch from `main`:
   ```bash
   git checkout -b fix/short-description
   ```
2. 🛠️ **Make your change** — keep PRs focused on one issue or feature.
3. ✅ **Run the checks** listed in [Dev Setup](#️-dev-setup) and make sure no secrets or build artifacts are staged.
4. 📝 **Describe your PR**: what changed, why, how to test it, and screenshots for UI changes.
5. 🔗 **Link the issue** (e.g. `Closes #123`) when applicable.
6. 💬 **Respond to review** — maintainers may ask for small adjustments before merging.

**Review checklist:**

- [ ] `npm run typecheck` and `npm run build` pass (web changes)
- [ ] `flutter analyze` and `flutter test` pass (Flutter changes)
- [ ] No secrets, `.env.local`, or signing files committed
- [ ] Privacy-first behavior preserved (opt-in location, no unnecessary data collection)
- [ ] Docs updated when behavior or setup changes

## 💬 Code of Conduct

Be respectful, welcoming, and constructive. We welcome contributors of every background and skill level.

- ✅ Assume good intent, give actionable feedback, and credit others' work.
- ❌ No harassment, discrimination, personal attacks, or doxxing.
- ❌ No spam, low-quality automated PRs, or intentional disruption.

Report conduct concerns privately to **[aungpyaesone.ucsm@gmail.com](mailto:aungpyaesone.ucsm@gmail.com)**.

## 📄 License

By contributing, you agree that your contributions are licensed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**, the same license as this project. See [`LICENSE`](./LICENSE).

---

<div align="center">
  <sub>🚌 Thanks for helping make Yangon transit easier for everyone · 💛</sub>
</div>
