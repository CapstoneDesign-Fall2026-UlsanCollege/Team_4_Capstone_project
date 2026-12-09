
# AI Use and Code Ownership Audit

**Team:** Team 4 — CampusVibes
**Course:** Capstone Design — Fall 2026
**Week / Sprint:** Weeks 14–16 — Final Demo Preparation and Handoff
**Original Audit:** Week 10 — November 4, 2026
**Last Updated:** December 8, 2026
**Current Status:** PARTIALLY COMPLETE — Code ownership, QA, documentation, and bounded UI/UX hardening evidence recorded; final ownership confirmations, rehearsal, and release approval pending.

> AI can help, but the team owns the code and documentation it submits. Each student contributes a roadmap slice and helps steward a codebase area.

Follow course and assignment rules on whether AI use is permitted. Record permitted use accurately; do not use this audit as permission to use AI for otherwise restricted tasks.

Keep this document as the team's current codebase ownership reference across sprints. Update it when code responsibilities, stewards, backups, or verification checks change. Weekly Reports should link to this audit instead of copying the full area map.

---

## 1. AI Use Notes

Record AI assistance honestly. AI-generated suggestions, code, tests, and documentation remain the responsibility of the students who review and submit them.

| PR / commit / file | AI used? | What AI helped with | What the team reviewed or changed | Review/test evidence |
|---|---|---|---|---|
| [PR #135 — Google Sign-In Domain](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/135) | Yes — Codex | Firebase domain diagnosis, authentication configuration, browser readiness script, and technical explanation | Provider configuration and popup recovery tested; real-account authentication subsequently received separate Week 12 verification | [Authentication #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167) |
| [PR #132 — Event Destination Prefill](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/132) | Yes — Codex | Generated or edited map-related code, tests, and explanation | Destination prefill, journey-link behavior, and regression coverage documented; later Trip Planner manual QA completed separately | [Trip Planner #197](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197) |
| [PR #136](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/136) and [PR #137](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/137) | Yes — Codex | Documentation, browser automation, link checks, and roadmap handoff | Existing results were recorded with expected/actual behavior and limitations | Original Week 9–10 evidence |
| [PR #145 — Light/Dark Theme Toggle](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/145) — `DevyanaCT` | Yes — ChatGPT | Assisted with dedicated Playwright test generation, source-code explanation, troubleshooting, and documentation | DevyanaCT reviewed theme code and ran tests. Prachi independently reviewed and approved the PR | 80 Playwright PASS; dedicated theme-toggle test PASS |
| Firestore verification — `DevyanaCT` | Yes — ChatGPT-assisted guidance | Assisted with understanding Firestore requests, test procedures, troubleshooting, and documentation | DevyanaCT independently performed and documented verification. No production Firestore records were modified during isolated local Emulator testing | [Firestore #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166) |
| Week 10 Core QA — `ujjalpoudel75` | Yes — ChatGPT | Helped understand testing requirements, Playwright results, and authentication behavior | Ujjal independently performed manual and automated checks and investigated a timeout | [Core QA #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138) |
| Local Setup and Testing — `tulseyy8848` | Yes — ChatGPT | Helped understand requirements and organize testing documentation | Tulasa independently started the development server and verified application behavior | [Setup #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/118) |
| Week 10 Ownership Audit and implementation documentation | Yes — Codex | Source inspection, documentation drafting, evidence validation, and audit organization | Technical evidence documented; individual human explanation and ownership confirmation must remain distinct from automated verification | [Ownership Audit #139](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/139) |
| Week 13–15 documentation — `DevyanaCT` | Yes — ChatGPT | Assisted with preparing and updating Setup Guide content, audit summaries, QA reports, final-demo script, and readiness checklists | Drafts organized from existing evidence; responsible students must verify correctness and confirm submitted versions | [Handoff #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211), [Retest #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214) |
| Other AI-assisted application changes | Individual confirmation required | Each student must disclose their own additional AI-assisted files or PRs | Human review, explain-back, and testing must be linked to the relevant changes | To be completed by individual contributors |
| [PR #221 — Dark Mode Contrast and Theme Correction](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221) — `DevyanaCT` | Yes — ChatGPT; implementation agent to be confirmed if different | Assisted with Dark Mode defect analysis, CSS implementation guidance, Git diff inspection, verification planning, and documentation | DevyanaCT reported the defect, prepared the correction, collected Git diffs, and attached post-merge screenshots. Prachi independently reviewed the exact commit and approved the scoped CSS correction. Author ownership explain-back remains pending. | [Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220), [PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221) — 8/8 independent automated browser combinations PASS |
| Week 14 Core Journey QA — `ujjalpoudel75` | Yes — ChatGPT | Assisted with testing guidance, interpreting candidate SHA requirements, and preparing the Week 14 QA report | Ujjal personally performed the nine manual core-journey checks and reported 9/9 PASS. No application code changes were made. Email/password fallback was NOT RUN and runtime SHA was NOT VERIFIED. | [Week 14 QA — Issue #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138#issuecomment-7549518101) |

### AI Use Clarification

- AI assistance does not replace student understanding or responsibility.
- Every member is responsible for verifying their own submitted work.
- Code-generation assistance and documentation assistance must be recorded accurately.
- Automated test results do not automatically establish successful manual verification.
- Existing historical AI disclosures are retained; they are not assumed to cover every later change.
- No new runtime test is claimed merely because this audit has been updated.
- PR #221 is recorded as an AI-assisted, human-owned CSS correction.
- Independent automated browser verification was performed by `prachi2061`, not by `DevyanaCT`.
- The correction does not establish a new runtime PASS for the November 18 frozen MVP candidate.
- Final author understanding and ownership explain-back must be confirmed separately from AI-assisted source inspection.
---

## 2. Codebase Area Map

This is the current working handoff map based on documented team responsibilities.

Area stewardship means maintaining understanding, repeatable checks, and handoff information. It does not create exclusive file ownership.

| Area | Repository boundary / responsibility | Steward(s) matched to current strengths | Backup / learning partner | Health, documentation, or review check | Evidence link |
|---|---|---|---|---|---|
| Frontend authentication and navigation | `frontend/react-app/src/App.jsx`, `frontend/apps.js`, `frontend/index.html`; Google Sign-In, session handling, Dashboard, and navigation | `prachi2061` — implementation and integration | `ujjalpoudel75` — previously accepted backup | Trace authentication handlers, test login, session persistence, popup recovery, and logout | [#139](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/139), [#167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167) |
| Backend and provider APIs | `backend/api/`, `backend/src/`, `frontend/react-app/api/`, and Vite API integration | `prachi2061` — implementation coordination | `ujjalpoudel75` — previously accepted backup for bounded QA support | Backend tests, provider error handling, validation, and API documentation | [#139](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/139) |
| Firestore data and privacy | `backend/firebase/`, `account-store.js`, `shared-feed-store.js`, Firestore published-event access and security rules | `prachi2061` — implementation; `DevyanaCT` — independent QA | `ujjalpoudel75` — previous QA backup; final boundary confirmation pending | 40 security-rules PASS, 18 automated QA PASS, manual permission-denied UI PASS; production recovery separate | [#166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166) |
| UI, theme, and accessibility | `ThemeToggle.jsx`, `theme.js`, `theme.css`, `assistant.css`, `suggestions.css`, responsive frontend styles and accessibility checks | `DevyanaCT` — theme implementation, UI/UX verification, and bounded styling hardening | `prachi2061` — independent reviewer of PR #145 and PR #221; final backup confirmation pending | Theme switching, persistence, accessible labels, keyboard testing, responsive layouts, heading contrast, and consistent Dark Mode component styling. PR #221 independent automated verification: 8/8 PASS | [PR #145](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/145), [Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220), [PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221) |
| QA and core integration | `frontend/react-app/tests/`, `backend/tests/`, automated/manual regression evidence | `ujjalpoudel75` — core QA; `DevyanaCT` — Firestore and feature QA | `DevyanaCT` — previously accepted backup for core QA | Login → Dashboard → Discover → Search/Filter → Details → Refresh → Logout | [#138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138) |
| RSVP and Event Trip Planner | Event RSVP lifecycle, `frontend/react-app/src/event-maps.js`, journey links, route-provider interactions | Implementation owner to confirm; `DevyanaCT` — independent QA and regression review | Team 4 — backup to confirm | RSVP 12 PASS; Trip Planner verification within documented limits | [#193](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/193), [#197](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197) |
| Build, local setup, and deployment | Root `package.json`, Vite configuration, local setup, production build, and deployment | `tulseyy8848` — local setup/build and frozen-candidate smoke evidence; `prachi2061` — release coordination | `DevyanaCT` — independent local backup reviewer | Week 14 candidate build PASS with large-chunk warning; 118 Playwright smoke PASS; `npm ci` and audit JSON reported 4 vulnerabilities (3 high, 1 critical). Backup and final-demo device verification remain pending. | [#118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/118); [Build evidence](./evidence/tulseyy8848/week14-build-final.txt); [Smoke evidence](./evidence/tulseyy8848/week14-smoke-final.txt); [Audit JSON](./evidence/tulseyy8848/week14-npm-audit.json) |
| Documentation and independent handoff | README, Setup Guide, Architecture Sketch, ownership audit, Peer Test Notes, Final Demo Roadmap | `DevyanaCT` — documentation preparation and handoff coordination | Internal Team 4 backup to confirm; `jn-oli` — external reviewer only | Independent CampusVibes handoff 22/22 PASS and corrected-documentation retest 8/8 PASS | [#211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211), [#214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214) |

### Area Map Maintenance

The original Week 10 audit identified the principal source locations and proposed stewardship assignments.

Later evidence established additional QA, setup, and documentation responsibilities. The current map records these contributions without assuming exclusive implementation ownership.

Final internal backup acceptance and personal source explanations must be confirmed by the relevant team members.

The UI, theme, and accessibility area now includes the Assistant and Suggest an Event page-specific CSS files affected by PR #221.

The correction remains within DevyanaCT's existing frontend UI/UX stewardship responsibilities. No new codebase ownership area or exclusive file ownership is introduced.
---

## 3. Individual Slice and Stewardship Check

Each student records a roadmap-aligned contribution and a primary codebase area. Existing evidence is summarized below; final personal confirmation remains the student's responsibility.

| Student | Roadmap slice / code or document entry point | Primary area and support | Explanation status | Check and evidence | Next owned step |
|---|---|---|---|---|---|
| `DevyanaCT` | Light/Dark Theme Toggle implementation (`108d8b6`), `ThemeToggle.jsx`, `theme.js`, `theme.css`, dedicated Playwright test in PR #145; Firestore published-event verification, RSVP/Trip Planner QA, Setup Guide, documentation, independent handoff, Week 14 report and demo script preparation, and bounded Dark Mode correction through Issue #220 / PR #221 in `assistant.css` and `suggestions.css` | Primary: UI/UX, Theme, Accessibility, Firestore QA and documentation. Independent PR reviewer: `prachi2061` | Historical Week 10 theme source explanation documented. PR #221 author explain-back and final Weeks 14–16 ownership confirmation remain pending. | Theme: 80 Playwright PASS and dedicated test PASS. Firestore: 40 rules PASS, 18 automated PASS, manual permission-denied UI PASS. RSVP: 12 PASS. Trip Planner: PASS within documented limits. Independent CampusVibes handoff by `jn-oli`: 22/22 PASS and 8/8 retest PASS. Personally reviewed Team 5 SSC: 18/18 PASS and 28 screenshots. PR #221: independent review APPROVED and 8/8 automated browser combinations PASS by `prachi2061`. Post-merge screenshots attached to Issue #220. | Complete PR #221 ownership explain-back, document exact post-merge verification revision, finalize contribution receipts, preserve bounded Week 15 hardening scope, and participate in final team rehearsal. |
| `ujjalpoudel75` | Authentication and core regression QA; Login → Dashboard → Discover Events → Search/Category Filter → Event Details → Refresh → Logout | Primary: QA and Core Integration. Backup: `DevyanaCT` for bounded QA support | Manual QA responsibility confirmed. Historical source-level explain-back still requires final confirmation. | Week 14 manual core journey: 9/9 reported PASS, 0 FAIL (December 9). Previous Week 12 Google authentication: 6/6 PASS. Week 13 backup switch-over: 7/7 PASS. [Core QA #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138#issuecomment-7549518101), [Auth #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167), [Backup #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/118) | Confirm exact tested deployment URL and runtime SHA with Prachi; retain email/password fallback as NOT RUN; participate in final team rehearsal and complete source explain-back. |
| `tulseyy8848` | Local setup, Vite configuration, production build and independent candidate smoke testing | Primary: Build, Local Setup and Handoff | Previously documented setup understanding; final individual source explanation remains pending | Frozen candidate `e5f1888aa4600ac2013d6bda34a55554ba68195f`: production build PASS with large-chunk warning; 118 Playwright smoke PASS, 0 FAIL, 0 skipped. `npm ci` and audit JSON reported 4 vulnerabilities (3 high, 1 critical). Evidence: [build](./evidence/tulseyy8848/week14-build-final.txt), [smoke](./evidence/tulseyy8848/week14-smoke-final.txt), [audit](./evidence/tulseyy8848/week14-npm-audit.json). | Confirm backup SHA and restore procedure, review dependency vulnerabilities, complete presentation-device check, and explain the owned setup/build workflow. |
| `prachi2061` | `handleGoogleLogin`, frontend auth integration, backend/API and Firestore coordination, frozen MVP and release management | Primary: Frontend Authentication, Provider Integration and Release Coordination | Codex-assisted source trace prepared; formal personal explain-back confirmation pending | Candidate build and automated checks documented; local Firestore handoff accepted November 30; coordinator reviewed final release conditions December 2 | Record candidate-specific security/ownership disposition and final team APPROVE or HOLD decision |

### DevyanaCT — Updated Verification Summary

| Verification | Result | Evidence |
|---|---|---|
| Theme Toggle implementation and dedicated test | PASS | [PR #145](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/145) |
| Playwright theme/regression verification | 80 PASS | [Ownership #139](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/139) |
| Firestore security rules | 40 PASS, 0 FAIL | [Firestore #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166) |
| Published-event field comparison | 8 PASS, 0 FAIL | [Firestore #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166) |
| Firestore independent automation | 18 PASS, 0 FAIL | [Automated QA Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166#issuecomment-7003471002) |
| Manual permission-denied UI | PASS | [Firestore #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166) |
| RSVP lifecycle | 12 PASS, 0 FAIL | [RSVP #193](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/193) |
| Event Trip Planner | PASS within limitations | [Trip Planner #197](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197) |
| Independent local backup | PASS within tested scope | [Backup #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/118) |
| External CampusVibes handoff, coordinated by DevyanaCT | 22/22 PASS — performed by `jn-oli` | [Handoff #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211) |
| Corrected-documentation retest, coordinated by DevyanaCT | 8/8 PASS — performed by `jn-oli` | [Retest #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214) |
| Independent Team 5 SSC review | 18/18 PASS — performed by `DevyanaCT` | [Team 5 #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118) |
| Dark Mode defect identification | Documented — reproducible visual failure | [Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220) |
| Dark Mode CSS correction | MERGED — 124 additions, 0 deletions | [PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221) |
| Independent Dark Mode code review | APPROVED — performed by `prachi2061` | [PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221) |
| Independent Dark Mode browser verification | 8/8 PASS — performed by `prachi2061` | [PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221) |
| Focused heading contrast | Approximately 15.65:1 | PR #221 independent review |
| Focused subtitle contrast | Approximately 7.70:1 | PR #221 independent review |
| Post-merge visual evidence | Screenshots attached; exact tested deployment/SHA requires documentation | [Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220) |
| Frozen November 18 candidate verification using PR #221 | NOT ESTABLISHED | Outside current approved core demo path |


The external reviewer results are credited to `jn-oli`. DevyanaCT's personal Team 5 review is a separate cross-team contribution.

---

## 4. Current Source Explanation and Handoff Notes

### A. Authentication — Prachi

**Code entry points:**
- `frontend/apps.js`
- `frontend/react-app/src/App.jsx`
- `frontend/react-app/src/firebase.js`

**Relevant functions and behavior:**
- `setupAuthControls()`
- `handleGoogleLogin()`
- `applyLoginPersistence()`
- `showAuthError()`
- `setAuthBusy()`
- `startSession()`

The original source trace explains how Google Sign-In handles account selection, successful credentials, popup dismissal, errors, and recovery.

Week 12 targeted testing later recorded 6 primary PASS and 6 independent PASS.

**Remaining:** Final personal explanation confirmation and any candidate-specific release requirements.

### B. Theme and Accessibility — DevyanaCT

**Code entry points:**
- `frontend/react-app/src/ThemeToggle.jsx`
- `frontend/react-app/src/theme.js`
- `frontend/react-app/src/theme.css`
- Theme Playwright test in `frontend/react-app/tests/`
- `frontend/react-app/src/assistant.css`
- `frontend/react-app/src/suggestions.css`

**Relevant functions:**
- `readStoredTheme()`
- `applyTheme()`
- `toggleTheme()`
- `ThemeToggle()`

**Documented understanding:**
- Theme initialization.
- Light/dark switching.
- Theme persistence after reload.
- Browser storage fallback.
- Accessible button labels.

**Verification:**
- 80 Playwright smoke PASS.
- Dedicated theme-toggle test PASS.
- Independent PR approval by `prachi2061`.

**Status:** Historical Week 10 source explanation and PR review completed; final audit confirmation remains separate.

### B.1. Bounded Dark Mode Hardening — Issue #220 / PR #221

**Owner and QA Tester:** `DevyanaCT`

**Independent Reviewer:** `prachi2061`

**Problem:**

The Assistant and Suggest an Event pages displayed poor heading visibility, low text contrast, and inconsistent component backgrounds in Dark Mode.

**Modified files:**

- `frontend/react-app/src/assistant.css` — 69 additions.
- `frontend/react-app/src/suggestions.css` — 55 additions.

**Total:** 124 additions and 0 deletions.

**Implementation explanation:**

The correction adds CSS selectors scoped to `html[data-theme="dark"]`.

These selectors apply Dark Mode-specific text, background, border, button, input, card, and panel colors when the dark theme is active.

The existing Light Mode rules and theme-toggle mechanism were not directly modified.

The correction introduces no backend, database, dependency, navigation, or application-logic changes.

**Independent verification:**

- Reviewed commit: `cf2604d7a76846f6e7758346af1d362fff3e37ed`.
- Independent reviewer: `prachi2061`.
- Method: Local automated Chrome browser testing and source review.
- Desktop viewport: 1440 × 1000.
- Mobile viewport: 390 × 1000.
- Page/theme/viewport combinations: 8/8 PASS.
- Theme switching and persistence: PASS.
- Suggestion draft recovery: PASS.
- Demo sign-in guard: PASS.
- Horizontal overflow: None observed.
- Browser page errors: None observed.
- Vercel PR checks: PASS.
- Focused heading contrast: approximately 15.65:1.
- Focused subtitle contrast: approximately 7.70:1.

**Implementation status:** MERGED.

**Post-merge evidence:** Before-and-after screenshots attached to Issue #220.

**Known limitations:**

- Independent testing used local demo/sample data.
- Real-account, Gemini-provider, poster-upload, and reviewer-publication functionality were not verified through this review.
- Exact author-tested post-merge deployment URL and SHA require documentation.
- Some added CSS colors use hardcoded values rather than shared theme variables.
- Author ownership explain-back remains pending confirmation.
- Focused contrast checks do not establish full accessibility certification.

**Scope classification:**

Assistant and Suggest an Event are outside the current approved core demo path.

Issue #220 / PR #221 is recorded as a bounded Week 15 UI/UX hardening contribution.

This merged correction does not change the frozen November 18 MVP candidate or establish a new runtime PASS for that candidate.

If these pages are included in the final demonstration, the team must explicitly approve the updated candidate and retest both affected pages in both themes.

**Evidence:**

- [Issue #220 — Dark Mode Defect](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220)
- [PR #221 — Dark Mode Correction](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221)
- [Contribution Receipt Audit](./Contribution-Receipt-Audit.md)

### C. Firestore — DevyanaCT / Prachi

**Responsibilities:**
- Published-event data verification.
- Firestore security-rules testing.
- Permission-denied handling.
- Error-message and Retry visibility.
- Sample-event fallback.
- Network recovery.

**Verification:**
- 40 security-rules PASS.
- 18 independent automated Firestore PASS.
- Manual permission-denied UI PASS.
- Search and category filtering PASS.
- Local handoff accepted November 30.

**Remaining limitation:**
- Separate manual terminal-error callback NOT RUN.
- Actual manual Retry-button activation NOT RUN.
- Complete production-provider recovery not independently established.

**Owner decision:** The November 30 implementation-owner decision accepted existing automation for the bounded local Emulator handoff without requiring duplicate manual testing.

### D. Build and Backup — Tulasa

**Code entry points:**
- Root `package.json`
- Vite configuration
- README setup instructions

**Verification:**
- Dependency installation.
- Local Vite server.
- Production build.
- Playwright smoke suite.
- Independent backup testing.

**Status:** Previous setup and smoke-testing evidence recorded; exact final-demo backup revision and rehearsal still require confirmation.

---

## 5. Code We Need to Rewrite or Understand Better

| Location / behavior we cannot explain or verify | Owner | Next step and check | Due point |
|---|---|---|---|
| Firestore terminal-error and Retry behavior | `DevyanaCT` / `prachi2061` | Maintain manual NOT RUN status. Existing automated evidence accepted for local handoff; additional production testing only if required. | Before final approval, if required |
| Production Firestore failure recovery | `prachi2061` / Team 4 | Record acceptance of provider limitations or perform a named additional test. | Before final release decision |
| Search/category refresh behavior | `prachi2061` / `DevyanaCT` | Requirement confirmed: search clears on reload; category returns to saved sign-up interest, otherwise All. Preserve evidence. | Requirement resolved |
| Event Trip Planner route and UI limitations | `DevyanaCT` / frontend implementation owner | Preserve provider coverage limitations and verify behavior on selected demo revision if included. | Before final demonstration |
| Candidate dependency advisories | `prachi2061` / build owner | Review candidate-specific findings and record fix or accepted risk. | Before final approval |
| Final source explanation and backup confirmations | All relevant members | Confirm personal understanding, stewardship, and backup assignments. | Before final submission |
| Final deployment and rehearsal | Team 4 | Verify exact demo SHA, account, presentation device, backup and full team rehearsal. | Before final presentation |
| Final release decision | `prachi2061` / Team 4 | Record explicit APPROVE or HOLD decision in Issue #177. | Before claiming unconditional approval |
| PR #221 Dark Mode CSS implementation and ownership explain-back | `DevyanaCT` | Explain how Dark Mode selectors apply, why the two CSS files were modified, and why the existing Light Mode rules and application logic remain unchanged. Record personal confirmation. | Before final submission |
| Hardcoded Dark Mode color values in PR #221 | `DevyanaCT` | Record the maintainability limitation. Do not introduce additional refactoring during the frozen MVP period. | Future hardening if required |
| Dark Mode verification on the selected MVP candidate | `DevyanaCT` / `prachi2061` | Keep Issue #220 outside the approved core demo path. If included, approve the exact updated candidate and retest both themes. | Before demonstration, only if included |
| Individual contribution receipt reconciliation | All Team 4 members | Link each student's actual roadmap-slice and stewardship evidence in the shared Contribution Receipt Audit or document the exact missing evidence. | Before final submission |
---

## 6. Review Notes

**Expected result:**

The audit should identify each student's roadmap slice, source responsibilities, AI use, code understanding, verification evidence, and backup or learning partner.

**Actual result:**

The original Week 10 audit documented theme implementation, authentication source traces, core QA, setup work, and known AI-assisted contributions.

Since then:

- Week 12 targeted Google Sign-In verification reported 6 primary PASS and 6 independent PASS.
- DevyanaCT completed 18 independent automated Firestore PASS and manual permission-denied UI verification.
- The local Firestore QA handoff was accepted November 30.
- DevyanaCT completed RSVP QA (12 PASS) and Trip Planner verification within documented limits.
- External reviewer `jn-oli` completed CampusVibes handoff (22/22 PASS) and corrected-documentation retest (8/8 PASS).
- DevyanaCT independently reviewed Team 5 Smart Study Companion (18/18 PASS), capturing 28 screenshots.
- DevyanaCT documented Dark Mode contrast and styling defects in Issue #220.
- A focused CSS-only correction was implemented and merged through PR #221.
- Prachi independently approved the reviewed commit and recorded 8/8 automated browser combinations as PASS.
- The correction contains 124 CSS additions and no deletions across two existing frontend stylesheets.
- Before-and-after visual screenshots were attached to Issue #220.
- The correction is classified as bounded Week 15 hardening outside the current frozen MVP demo path.
- No new runtime PASS is claimed for the November 18 frozen MVP candidate.

The final team rehearsal, exact selected-demo revision confirmation, candidate-specific security disposition, and unconditional MVP approval remain pending.

**Cross-area dependency or handoff:**

Authentication supports Dashboard access and session management. Firestore supplies published-event data to Discover, while security rules and network connectivity affect availability. Trip Planner depends on valid event locations and external map services. Final handoff depends on accurate setup documentation, ownership records, and a verified backup route.

**Important limit or failure case not checked:**

Manual Firestore terminal-error and Retry-click scenarios remain NOT RUN. Production-provider recovery has not been independently established. The independent Team 5 review did not include local setup, automated tests, or production RLS verification.

The PR #221 independent automated browser verification used local demo/sample data and does not establish real-account, Gemini-provider, poster-upload, or reviewer-publication functionality.

The author's exact post-merge verification revision and full ownership explain-back require documentation.

The merged CSS correction must not be treated as evidence of final MVP candidate approval or completion of the full team rehearsal.

**Roadmap Issue / next action:**

- Confirm final code ownership and explain-back requirements.
- Review candidate-specific dependency findings.
- Confirm the selected final-demo deployment and backup revision.
- Complete a full team rehearsal and record the actual results.
- Record final team APPROVE or HOLD in [Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177).
- Complete DevyanaCT's personal ownership explain-back for PR #221.
- Reconcile all individual contribution receipts with the Final Readiness Checklist.
- Preserve Issue #220 as bounded Week 15 UI/UX hardening unless the affected pages are explicitly added to the approved demonstration.
---

## 7. Final Audit Summary

| Area | Current result |
|---|---|
| Original Week 10 ownership audit | Documented |
| Theme implementation and independent review | COMPLETED |
| Core QA and authentication verification | Documented within tested scopes |
| Firestore local automated QA | 18 PASS — ACCEPTED |
| Manual Firestore permission-denied UI | PASS |
| RSVP QA | 12 PASS |
| Trip Planner QA | PASS within limitations |
| Independent CampusVibes handoff | 22/22 PASS |
| Corrected-documentation retest | 8/8 PASS |
| Team 5 independent cross-team review | 18/18 PASS |
| Final code ownership confirmations | PENDING |
| Full team rehearsal | PENDING |
| Final release approval | PENDING |
| Dark Mode defect identification — Issue #220 | DOCUMENTED |
| Bounded Dark Mode CSS correction — PR #221 | MERGED |
| Independent Dark Mode code review | APPROVED — `prachi2061` |
| Independent Dark Mode automated testing | 8/8 PASS — `prachi2061` |
| Post-merge visual evidence | Screenshots attached |
| PR #221 author ownership explain-back | COMPLETED |
| Dark Mode frozen candidate verification | NOT ESTABLISHED — outside current demo scope |
| Contribution receipt reconciliation | PARTIALLY COMPLETE |

**Final Status:** PARTIALLY COMPLETE — Existing code ownership, theme implementation, QA, documentation, independent handoff, and bounded UI/UX hardening evidence recorded. PR #221 has been merged with independent approval and 8/8 automated browser verification PASS. This does not establish a new runtime PASS for the November 18 frozen MVP candidate. Final individual ownership confirmations, contribution receipt reconciliation, full team rehearsal, and release acceptance remain pending.

---

## Maintenance Note

This document updates the ownership and handoff reference for Weeks 14–16.

The original Week 10 audit should remain available as historical evidence. Historical results retain their original dates and verification scope.

Future changes should update this area map only when repository boundaries, primary responsibilities, backups, AI-use disclosures, or verification results change.

Weekly Reports should link to the current audit rather than duplicate the entire ownership table.
