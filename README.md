<div align="center">
  <img src="frontend/react-app/public/assets/campusvibes-logo.png" alt="CampusVibes logo" width="88" />
  <h1>CampusVibes</h1>
  <p><strong>Discover campus events. Share campus moments. Stay connected.</strong></p>
  <p>Team 4 · Ulsan College · Capstone Design, Fall 2026</p>
  <p>
    <a href="https://campusvibe-theta.vercel.app/">Live demo</a> ·
    <a href="#core-demo-path">Core journey</a> ·
    <a href="#quick-start">Quick start</a> ·
    <a href="#verification-status">Verification</a> ·
    <a href="#project-structure">Architecture</a>
  </p>
  <p>
    <a href="https://campusvibe-theta.vercel.app/"><img src="https://img.shields.io/badge/Live_Demo-Open_CampusVibes-7C3AED?style=for-the-badge&logo=vercel&logoColor=white" alt="Open the CampusVibes live demo" /></a>
    <a href="#explore-the-experience"><img src="https://img.shields.io/badge/Explore-Events_%7C_Feed_%7C_Assistant-EC4899?style=for-the-badge&logo=sparkles&logoColor=white" alt="Explore CampusVibes features" /></a>
    <a href="#quick-start"><img src="https://img.shields.io/badge/Run_Locally-Node.js_24-06B6D4?style=for-the-badge&logo=node.js&logoColor=white" alt="Run CampusVibes locally with Node.js 24" /></a>
    <a href="#verification-status"><img src="https://img.shields.io/badge/Scope-Verified_Boundaries-F59E0B?style=for-the-badge&logo=checkmarx&logoColor=white" alt="Read CampusVibes verification boundaries" /></a>
  </p>
</div>

CampusVibes is a student-focused campus activity platform for finding events, planning what to attend, and staying connected with the people and communities around you. The product brings event discovery, a shared campus feed, messaging, notifications, profiles, and a guided assistant into one approachable experience.

<div align="center">
  <strong>Choose your starting point</strong><br />
  <a href="https://campusvibe-theta.vercel.app/">🎓 Try the live demo</a> ·
  <a href="#core-demo-path">🧭 Follow the core journey</a> ·
  <a href="#quick-start">🛠️ Run it locally</a> ·
  <a href="#documentation-and-evidence">📚 Read the evidence</a>
</div>

---

## Product at a glance

| Workspace | Purpose |
|---|---|
| **Community** | Discover upcoming events, search and filter listings, open event details, save plans, RSVP, and plan a route. |
| **Campus Vibe-Feed** | Share campus moments, react to posts, comment, and keep private saved posts. |
| **Assistant** | Ask about the available campus event catalog and get help using CampusVibes. |
| **Profile** | Manage identity details, interests, saved activity, and progress badges. |

## Core demo path

The reliable MVP journey is intentionally focused:

```text
Landing → Sign in → Dashboard → Discover Events
        → Search / Category Filter → Event Details
        → Session Refresh → Logout
```

Feed, Assistant, profile, badges, suggestions, maps, notifications, RSVP, and messaging are supporting capabilities. Their evidence is documented separately and does not silently expand the frozen core promise.

## Explore the experience

### Find the right event

- Browse upcoming events using campus-time date controls.
- Search by event, host, or interest.
- Filter by category, date range, listing type, and saved status.
- Distinguish **Sample listing** from **Published campus event** directly on event cards.
- Open event details with title, schedule, venue, host, description, save, share, RSVP, and map actions.

### Make a plan

- Save events to a personal account.
- RSVP and retain the plan across refreshes and sessions.
- Open the selected event as a map destination.
- Use a typed starting point or optional current location in the Trip Planner.
- View available transit, walking, driving, or cycling routes when the map provider supports them.

### Stay connected

- Publish shared text and event posts in Campus Vibe-Feed.
- Add one compressed post photo when Cloudinary is configured.
- Like, comment, save, and filter feed activity.
- Send messages to accepted friends with unread and read-state indicators.
- Receive one account-aware notification inbox for Community and Feed activity.

### Personalize the campus experience

- Edit a profile photo, bio, study details, campus, year, and interests.
- Track planning progress with persistent badges.
- Submit event suggestions as drafts or to the shared review queue.
- Use the Assistant for local event questions, with an optional Gemini provider path and a local fallback.

## Data and trust boundaries

CampusVibes labels its data sources so a demo result is not mistaken for a production claim.

