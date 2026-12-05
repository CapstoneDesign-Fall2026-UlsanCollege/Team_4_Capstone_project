
# Sprint Quality Quick Checks

**Project:** CampusVibes — Team 4  
**Course:** Capstone Design — Fall 2026  
**Last updated:** December 5, 2026  
**Current phase:** Sprint 3 QA and Handoff / Sprint 4 Final Readiness Preparation  
**Overall Status:** CONDITIONALLY APPROVED — Final MVP Release Decision Pending

Complete the section for the current sprint at its final class meeting. These are evidence checks, not a demand for a perfect product.

---

## Sprint 0 — Launch and Scope (Week 3)

- [x] Every member can access the repository and board.
- [x] Meaningful work has an Issue, owner, and Definition of Done.
- [x] The project purpose, target user, and scope boundary are visible.
- [x] The team agreement is linked and current.
- [x] No personal data, secrets, or unapproved real-user data has been posted in the reviewed evidence.

**Result:** COMPLETED — Historical Sprint 0 scope.

---

## Sprint 1 — Vertical Slice (Week 7)

- [x] One small end-to-end user path works or its blocker is clearly documented.
- [x] The path has a screenshot, demo, or test note.
- [x] The team can explain what happens when the main path cannot complete.
- [x] The README or Setup Guide tells another person how to view or run the current work.
- [x] The reviewed shared evidence contains no identified secrets or private data.

### October 20 — Technical Verification

The documented core flow was:

Landing Page → Login → Dashboard → Discover → Search/Filter → Event Details.

Verification included:
- Email/password login.
- Dashboard navigation.
- Event search and filtering.
- Event details.
- Empty-search recovery.
- Controlled sign-in network failure and successful retry.

These checks were automated and do not replace independent human testing.

**Evidence:** [October 20 Core Path Verification](./Evidence/core-path-2026-10-20/check-note.md)

**Result:** COMPLETED — Historical vertical-slice scope.

---

## Sprint 2 — MVP and Freeze (Week 11)

**Freeze Date:** November 18, 2026  
**Coordinator:** `prachi2061`  
**Candidate Tag:** `mvp-candidate-2026-11-18`  
**Candidate SHA:** `e5f1888aa4600ac2013d6bda34a55554ba68195f`  
**Candidate Deployment:** https://campusvibe-fnh5f79me-campus-vibe.vercel.app/

**MVP Scope Freeze:** IN EFFECT  
**Team Decision:** CONDITIONALLY APPROVED

