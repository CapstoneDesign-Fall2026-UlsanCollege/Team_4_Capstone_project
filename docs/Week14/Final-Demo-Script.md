
# Final Demo Script

**Team:** Team 4 — CampusVibes  
**Week:** 14–16  
**Project:** CampusVibes — Campus Event and Community Platform  
**Last updated:** December 5, 2026  
**Status:** DRAFT — Final team rehearsal and unconditional MVP approval pending

## Opening

- **Project name:** CampusVibes
- **Target users:** University students who want to discover campus events, explore activities, and stay connected with their campus community.
- **Problem solved:** Students often struggle to find campus event information in one convenient place. CampusVibes brings event discovery, search, filtering, and event details into a single web application.
- **Final project state:** The frozen MVP has been implemented and conditionally approved. Core functionality has documented test evidence, including targeted authentication verification, event discovery, Firestore integration, and independent handoff reviews. Final team approval is still pending.

### Opening Presentation Script

"Good morning, Professor and everyone.

We are Team 4, and our project is CampusVibes.

CampusVibes is a web application designed to help university students easily discover campus events and activities.

Our main goal is to provide a simple platform where students can log in, explore upcoming events, search by interest, and view event details.

Today, we will demonstrate our core application, explain our technical architecture, and present the testing and verification work completed by our team."

---

## Demo path

**Approved core demonstration:**

1. **Landing Page and Login**
   - Open the approved CampusVibes deployment.
   - Introduce the homepage.
   - Sign in using an approved verified demo account.
   - Show successful authentication.

2. **Dashboard**
   - Open the student Dashboard.
   - Explain the main navigation and available application sections.

3. **Discover Events**
   - Navigate to Discover.
   - Show event listings.
   - Explain the difference between sample events and published Firestore events.
   - Search for an event.
   - Filter events by category.

4. **Event Details**
   - Select an event and open Event Details.
   - Show the event title, date, location, and description.
   - Explain how students obtain event information.

5. **Empty Search and Recovery**
   - Enter a search query that has no matching events.
   - Show the empty-state message.
   - Clear the search.
   - Confirm that event listings return.

6. **Session Refresh**
   - Refresh the browser.
   - Verify the expected authenticated session behavior.
   - Explain the confirmed search/category refresh behavior.

7. **Theme and Optional Features**
   - Demonstrate light/dark mode if available and verified on the selected demo build.
   - Optionally show RSVP or Trip Planner only when the team confirms their stability on the chosen release.

8. **Logout**
   - Log out.
   - Confirm the application returns to the expected signed-out state.

### Live Demonstration Script

"Now we will demonstrate CampusVibes.

First, this is our landing page, where students can access the application.

After logging in, the student reaches the Dashboard.

From here, students can navigate to Discover Events and explore available campus activities.

We can search for a particular event or use the category filters to narrow the results.

By selecting an event, we can view its detailed information, including the date, location, and description.

If a search returns no matching results, CampusVibes displays an empty state. Clearing the search restores the available listings.

We will also refresh the application to demonstrate the expected session behavior.

Finally, we will log out to complete the core student journey."

---

## Fallback plan

If the live demo fails, we will show:

- **Local backup application:** Use the previously tested local backup setup, provided the presentation-device setup and intended backup revision have been verified before the demonstration.
- **Prepared screenshots and evidence:** Show screenshots of the Dashboard, Discover Events, search/filter behavior, event details, authentication, and testing results.
- **Guest demonstration:** If authenticated access is unavailable, demonstrate guest event discovery with clearly labeled sample listings.
- **GitHub documentation:** Open the repository's Setup Guide, Architecture Sketch, QA reports, and recorded verification results.

**Important fallback limitations:**

- Guest sample events must not be presented as live Firestore published events.
- A locally running UI does not prove offline authentication or live database functionality.
- Do not claim that the backup has passed an outage test unless the team actually performs and records one.
- The team should clearly explain which functions are being demonstrated live and which are supported only by recorded evidence.

---

## Evidence to show

