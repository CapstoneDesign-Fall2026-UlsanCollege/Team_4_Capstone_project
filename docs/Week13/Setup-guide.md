# Setup Guide

**Project:** CampusVibes — Team 4  
**Last updated:** November 29, 2026 
**Course:** Capstone Design — Fall 2026  
**Institution:** Ulsan College  

## What this project does

CampusVibes is a student-focused web application that helps students discover campus events, connect with other students, share campus moments, and manage their personal activities.

The application includes event discovery, search and filtering, community feeds, messaging, notifications, personal planning, and AI-assisted event discovery.

## Requirements

### For viewing the live application

- A computer, tablet, or smartphone.
- A modern web browser such as Google Chrome or Microsoft Edge.
- An internet connection.
- A registered account for authenticated features.
- No account is required for the guest demo.

### For running the project locally

- Git.
- Node.js 24.x.
- npm.
- Visual Studio Code or another code editor (optional).
- Access to the CampusVibes GitHub repository.

### Optional requirements

- Firebase CLI and Java 21 or later for emulator testing.
- Playwright Chromium for automated browser testing.
- Gemini API configuration for online AI conversations.
- Cloudinary configuration for shared photo uploads.

Guest-mode setup does not require private API keys or exclusive access to a team member's account.

## How to run or view the project

### Option 1 — View the live application