**Evidence:** [Issue #177 — Conditional Approval](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177#issuecomment-6969792911)

### Sprint 2 Quality Checklist

- [x] The selected MVP candidate has core-journey test evidence.
- [x] Demo-relevant bugs and verification risks have documented owners.
- [x] Frozen MVP scope and demonstration route are documented.
- [x] Basic input and error-handling checks have supporting evidence.
- [x] Current codebase area map and setup evidence are available.
- [x] Exact candidate SHA and deployment are recorded.
- [x] Primary candidate setup and automated smoke testing are documented.
- [x] Independent local backup setup was verified.
- [x] Conditional team approval was recorded in Issue #177.
- [x] Week 12 authentication and local Firestore follow-up evidence was subsequently recorded.
- [ ] Complete all outstanding individual source-explanation and ownership confirmations.
- [ ] Complete and record final team rehearsal.
- [ ] Resolve or formally accept remaining release conditions.
- [ ] Record final team APPROVE or HOLD decision.

**Sprint 2 Result:** CONDITIONALLY APPROVED — Historical freeze retained; later QA evidence documented separately.

### November 18 — Candidate Verification

| Verification | Responsible Member | Result |
|---|---|---|
| Candidate SHA and deployment | `prachi2061` | RECORDED |
| Production build | `prachi2061` | PASS |
| Unit tests | `prachi2061` | 28 PASS |
| Browser tests | `prachi2061` | 24 PASS |
| Controlled Firestore error/Retry | `prachi2061` | PASS — Local automation |
| Published-event comparison | `DevyanaCT` | 8 PASS |
| Independent event comparison | `tulseyy8848` | 8 PASS |
| Firestore security rules | QA team | 40 PASS |
| Offline and network recovery | `DevyanaCT` | PASS |
| Local setup and smoke suite | `tulseyy8848` | 118 PASS |
| Independent local backup | `DevyanaCT` | PASS |
| Core Dashboard and Discover | `ujjalpoudel75` | PASS |
| Google Sign-In | `ujjalpoudel75` | Initially blocked; retested Week 12 |
| Session refresh | `ujjalpoudel75` | Follow-up completed within Week 12 targeted scope |
| Team conditional approval | Team 4 | RECORDED |

### Week 12 — Authentication Follow-Up

**Primary QA:** `ujjalpoudel75`  
**Independent QA:** `tulseyy8848`  
**Date:** November 23, 2026

- [x] Google account selection.
- [x] Google login and Dashboard access.
- [x] Session persistence after refresh.
- [x] Logout persistence.
- [x] Google re-login.
- [x] Cancelled-popup recovery.

**Primary Result:** 6 PASS, 0 reported FAIL.  
**Independent Result:** 6 PASS, 0 FAIL.

**Status:** PASS — Targeted authentication verification.

**Limitation:** These tests support the documented candidate/authentication scope but do not independently establish unconditional MVP approval.

**Evidence:**
- [Google Authentication — Issue #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167)
- [Final Handoff — Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)

### Week 12 — Independent Firestore QA

**Tester:** `DevyanaCT`

#### Automated verification — November 19

- [x] Independent automated browser testing.
- [x] Desktop and mobile coverage.
- [x] Authenticated Firestore behavior.
- [x] Permission-denied error handling.
- [x] Controlled terminal loading-error handling.
- [x] Retry recovery.
- [x] Core authenticated journey and logout.

**Result:** 18 PASS, 0 FAIL.

#### Manual verification — November 23

- [x] Application-level permission-denied error reproduced.
- [x] Error message verified.
- [x] Retry button visibility verified.
- [x] Sample listings remained accessible.
- [x] Original local Firestore security rules restored — HTTP 200.
- [x] Normal Discover recovery observed.
- [ ] Separate manual terminal-error callback — NOT RUN.
- [ ] Actual manual Retry-button activation — NOT RUN.

#### November 30 — Implementation-Owner Decision

The implementation owner accepted the 18-case automated result for the isolated local Firebase Emulator and controlled-callback QA handoff.

A duplicate manual test run is not required for this accepted local scope.

**Search/filter requirement confirmed:**
- Search clears after browser refresh.
- Category returns to the browser's saved sign-up category, otherwise All.
- This matches the approved November 24 requirement.

**Status:** LOCAL QA HANDOFF ACCEPTED — Production-provider verification remains separate.

**Evidence:**
- [Firestore QA — Issue #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166)
- [18 PASS Automated Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166#issuecomment-7003471002)
- [November 30 Owner Decision](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166#issuecomment-7268808934)

### Sprint 2 Remaining Release Conditions

| Item | Current disposition | Owner |
|---|---|---|
| Google Sign-In | Targeted Week 12 retests PASS | `ujjalpoudel75` / `prachi2061` |
| Firestore local QA | Accepted November 30 | `DevyanaCT` / `prachi2061` |
| Search/filter refresh | Requirement confirmed | `prachi2061` |
| Production Firestore recovery | Final acceptance still separate | `prachi2061` / Team 4 |
| Candidate dependency security | Final disposition pending | Implementation coordinator |
| Source/ownership explanation | Confirmation pending | Relevant team members |
| Final team rehearsal | Not yet documented | Team 4 |
| Unconditional MVP approval | PENDING | Team 4 / `prachi2061` |

---

## Sprint 3 — QA and Handoff (Week 14)

### Sprint 3 Quality Checklist

- [x] Main event-discovery journey and empty-search recovery have previous manual and automated verification.
- [x] Keyboard access and responsive UI received scoped verification.
- [x] Setup and handoff instructions were independently reviewed by someone outside the team.
- [x] The independent handoff reviewer completed the documented live application route.
- [x] README and Setup Guide were improved following peer review.
- [x] Corrected documentation was independently retested.
- [x] The fallback plan and remaining limitations are documented.
- [x] Supporting screenshots and evidence links were recorded.
- [x] Current AI Use and Code Ownership Audit is available.
- [x] Local Firestore QA owner acceptance was documented.
- [ ] Confirm the exact final selected deployed revision.
- [ ] Complete a full team rehearsal on the selected revision.
- [ ] Confirm final presentation-device and backup readiness.
- [ ] Record the final production-provider and security risk dispositions.

### November 28 — Independent CampusVibes Handoff

**External Reviewer:** Oli J.N. Taj (`jn-oli`)  
**Reviewer Team:** Team 5  
**Project:** CampusVibes — Team 4  
**Environment:** Windows 11 / Google Chrome / Live Application

| Verification area | PASS | FAIL |
|---|---:|---:|
| Documentation and Setup | 3 | 0 |
| Guest Core Journey | 4 | 0 |
| Architecture and Code Ownership | 5 | 0 |
| Authenticated Student Journey | 10 | 0 |
| **Total** | **22** | **0** |

**Result:** 22/22 reported manual PASS.

**Testing boundary:** Live application and documentation. Independent local installation and automated execution were not performed by this external reviewer.

**Evidence:**
- [Independent Review — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Peer Test Notes — PR #212](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/212)

### November 30 — Corrected Documentation Retest

**External Reviewer:** `jn-oli`

- [x] Updated README reviewed.
- [x] Updated Setup Guide reviewed.
- [x] Guest versus published event explanation verified.
- [x] Date-filter instructions verified.
- [x] Empty-search recovery instructions verified.
- [x] Handoff instructions followed without assistance.
- [x] Required documentation checks completed.
- [x] Previously reported documentation concerns resolved within the retested scope.

**Result:** 8/8 PASS, 0 FAIL.

**Assistance required:** None.  
**Remaining documentation concerns:** None reported.

**Evidence:** [Issue #214 — Documentation Retest](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214)

The 22/22 original handoff and 8/8 retest belong to external reviewer `jn-oli`, not personally to `DevyanaCT`.

### December 2 — Independent Cross-Team Review

**Reviewer:** `DevyanaCT` — Team 4  
**Project Reviewed:** Smart Study Companion — Team 5  
**Environment:** Windows 11 / Google Chrome

- [x] Documentation review — 7 PASS.
- [x] Live application verification — 11 PASS.
- [x] Account registration and login.
- [x] Academic onboarding.
- [x] Dashboard and Study Task CRUD.
- [x] Analytics and quiz verification.
- [x] Session persistence.
- [x] Light/dark themes.
- [x] Simulated mobile responsiveness.
- [x] Logout.
- [x] Captured 28 screenshots.
- [x] Submitted independent Peer Test Notes.
- [ ] Local setup verification — 6 NOT RUN.
- [ ] Automated execution — NOT RUN.
- [ ] Production Supabase RLS verification — NOT RUN.

**Result:** 18/18 PASS within the selected documentation and live application scope.

**Evidence:** [Team 5 Independent Review — Issue #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118)

### Additional Independent QA

**Tester:** `DevyanaCT`

| Area | Result |
|---|---|
| RSVP lifecycle | 12 PASS, 0 FAIL |
| Event Trip Planner | PASS within documented limitations |
| Search/category filtering | PASS |
| Firestore local automation | 18 PASS, 0 FAIL |
| Firestore manual permission-denied UI | PASS |
| Firestore local QA handoff | ACCEPTED November 30 |

**Evidence:**
- [RSVP QA — Issue #193](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/193)
- [Trip Planner QA — Issue #197](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197)

### Sprint 3 Documentation Evidence

- [Project README](../../README.md)
- [Week 13 Setup Guide](../Week13/Setup-guide.md)
- [Week 13 Architecture Sketch](../Week13/Architecture-Sketch.md)
- [AI Use and Code Ownership Audit](../Week13/Ai-use-audit-ownership.md)
- [Week 13 Weekly Report](../Week13/Weekly-Report.md)
- [Week 13 Work Checklist](../Week13/Work-Checklist.md)
- [Final Demo Roadmap](MVP-Freeze-Final-Road%20Map.md)

**Sprint 3 Result:** DOCUMENTATION AND SCOPED QA HANDOFF COMPLETED — Final demo rehearsal and release acceptance remain separate.

---

## Sprint 4 — Final Readiness (Week 15)

### Sprint 4 Quality Checklist

- [ ] The complete final demo has been rehearsed by the team using the approved deployment.
- [ ] The fallback has been tested on the presentation device with its exact revision recorded.
- [ ] Final speaking and demonstration roles have been confirmed by all members.
- [x] Final Demo Script has been prepared for the frozen MVP journey.
- [x] Previous QA evidence, contribution receipts, Setup Guide and handoff links are available.
- [x] Previous Blocker/Major issues and remaining limitations are documented.
- [x] The current codebase area map is available.
- [ ] Final dependency security disposition is recorded.
- [ ] Final source/ownership confirmations are completed.
- [ ] The Final Readiness Report records any remaining action and owner.
- [ ] The complete team rehearsal duration and outcome are recorded.
- [ ] Explicit final APPROVE or HOLD decision is recorded in Issue #177.

### Final Demonstration Path

Landing Page → Verified Login → Dashboard → Discover Events → Search/Category Filter → Event Details → Empty Search → Restore Events → Session Refresh → Logout.

Optional RSVP, Trip Planner, and additional community functionality must remain separate from the frozen core demonstration unless the selected demo revision has appropriate verification evidence.

### Presentation Roles — Proposed

| Member | Proposed responsibility |
|---|---|
| `prachi2061` | Introduction, architecture, implementation and final project status |
| `ujjalpoudel75` | Live application demonstration and core journey |
| `DevyanaCT` | QA evidence, UI/UX, documentation and testing limitations |
| `tulseyy8848` | Technical setup, backup demonstration and fallback support |

**Status:** Proposed — Final team confirmation required.

### Fallback Plan

If the live application cannot be demonstrated:

1. Use the documented local backup only if its revision and setup have been verified on the presentation device.
2. Use prepared screenshots and previously recorded core QA evidence.
3. Demonstrate guest sample events if permitted, clearly identifying them as sample listings.
4. Explain unavailable functionality and testing limitations accurately.

**Important:** A guest demonstration does not prove live Firestore availability or offline authentication.

### Known Final Limitations

- Manual Firestore terminal-error callback and actual Retry-button activation were NOT RUN.
- Local automated Firestore evidence was accepted for the bounded QA handoff, not complete production-provider verification.
- Google Maps regional route availability remains limited for the tested Ulsan routes.
- The final candidate-specific dependency security disposition must be recorded.
- Full team rehearsal evidence remains pending.
- Unconditional team release approval has not been recorded.

### Last Hardening Tasks

| Task | Owner | Due |
|---|---|---|
| Confirm final demo deployment and exact SHA | `prachi2061` | Before final rehearsal |
| Verify selected-build core journey | `ujjalpoudel75` | Before final rehearsal |
| Confirm Firestore production limitations | `prachi2061` / Team 4 | Before final approval |
| Review dependency security findings | Implementation coordinator | Before final approval |
| Confirm code ownership and source explanation | All members | Before submission |
| Verify presentation-device and local backup | `tulseyy8848` | Before final rehearsal |
| Finalize QA evidence and documentation links | `DevyanaCT` | Before submission |
| Complete full team rehearsal and record timing | All members | Before final presentation |
| Record APPROVE or HOLD decision | `prachi2061` / Team 4 | Before claiming final approval |

### Final Evidence Links

- [CampusVibes Repository](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project)
- [Final Handoff — Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)
- [Firestore QA — Issue #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166)
- [Google Auth QA — Issue #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167)
- [Independent Handoff — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Documentation Retest — Issue #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214)
- [Peer Test Notes — PR #212](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/212)
- [README Improvements — PR #213](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/213)

**Sprint 4 Current Status:** IN PROGRESS — Final rehearsal, release-condition disposition and team approval pending.

---

## Overall Sprint Quality Summary

| Sprint | Result |
|---|---|
| Sprint 0 — Launch and Scope | COMPLETED |
| Sprint 1 — Vertical Slice | COMPLETED within documented scope |
| Sprint 2 — MVP and Freeze | CONDITIONALLY APPROVED |
| Sprint 3 — QA and Handoff | DOCUMENTATION AND SCOPED QA COMPLETED |
| Sprint 4 — Final Readiness | IN PROGRESS |

### Final Project Status

**MVP Scope:** FROZEN  
**Candidate:** `mvp-candidate-2026-11-18`  
**Independent Local Firestore QA:** ACCEPTED  
**Independent Documentation Handoff:** COMPLETED  
**Cross-Team Review:** COMPLETED within selected scope  
**Final Team Rehearsal:** PENDING  
**Unconditional MVP Approval:** PENDING

**Conclusion:** CampusVibes has documented core functionality, successful local QA verification, independent handoff evidence, and prepared final-demo materials. The remaining work focuses on exact-build verification, a complete team rehearsal, security and ownership review, and the final release decision.

Do not claim unverified production behavior or unconditional release approval solely from documentation or local testing.