- **Repository:** [CampusVibes — Team 4](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project)
- **Frozen candidate deployment:** https://campusvibe-fnh5f79me-campus-vibe.vercel.app/
- **Frozen candidate SHA for final rehearsal:** `e5f1888aa4600ac2013d6bda34a55554ba68195f`
- **Candidate tag:** [`mvp-candidate-2026-11-18`](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/tree/mvp-candidate-2026-11-18)
- **Revision-specific deployment binding:** [GitHub deployment #7861261466](https://api.github.com/repos/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/deployments/7861261466)
- **Prachi coordinator selection:** Use this URL and full SHA for the final rehearsal unless the team records a different approved candidate. The presentation environment check and final team decision remain pending.
- **Final Weekly Report:** [Week 13 Weekly Report](../Week13/Weekly-Report.md) — update with the Week 14–16 final report when available.
- **Setup Guide:** [Week 13 Setup Guide](../Week13/Setup-guide.md)
- **Handoff document:** [Final Handoff — Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)
- **Architecture Sketch:** [Architecture Sketch](../Week13/Architecture-Sketch.md)
- **Current area map / code ownership audit:** [AI Use and Code Ownership Audit](../Week13/Ai-use-audit-ownership.md)

### Important PRs and Issues

- [Issue #166 — Firestore QA](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166)
- [Issue #167 — Google Authentication QA](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167)
- [Issue #177 — MVP Freeze and Final Handoff](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)
- [Issue #193 — RSVP QA](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/193)
- [Issue #197 — Event Trip Planner QA](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197)
- [Issue #211 — Independent CampusVibes Handoff](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Issue #214 — Independent Documentation Retest](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214)
- [PR #212 — Independent Peer Test Notes](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/212)
- [PR #213 — README Improvements](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/213)

### Testing Evidence Summary

- Google Sign-In targeted retesting: **6 PASS primary QA and 6 PASS independent QA**.
- Firestore independent local automation: **18 PASS, 0 FAIL**.
- Manual Firestore permission-denied UI: **PASS**.
- RSVP independent manual QA: **12 PASS, 0 FAIL**.
- Event Trip Planner: **PASS within documented limitations**.
- Independent CampusVibes handoff by `jn-oli`: **22/22 manual PASS**.
- Corrected-documentation retest by `jn-oli`: **8/8 PASS**.
- Independent Team 5 cross-team review by `DevyanaCT`: **18/18 PASS within the selected documentation/live application scope**; local setup and production RLS were not tested.

**Remaining limits:** Manual Firestore terminal-error callback and actual Retry-click checks were NOT RUN, and complete production-provider recovery is not independently verified. The November 30 owner decision accepted the existing automated evidence for local handoff only.

---

## Speaking roles

| Student | Part |
|---|---|
| `prachi2061` — Prachi | Team introduction, project overview, implementation architecture, MVP scope, final status, and conclusion |
| `ujjalpoudel75` — Ujjal | Live application demonstration: login, Dashboard, Discover, event search/filter, event details, session refresh, and logout |
| `DevyanaCT` — Devyana | UI/UX explanation, Firestore testing, QA results, independent review, limitations, and documentation/handoff evidence |
| `tulseyy8848` — Tulasa | Technical setup, deployment, local backup, demo-device support, and fallback plan |

**Note:** Speaking roles are proposed according to recorded project responsibilities. Confirm these assignments during the team rehearsal.

---

## Timing check

- **Target time:** Approximately 8-15 minutes.
- **Actual rehearsal time:** NOT RECORDED — A previous individual rehearsal was reported at approximately 5 minutes, but a complete team rehearsal has not yet been confirmed.

### Proposed timing breakdown

| Section | Speaker | Target |
|---|---|---|
| Introduction and problem | Prachi | 1 minute |
| Architecture and technology | Prachi | 1 minute |
| Live demo | Ujjal | 3 minutes |
| QA, documentation, limitations | Devyana | 2 minutes |
| Backup plan and conclusion | Tulasa / Prachi | 1 minute |
| **Total** | | **8 minutes** |

---

## Final rehearsal checklist

- [ ] Confirm the exact approved deployment and tested revision.
- [x] Record the frozen candidate URL and full SHA for the final rehearsal: `e5f1888aa4600ac2013d6bda34a55554ba68195f` — https://campusvibe-fnh5f79me-campus-vibe.vercel.app/
- [ ] Confirm that the presentation environment is running that exact revision.
- [ ] Confirm the approved demo account and login fallback.
- [ ] Verify the Dashboard, Discover, search/filter, details, empty-search recovery, refresh, and logout journey.
- [ ] Verify the presentation laptop, browser, projector, and network.
- [ ] Confirm the backup application and its revision.
- [ ] Check that screenshots and evidence links are available.
- [ ] Confirm each member's speaking role.
- [ ] Run a complete team rehearsal and record actual duration.
- [ ] Review final release limitations and document the team's approval or HOLD decision in Issue #177.

**Final Demo Readiness:** IN PREPARATION — Core implementation and scoped QA evidence documented; final team rehearsal and unconditional MVP approval pending.