| Access mode | Available data | Persistence and limits |
|---|---|---|
| **Guest demo** | Nine illustrative sample events from [`frontend/events.json`](frontend/events.json). | Guest saves and preferences stay in that browser. No account is required. |
| **Verified account** | Sample events plus published campus events allowed by the account's Firestore permissions. | Saved events, personal plans, profile data, feed activity, and notifications synchronize with the account where implemented. |
| **Optional providers** | Gemini conversations and Cloudinary poster/photo operations. | Provider configuration is required. Missing configuration leaves the local helper available and disables the related upload/provider path. |

Sample venues are illustrative. Published locations come from their publication records. Map search and route availability depend on provider coverage and do not, by themselves, verify a real-world venue address.

## Visual tour

<p align="center">
  <img src=".github/assets/campusvibes-desktop.png" alt="CampusVibes event discovery page in a desktop guest demo" width="820" />
</p>

<p align="center"><em>Event discovery with search, filters, listing-source labels, and campus picks.</em></p>

<details>
  <summary>View the mobile event-details preview</summary>
  <p align="center">
    <img src=".github/assets/campusvibes-mobile.png" alt="CampusVibes event details in a 390-pixel mobile browser viewport" width="320" />
  </p>
  <p align="center"><em>This is a browser viewport preview, not a physical-device test.</em></p>
</details>

## Quick start

### Requirements

- Node.js 24.x for deployment parity
- npm
- Java 21+ only when running the Firestore emulator checks

### Run locally

```sh
git clone https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project.git
cd Team_4_Capstone_project
npm ci
npm run dev
```

Open the Vite URL printed in the terminal. Select **Explore events** for the guest experience, or sign in with an account configured for the project to exercise account-backed features.

Create a production build with:

```sh
npm run build
```

The frontend build is written to `frontend/react-app/dist/`. Local development also serves the backend handlers used by `/api/assistant`, `/api/feed-photo`, and `/api/suggestion-photo`.

## Project structure

```text
Team_4_Capstone_project/
├── backend/
│   ├── api/                 Vercel API entry points
│   ├── src/                 Assistant and photo-provider handlers
│   ├── firebase/            Firestore rules, indexes, and emulator configs
│   └── tests/               Backend API and permission checks
├── frontend/
│   ├── index.html            Community shell
│   ├── apps.js               Authentication and navigation behavior
│   ├── dashboard.js          Dashboard interactions and progress
│   ├── discover.js           Event discovery and details
│   ├── events.json           Guest sample catalog
│   └── react-app/
│       ├── api/              Thin Vercel adapters
│       ├── src/               React UI and shared client stores
│       ├── public/            Product assets
│       ├── tests/             Unit and browser checks
│       └── verification/      Dated test receipts and screenshots
├── docs/                     Reports, architecture, QA, and handoff evidence
├── firebase.json              Root Firebase CLI configuration
├── package.json               Workspace scripts
└── package-lock.json          Reproducible dependency lockfile
```

### Architecture

```mermaid
flowchart LR
    UI["React + Vite frontend"] --> Catalog["Sample event catalog"]
    UI -->|"Auth, published events, account records"| Firebase["Firebase Auth + Firestore"]
    UI -->|"Assistant and photo requests"| API["Backend API handlers"]
    API -->|"Identity, ownership, usage checks"| Firebase
    API -->|"Optional conversations"| Gemini["Gemini"]
    API -->|"Photo operations"| Cloudinary["Cloudinary"]
```

The Vercel project uses `frontend/react-app` as its application root while backend handlers remain available from the workspace. Firestore rules and indexes are deployed separately from the application bundle.

## Configuration

### Firebase

Browser configuration lives in [`frontend/react-app/src/firebase.js`](frontend/react-app/src/firebase.js). Firestore rules, indexes, and emulator configurations are in [`backend/firebase`](backend/firebase/).

Google sign-in requires the provider to be enabled and the exact website hostname to be listed under **Firebase Authentication → Settings → Authorized domains**. The production hostname is `campusvibe-theta.vercel.app`; a Vercel deployment does not automatically update Firebase's authorized-domain list.

### Optional Gemini and Cloudinary providers

Create `frontend/react-app/.env.local` for local provider integrations:

```dotenv
GEMINI_API_KEY=replace_with_your_gemini_key
CLOUDINARY_CLOUD_NAME=replace_with_your_cloud_name
CLOUDINARY_API_KEY=replace_with_your_cloudinary_key
CLOUDINARY_API_SECRET=replace_with_your_cloudinary_secret
```