1. Open [CampusVibes](https://campusvibe-theta.vercel.app/).
2. Select **Explore Events** to access the guest demo without creating an account.
3. Navigate to Discover to browse available sample events.
4. Search for events using keywords or apply category and date filters.
5. Open an event to view its details.
6. If no matching events appear, clear the filters or select All dates or Past events.
7. Register or log in using your own student account to access authenticated features.
8. Complete email verification if required.
9. Access the Dashboard, published event listings, Saved Events, and personal RSVP planning.

### Guest and authenticated event availability

During the independent handoff trial on November 28, 2026:

| Access mode | Observed event availability |
|---|---|
| Guest mode | 9 sample events |
| Authenticated student mode | 24 events, including 15 published campus events and 9 sample events |

Event availability may change depending on authentication status, selected filters, available data, and deployment conditions.

These counts represent observations from the tested session and are not guaranteed permanent event totals.

The observed published event availability does not establish complete Firestore integration or database security verification.

### Option 2 — Run the project locally

1. Open PowerShell or a terminal.

2. Clone the project repository:

   ```sh
   git clone https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project.git
   ```

3. Enter the project directory:

   ```sh
   cd Team_4_Capstone_project
   ```

4. Install project dependencies:

   ```sh
   npm ci
   ```

5. Start the development server:

   ```sh
   npm run dev
   ```

6. Open the local URL displayed in the terminal.

7. Select **Explore Events** to access the guest demo.

8. To stop the development server, press `Ctrl+C`.

### Production build

Run the following command from the repository root:

```sh
npm run build
```

The production build output is located in:

`frontend/react-app/dist/`

## How to test/check the project

### Manual verification

The following checks provide a basic starting point for new users and maintainers.

| Check ID | Test | Expected result |
|---|---|---|
| SG-01 | Open application | CampusVibes loads successfully. |
| SG-02 | Guest access | Discover opens without requiring login. |
| SG-03 | Event search | Relevant events are displayed. |
| SG-04 | Category filters | Events are filtered correctly. |
| SG-05 | Event details | Selected event information is displayed. |
| SG-06 | Empty search | An appropriate no-results state is displayed. |
| SG-07 | Login | Valid credentials open the authenticated application. |
| SG-08 | Dashboard | Dashboard and navigation work correctly. |
| SG-09 | Mobile layout | Main controls remain accessible and readable. |
| SG-10 | Page refresh | Application reloads without unexpected errors. |

These are general setup verification checks and must not be confused with the 22 independent Week 13 manual test cases.

The actual independent reviewer results are documented in [Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211).

### Automated verification

Run the following commands from the repository root.

Install the required browser:

```sh
npx playwright install chromium
```

Run the automated browser smoke tests:

```sh
npm run test:smoke
```

Verify the production build:

```sh
npm run build
```

Check backend behavior:

```sh
npm run test:backend
```

Check map and trip planner functionality:

```sh
npm run test:maps --workspace frontend/react-app
```

Check account persistence:

```sh
npm run test:account --workspace frontend/react-app
```

Check notification functionality:

```sh
npm run test:notifications --workspace frontend/react-app
```

Check the Assistant functionality:

```sh
npm run test:assistant --workspace frontend/react-app
```

Check live Google Sign-In readiness:

```sh
npm run test:google-signin-live --workspace frontend/react-app
```

The Google Sign-In readiness check verifies provider-page availability and popup-dismissal recovery. It does not complete a real-account login or verify password-reset email delivery.

### Week 13 independent handoff verification

An outside student from Team 5 reviewed the CampusVibes documentation and performed manual testing using the live application.

| Verification item | Details |
|---|---|
| Check | Independent live application viewing and documentation handoff |
| Expected result | The reviewer can understand and access CampusVibes, locate relevant code areas, identify testing commands, and locate backup support contacts. |
| Actual result | The reviewer accessed the live application and reported successful completion of documentation, guest, authenticated student, architecture, and code ownership checks. |
| Reviewer | Oli J.N. Taj (`jn-oli`) — Team 5 |
| Testing date | November 28, 2026 |
| Operating system | Windows 11 |
| Browser | Google Chrome |
| Environment | Live deployment |
| Manual testing result | 22/22 reported PASS |
| Reported failures | 0 |
| Local development execution | NOT RUN |
| Automated test execution | NOT RUN |
| Reviewer assistance details | Refer to the final reviewer confirmation in Issue #211. |
| Peer Test Notes | Submitted through PR #212. |
| PR merge status | MERGED — Independent Peer Test Notes PR #212 has been merged into the original Team 4 repository. |

#### Independent verification results

| Testing area | Total checks | Reported PASS |
|---|---:|---:|
| Documentation and Setup | 3 | 3 |
| Guest Core Journey | 4 | 4 |
| Architecture and Code Ownership | 5 | 5 |
| Authenticated Student Journey | 10 | 10 |
| **Total** | **22** | **22** |


#### November 30 — Independent Documentation Retest

**Reviewer:** Oli J.N. Taj (`jn-oli`) — Team 5  
**Coordinator:** `DevyanaCT` — Team 4  
**Retest Date:** November 30, 2026  
**Environment:** Windows 11 / Google Chrome  
**Status:** COMPLETED — 8/8 PASS, 0 FAIL (reviewer-reported)

| Verification | Result |
|---|---|
| Updated README instructions | PASS |
| Updated Setup Guide instructions | PASS |
| Guest access using documentation | PASS |
| Sample versus published event explanation | PASS |
| Date-filter instructions | PASS |
| Empty-search recovery instructions | PASS |
| Architecture, testing commands and backup contacts | PASS |
| Previous documentation concerns resolved | PASS |

**Reviewer Feedback:**

The reviewer confirmed that the corrected README and Setup Guide are clear and usable for the tested handoff scenarios.

**Assistance required:** None.  
**Remaining documentation issues:** None observed.  
**Previous documentation concerns:** Resolved.

**Evidence:** [Independent Documentation Retest](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214).

**Scope:** These eight documentation checks are separate from the original 22/22 manual handoff results. They do not establish full production security verification or unconditional MVP approval.

#### Evidence

- [Independent Manual Testing — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Documentation, Guest Testing and Architecture Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7223314214)
- [Authenticated Student Journey Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7224085540)
- [Independent Peer Test Notes — PR #212](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/212)

#### Documentation improvements following the trial

The independent handoff trial identified opportunities to improve the documentation:

- Clarify the difference between guest sample events and authenticated published event listings.
- Explain how to browse past events and clear filters when no matching events are displayed.
- Distinguish live application verification from local development and automated test execution.
- Maintain clear links to architecture documentation, testing commands, and shared support contacts.

The Setup Guide has been updated to address these observations.

Independent retesting of the corrected README and Setup Guide was completed on November 30, 2026, by external reviewer Oli J.N. Taj (`jn-oli`) from Team 5.

The reviewer reported **8/8 PASS, 0 FAIL**, confirmed that the previous documentation concerns were resolved, required no assistance from Team 4, and observed no remaining documentation issues.

This retest is separate from the original November 28 handoff trial (22/22 reported PASS).


This trial does not establish complete production Firestore verification, database security verification, or full MVP approval.
## Where to find code areas and checks

### Current area map and documentation

- [AI Use and Code Ownership Audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/95322c49ce1497b9656a317a1c53c54e2f97d28e/docs/Week13/Ai-use-audit-ownership.md)
- [Project README](../../README.md)
- [Feature Verification Records](../../frontend/react-app/verification/)
- [Team Documentation](../)
- [GitHub Issues](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues)
- [GitHub Pull Requests](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pulls)
- [Week 13 Architecture Sketch](Architecture-Sketch.md)
- [Independent Handoff Verification — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Independent Peer Test Notes — PR #212](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/212)
  
### Code boundaries

| Area | Code location | Verification |
|---|---|---|
| Authentication and navigation | `frontend/apps.js` | Manual login and navigation checks |
| Dashboard | `frontend/dashboard.js` | Browser smoke tests |
| Event discovery | `frontend/discover.js` | Search, filtering, and event detail checks |
| Sample event data | `frontend/events.json` | Event catalog verification |
| React application | `frontend/react-app/src/` | Build and browser smoke tests |
| Backend API entry points | `backend/api/` | Backend automated tests |
| Backend services | `backend/src/` | Backend automated tests |
| Firebase configuration | `backend/firebase/` | Firestore permission tests |
| Frontend automated testing | `frontend/react-app/tests/` | Browser and feature-specific checks |
| Backend automated testing | `backend/tests/` | Backend and database-permission checks |
| Documentation and evidence | `docs/` | Independent handoff review |

### Cross-area handoff

The application contains several connected areas that a new maintainer should understand.

| Cross-area connection | Description |
|---|---|
| Discover → Event catalog | Guest mode uses the code-based sample event catalog in `frontend/events.json`. |
| Discover → Published event data | During the independent authenticated trial, the reviewer observed 15 published events alongside 9 sample events. Complete production Firestore verification remains a separate release requirement. |
| Frontend → Firebase | Authentication and account/shared data depend on Firebase Authentication and Firestore. |
| Frontend → Backend | Server-side integrations are accessed through `/api/assistant` and `/api/feed-photo`. |
| Backend → Gemini | Optional online AI conversations depend on Gemini configuration. |
| Backend → Cloudinary | Shared photo uploads depend on Cloudinary configuration. |
| Application → QA | Browser smoke tests, backend tests, and feature-specific checks provide verification evidence. |

### Which check should a new teammate or maintainer run first?

The recommended first check is opening the live application in guest mode and verifying event discovery.

For local development, run:

```sh
npm ci
npm run build
```

After the build succeeds, install Chromium and run the browser smoke tests:

```sh
npx playwright install chromium
npm run test:smoke
```

If a check fails, review the relevant code area, existing verification records, and GitHub issues before making changes.

### Who can help with a handoff if the relevant steward is unavailable?

| Team member | GitHub |
|---|---|
| Ujjal Poudel | [ujjalpoudel75](https://github.com/ujjalpoudel75) |
| Devyana | [DevyanaCT](https://github.com/DevyanaCT) |
| Prachi | [prachi2061](https://github.com/prachi2061) |
| Tulsey | [tulseyy8848](https://github.com/tulseyy8848) |

Consult the current [AI Use and Code Ownership Audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/95322c49ce1497b9656a317a1c53c54e2f97d28e/docs/Week13/Ai-use-audit-ownership.md) for area-specific primary and backup contacts.

All team members can refer to the shared repository, documentation, verification records, and GitHub issues.

The basic setup and guest verification process should not depend on one student's private files, credentials, or account.

## Known problems

| Problem or limitation | Proposed severity | Workaround or plan |
|---|---|---|
| Complete production Firestore event loading verification remains outstanding, although published events were observed during authenticated peer testing. | Major — release verification gap | Retain the approved sample-event fallback until production verification requirements are satisfied. |
| Gemini availability depends on provider configuration. | Minor | Use the local Assistant fallback. |
| Photo uploads require Cloudinary configuration. | Minor | Use text-only community posts when photo services are unavailable. |
| Google authentication depends on Firebase-authorized domains. | Major if unavailable | Verify provider and domain configuration; use email/password authentication as an alternative where available. |
| Event suggestion approval does not automatically publish events. | Minor | Treat suggestions as a separate review workflow. |
| Sample event locations may not have verified coordinates. | Minor | Confirm or correct the destination before requesting map directions. |
| Date and category filters may return no matching events. | Minor — usability observation | Clear filters or browse past events using the documented controls. |
| Independent local development setup was not executed during the peer trial. | Verification gap | Perform a separate local setup trial if required. |
| Previous README and Setup Guide documentation concerns | RESOLVED — November 30 independent retest | External reviewer `jn-oli` reported 8/8 PASS, 0 FAIL. No assistance was required, and no remaining documentation issues were observed. |

The independent live application handoff trial recorded 22/22 reported PASS results with no reported functional failures.

These observations do not establish full MVP approval or complete production readiness.

### November 30 — Firestore QA Handoff Decision

The implementation-owner review recorded in [Issue #206](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/206#issuecomment-7268816421) accepted the existing 18 automated Firestore cases for the local emulator handoff scope.

An additional duplicate manual run is not required for that bounded handoff.

The separate manual terminal-error callback and actual Retry-button activation/recovery scenarios remain **NOT RUN manually**, not PASS.

Production-provider failure verification and unconditional MVP approval remain separate decisions tracked in Issue #177.

No new application changes or manual test execution are claimed by this documentation update.

## Frozen MVP and final-demo protection

This setup guide supports the existing CampusVibes application and does not introduce changes to application functionality.

- Preserve the existing working features.
- Do not change authentication or database security rules during documentation work.
- Do not expose private credentials or API secrets.
- Distinguish sample data from verified live production data.
- Distinguish implemented features from verified final-demo features.
- Do not report unexecuted tests as PASS.
- Review the frozen final-demo promise against independent handoff results.
- Update roadmap risks or fallbacks if the handoff trial identifies a gap affecting the final demonstration.

## Demo link or screenshots

- [Live CampusVibes Application](https://campusvibe-theta.vercel.app/)
- [GitHub Repository](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project)
- [Project README](../../README.md)
- [Desktop Preview](../../.github/assets/campusvibes-desktop.png)
- [Mobile Preview](../../.github/assets/campusvibes-mobile.png)
- [Feature Verification Records](../../frontend/react-app/verification/)

### Desktop preview

![CampusVibes desktop preview](../../.github/assets/campusvibes-desktop.png)

### Mobile preview

![CampusVibes mobile preview](../../.github/assets/campusvibes-mobile.png)

The existing screenshots demonstrate the local guest interface. The mobile screenshot represents a browser viewport rather than physical-device verification.

### Week 13 independent handoff evidence

Independent reviewer screenshots and manual testing results were submitted by Oli J.N. Taj (`jn-oli`) from Team 5.

- [Independent Manual Testing — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Documentation and Guest Testing Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7223314214)
- [Authenticated Student Testing Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7224085540)
- [Independent Peer Test Notes — PR #212](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/212)

The screenshots document the independent live application trial conducted on November 28, 2026.

## Week 13 Handoff Status

- [x] Project purpose documented.
- [x] Setup instructions documented.
- [x] Software requirements documented.
- [x] Live application access instructions documented.
- [x] Local development instructions documented.
- [x] Code boundaries documented.
- [x] Cross-area connections documented.
- [x] Testing commands documented.
- [x] Known limitations documented.
- [x] Shared support contacts documented.
- [x] Documentation reviewed against the latest frozen MVP records.
- [x] Independent live application viewing trial performed.
- [x] Outside reviewer located the area map and relevant checks.
- [x] Independent screenshot evidence collected and linked.
- [x] Independent manual testing results recorded — 22/22 reported PASS.
- [x] Peer Test Notes prepared and submitted through PR #212.
- [x] Independent reviewer contribution submitted through a separate fork and branch.
- [x] Documentation PR #212 reviewed and approved by DevyanaCT.
- [x] Peer Test Notes prepared and submitted through PR #212.
- [x] Independent reviewer contribution submitted through a separate fork and branch.
- [x] Documentation PR #212 reviewed and approved by DevyanaCT.
- [x] Peer Test Notes PR #212 merged.
- [x] Setup Guide updated using independent review observations.
- [x] Setup Guide improvement PR submitted.
- [x] Corrected documentation independently retested.
- [x] Roadmap risks or fallbacks reviewed against the frozen final-demo promise.
- [x] Weekly Report updated with evidence links.

## Completion criteria

The Week 13 setup and handoff task will be considered complete when an independent reviewer can understand, view, or run CampusVibes using the shared documentation without depending on a single team member.

The reviewer must also be able to locate the relevant code areas, verification commands, and shared support contacts.

The handoff results, observed difficulties, documentation improvements, and supporting evidence must be linked in GitHub.

---

---
---

**Prepared and updated by:** Devyana (`DevyanaCT`)  
**Independent Reviewer:** Oli J.N. Taj (`jn-oli`) — Team 5  
**Team:** Team 4 — CampusVibes  
**Week:** 13 — Documentation, Setup, and Handoff Proof  
**Originally prepared:** November 26, 2026  
**Independent testing date:** November 28, 2026  
**Last updated:** November 30, 2026  
**Original Manual Verification:** 22/22 Reported PASS — November 28, 2026  
**Independent Documentation Retest:** 8/8 Reported PASS — November 30, 2026  
**Assistance Required:** None  
**Remaining Documentation Issues:** None observed  
**Evidence:** Issue #211 and independent documentation retest report  
**Independent Peer Test Notes:** PR #212 — MERGED  
**Status:** COMPLETED — Setup Guide Updated and Independent Documentation Retest Passed. Final MVP approval remains a separate team decision.