Keep secrets out of Git and never prefix server secrets with `VITE_`. Configure the same variables in Vercel only for the environments that need them. Photo uploads use Cloudinary rather than a Firebase Storage bucket.

## Testing

Run commands from the repository root:

| Command | What it covers |
|---|---|
| `npm run build` | Production frontend build. |
| `npm run test:backend` | Backend authentication, validation, ownership, and provider behavior. |
| `npm run test:rules` | Firestore permission checks against the local emulator. |
| `npm run test:smoke` | Desktop/mobile Playwright smoke suite. |
| `npm run test:assistant --workspace frontend/react-app` | Local Assistant engine, search, and conversation behavior. |
| `npm run test:account --workspace frontend/react-app` | Account persistence and synchronization. |
| `npm run test:notifications --workspace frontend/react-app` | Notification mapping, filters, and activity state. |
| `npm run test:maps --workspace frontend/react-app` | Map URLs, route modes, coordinates, and distance helpers. |
| `npm run test:google-signin-live --workspace frontend/react-app` | Domain allowlist, provider handoff, and popup recovery without entering credentials. |

Install Chromium once before the browser suite:

```sh
npx playwright install chromium
npm run test:smoke
```

To run the Firestore checks locally, start the isolated emulators in one terminal:

```sh
firebase emulators:start --project demo-campusvibe-feed --config backend/firebase/firebase.account-test.json --only auth,firestore
```

Then run the rules suite in a second PowerShell terminal:

```powershell
$env:FIRESTORE_EMULATOR_HOST = "127.0.0.1:8180"
npm run test:rules
```

Feature-specific receipts in [`frontend/react-app/verification`](frontend/react-app/verification/) record dates, environments, screenshots, and boundaries for individual checks.

## Verification status

- **Core candidate:** The named frozen candidate is commit `e5f1888aa4600ac2013d6bda34a55554ba68195f`, deployed at [`campusvibe-fnh5f79me-campus-vibe.vercel.app`](https://campusvibe-fnh5f79me-campus-vibe.vercel.app/). This identity is separate from later supporting changes.
- **Authentication:** Named November retests reported passing Google sign-in/session checks on the frozen candidate. Provider-page readiness checks do not prove every account, password-reset delivery, or recovery scenario.
- **Firestore:** The bounded local emulator handoff includes accepted automated permission checks and recovery evidence. Manual terminal-error and actual Retry-click scenarios remain separately identified where they were not run.
- **Provider uploads:** Poster/photo behavior depends on Cloudinary configuration. Emulator and mocked-provider checks do not establish a new live provider-upload result.
- **Release boundary:** The core journey and supporting features are documented separately. Final presentation rehearsal, accepted limitations, and the team’s final release decision belong in the handoff record rather than being inferred from screenshots or individual tests.

## Documentation and evidence

- [Week 14 report](docs/Week14/Weekly-Report.md)
- [Final demo script](docs/Week14/Final-Demo-Script.md)
- [Contribution receipt audit](docs/Week14/Contribution-Receipt-Audit.md)
- [Week 13 setup guide](docs/Week13/Setup-guide.md)
- [Architecture sketch](docs/Week13/Architecture-Sketch.md)
- [AI use and code ownership audit](docs/Week14/ai-use-and-code-ownership-audit.md)
- [QA checklist](docs/Week12/QA-Checklist.md)
- [MVP handoff and release gate — Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)
- [Issues](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues) · [Pull requests](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pulls)

## Contributing

Use a focused branch and pull request for each change:

1. Open or reference the relevant issue.
2. Describe the user-facing behavior and the exact files changed.
3. Add a repeatable check or evidence link.
4. Keep implemented behavior, tested behavior, planned work, and known limitations clearly separated.
5. Keep provider keys, account credentials, and private student data out of commits and screenshots.

## Team

| Member | GitHub |
|---|---|
| Devyana | [DevyanaCT](https://github.com/DevyanaCT) |
| Tulsey | [tulseyy8848](https://github.com/tulseyy8848) |
| Ujjal Poudel | [ujjalpoudel75](https://github.com/ujjalpoudel75) |
| Prachi | [prachi2061](https://github.com/prachi2061) |

Instructor: **DJ Twone**. See [`docs/TEAM_MEMBERS.md`](docs/TEAM_MEMBERS.md) for the shared team record.

## License

This is an academic capstone repository. No project license has been specified.
