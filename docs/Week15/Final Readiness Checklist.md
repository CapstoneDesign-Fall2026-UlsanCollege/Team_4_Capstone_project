# Final Readiness Checklist

**Team:** Team 4 — CampusVibes  
**Week:** 14–15 — Final Demo Readiness and Hardening  
**Date:** December 15, 2026  
**Status:** PARTIALLY READY — Individual core-demo QA complete; final deployment reconfirmation, team rehearsal, backup verification, risk disposition, and approval pending.

This is a final verification and hardening checklist, not a new-feature list.

## 1. Demo Readiness

- [x] Team 4 previously selected a presentation deployment and full commit SHA on December 12, 2026.
- [x] Approved demo account: `chandthakuridevyana@gmail.com`.
- [x] DevyanaCT completed 11/11 individual core-demo checks on the previously selected deployment.
- [x] Login, session refresh, and logout tested successfully on the actual presentation laptop.
- [x] Light/Dark Mode switching verified as supporting UI testing.
- [x] Original core-demo screenshots collected.
- [x] Fallback plan documented in the Final Demo Script and Setup Guide.
- [x] Final presentation slides prepared.
- [x] Existing QA, documentation, and contribution evidence recorded.
- [x] Codebase area map and responsibilities documented.
- [ ] Reconfirm the final presentation deployment and exact deployed SHA.
- [ ] Complete the full four-member presentation rehearsal.
- [ ] Verify the final backup revision and switch-over.
- [ ] Record actual rehearsal duration, browser version, and results.
- [ ] Confirm final speaking roles.
- [ ] Obtain final team release approval.

### Deployment Status

**Previously confirmed deployment:**

https://campusvibe-fnh5f79me-campus-vibe.vercel.app/

**Previously selected SHA:**

`e5f1888aa4600ac2013d6bda34a55554ba68195f`

**GitHub README deployment:**

https://campusvibe-theta.vercel.app/

**Final presentation URL:** PENDING TEAM RECONFIRMATION

**Updated deployment SHA:** NOT VERIFIED

The GitHub README deployment displays updated features that are not available on the previously selected deployment.

The team must decide whether to retain the frozen candidate or approve the updated deployment.

If the updated deployment is selected, its exact revision must be verified and the required core-demo journey must be retested on that deployment.

The existing 11/11 PASS evidence applies to the previously tested deployment only.

## 2. Core Demo Journey

**Required MVP core path:**

Landing Page → Verified Login → Dashboard → Discover Events → Event Search → Category Filter → Event Details → Empty Search → Restore Listings → Session Refresh → Logout.

### Week 15 — DevyanaCT Individual QA

**Tester:** @DevyanaCT  
**Role:** Live Demo Lead / UI & QA  
**Result:** 11/11 PASS  
**Tested URL:** https://campusvibe-fnh5f79me-campus-vibe.vercel.app/  
**Device:** Actual presentation laptop  
**Browser / Version:** PENDING RECORD  
**Actual runtime SHA:** NOT INDEPENDENTLY VERIFIED  
**Evidence:** Original screenshots collected; Issue #228.

- [x] Landing Page — PASS
- [x] Login — PASS
- [x] Dashboard — PASS
- [x] Discover Events — PASS
- [x] Event Search — PASS
- [x] Category Filtering — PASS
- [x] Event Details — PASS
- [x] Empty Search — PASS
- [x] Restore Event Listings — PASS
- [x] Session Refresh — PASS
- [x] Logout — PASS

**Individual Core-Demo Result: 11 PASS, 0 reported FAIL.**

All required individual core-demo steps were completed successfully on the previously selected deployment.

### Supporting UI Verification

- [x] Light Mode verified.
- [x] Dark Mode switching verified.
- [x] Theme switching tested on the actual presentation laptop.
- [x] Dark-mode evidence collected.

**Note:** Theme Toggle is an optional supporting feature and is not required for the frozen core-demo journey.

### Remaining Demo Checks

- [x] Complete individual core-demo verification.
- [x] Verify login, session refresh, and logout on the presentation laptop.
- [x] Collect original core-demo screenshots.
- [x] Verify Light/Dark Mode switching as supporting QA.
- [ ] Record actual browser version and complete screenshot evidence links.
- [ ] Confirm the approved final deployment and runtime revision.
- [ ] Repeat the core-demo journey if the team selects the updated deployment.
- [ ] Confirm search/category state after refresh if required by the agreed demo acceptance criteria.
- [ ] Test projector and presentation network connection.
- [ ] Verify backup startup and switch-over.
- [ ] Complete full four-member rehearsal.
- [ ] Record actual rehearsal date, participants, duration, and outcome.

### Previous Core QA Evidence

**Tester:** @ujjalpoudel75  
**Date:** December 9, 2026

- Google Sign-In — PASS
- Dashboard — PASS
- Discover Events — PASS
- Event Search — PASS
- Category Filtering — PASS
- Event Details — PASS
- Empty Search — PASS
- Session Persistence — PASS
- Logout — PASS

**Result:** 9 PASS, 0 reported FAIL.

**Limitation:** The previous report did not independently establish the tested runtime SHA, complete browser details, or final team rehearsal.

**Evidence:** [Core QA Issue #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138)

---

## 3. Project Readiness

- [x] README and Setup Guide prepared and independently reviewed.
- [x] Final handoff documentation updated.
- [x] Previous Google authentication failure resolved within targeted retest scope.
- [x] Firestore local QA handoff accepted.
- [x] Search/filter checks completed within recorded QA scope.
- [x] DevyanaCT's Assistant and Suggest Dark Mode fixes merged and independently reviewed.
- [x] Individual core-demo QA completed — 11/11 PASS.
- [x] Presentation-laptop login, refresh, and logout verified.
- [x] Supporting Light/Dark Mode switching verified.
- [x] Frozen MVP core scope documented.
- [ ] Confirm the final presentation revision.
- [ ] Reconcile dependency-security risk acceptance.
- [ ] Reconcile production Firestore-provider limitation acceptance.
- [ ] Record the final Blocker/Major issue disposition for the approved build.
- [ ] Obtain the final team approval decision.

### Verified Progress

| Verification Area | Result | Responsible Member |
|---|---|---|
| Week 15 individual core demo | 11/11 PASS | DevyanaCT |
| Presentation laptop login / refresh / logout | PASS | DevyanaCT |
| Supporting Light/Dark Mode switching | PASS | DevyanaCT |
| Google Sign-In targeted retests | 6 primary PASS + 6 independent PASS | Ujjal / Tulasa |
| Week 14 core QA | 9/9 reported PASS | Ujjal |
| Firestore local automation | 18/18 PASS | DevyanaCT |
| Firestore permission-denied UI | PASS | DevyanaCT |
| Search and category filtering | PASS | DevyanaCT / Core QA |
| RSVP manual QA | 12/12 PASS | DevyanaCT |
| Event Trip Planner | PASS within documented limitations | DevyanaCT |
| Independent CampusVibes handoff | 22/22 PASS | Externa-Reviewer jn-oli |
| Documentation retest | 8/8 PASS | Externa-Reviewer jn-oli |
| Assistant/Suggest Dark Mode | 8/8 independent browser checks PASS | DevyanaCT / Prachi |
| Frozen-candidate smoke tests | 118 PASS, 0 FAIL | Tulasa |
| Gemini supporting-feature repair | 3/3 production requests PASS | Prachi |

**Evidence boundary:** These tests were completed under different scopes and revisions. They must not be combined into a single overall application pass rate or treated as a full-team rehearsal.

---

## 4. Week 14–15 Hardening Updates

### 4.1 Dark Mode UI Correction — DevyanaCT

- [x] Identified visibility and contrast problems on Assistant and Suggest an Event pages.
- [x] Updated `frontend/react-app/src/assistant.css`.
- [x] Updated `frontend/react-app/src/suggestions.css`.
- [x] Added 124 lines of targeted CSS changes.
- [x] Independent review completed by @prachi2061.
- [x] Desktop/mobile Light/Dark checks: 8/8 PASS.
- [x] PR #221 merged.
- [x] Issue #220 closed.
- [x] Post-merge evidence recorded.
- [x] Supporting Light/Dark Mode switching verified on the presentation laptop.
- [x] Confirm the approved final deployment contains the merged correction if demonstrating Assistant or Suggest.

**Status:** MERGED — Independently verified within the documented UI testing scope.

**Evidence:**
- [Dark Mode Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220)
- [Dark Mode PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221)

### 4.2 Dependency Security and Build — Tulasa

- [x] Frozen candidate production build completed.
- [x] Frozen-candidate Playwright smoke suite: 118 PASS, 0 FAIL.
- [x] Dependency audit identified 4 vulnerabilities: 3 high and 1 critical.
- [x] Separate security-fix branch prepared.
- [x] Fix-branch dependency audit reported 0 vulnerabilities.
- [x] Updated fix-branch production build passed.
- [ ] Resolve or explicitly disposition the remaining scrolling-test failure.
- [ ] Confirm final fix-branch review.
- [ ] Confirm whether dependency changes are included in the selected presentation build.
- [ ] Record the team's actual security-risk acceptance or release decision.

**Important:** The separate fix branch reported 155 PASS and 1 FAIL in its latest documented 156-test run. Its zero-vulnerability audit does not establish that the original frozen candidate has been fixed.

**Evidence:**
- [Security Fix Commit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/commit/77f21c7)
- [Security Fix Branch](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/tree/fix/week14-dependency-vulnerabilities)

### 4.3 Gemini Reliability Improvement — Prachi

- [x] Gemini reliability issue investigated.
- [x] Supporting repair merged through PR #223.
- [x] December 7 production verification: 3/3 requests PASS.
- [x] Related Issue #222 closed.
- [x] Confirm whether the approved final presentation build contains the repair if Gemini is demonstrated.

**Status:** Supporting-feature repair verified in its documented production scope. Not a substitute for frozen core-MVP approval.

**Evidence:**
- [Gemini PR #223](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/223)
- [Gemini Issue #222](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/222)

### 4.4 Known Limitations

- Manual Firestore terminal-error callback — NOT RUN.
- Actual manual Firestore Retry-button activation — NOT RUN.
- Local Firestore QA was accepted for bounded handoff; production recovery was not independently established.
- Google Maps route availability depends on location and provider support.
- Supporting-feature fixes may not exist in the previously frozen candidate.
- Dependency-security disposition remains pending.
- Updated deployment SHA remains unverified.
- Final backup switch-over remains pending.
- Full team rehearsal remains pending.
- Unconditional MVP approval remains pending in Issue #177.

---

## 5. Contribution Readiness

- [x] Existing contribution evidence recorded for all four students.
- [x] Important PRs and Issues linked.
- [x] AI-use disclosures recorded in the ownership audit.
- [x] Independent reviewer jn-oli completed CampusVibes handoff checks.
- [x] DevyanaCT completed an independent Team 5 review.
- [x] Week 14 contribution audit records testing and hardening work.
- [x] DevyanaCT completed Week 15 individual core-demo QA — 11/11 PASS.
- [ ] Each student confirms their final Week 14–16 contribution entry.
- [ ] Each student confirms their code/source explanation.
- [ ] Final backup and support responsibilities confirmed.

### Individual Contribution Evidence

| Student | Contribution / Evidence |
|---|---|
| `prachi2061` | Authentication, Firebase integration, release coordination, Gemini repair, Dark Mode PR review, and final deployment decision. [Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177) |
| `ujjalpoudel75` | Core regression QA, authentication verification, Week 14 9/9 manual QA, troubleshooting, and final demo QA support. [Issue #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138) |
| `DevyanaCT` | UI/UX and theme implementation, Firestore QA (18/18 PASS), RSVP QA (12/12 PASS), Trip Planner QA, Setup Guide, independent handoff, Team 5 review, Dark Mode fix, and Week 15 individual core-demo QA (11/11 PASS). Verified login, refresh, logout, and Light/Dark Mode switching on the presentation laptop. Assigned live-demo lead. [Issue #228](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/228) |
| `tulseyy8848` | Local setup, production build, 118-case smoke suite, independent authentication testing, dependency audit, security-fix branch, and backup preparation. [Setup Issue #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/118) |

**Final ownership and Week 14–16 sign-off:** PENDING until each member confirms.

---

## 6. Last Hardening Tasks

| Task | Owner | Status |
|---|---|---|
| Confirm previously selected deployment URL and SHA | Prachi / Team 4 | COMPLETE — December 12 |
| Reconfirm final presentation URL and exact deployed revision | Prachi / Team 4 | PENDING |
| Confirm approved demo account | Prachi / Team 4 | COMPLETE |
| Complete individual core-demo journey | DevyanaCT | COMPLETE — 11/11 PASS |
| Verify login, refresh, logout on presentation laptop | DevyanaCT | COMPLETE |
| Verify supporting Light/Dark Mode switching | DevyanaCT | COMPLETE |
| Collect original core-demo screenshots | DevyanaCT | COMPLETE — Collected |
| Record browser version and screenshot evidence links | DevyanaCT | PENDING RECORD |
| Repeat core-demo QA if a different URL is approved | DevyanaCT | CONDITIONAL |
| Support final demo QA | Ujjal | PENDING |
| Confirm Firestore production limitations | Prachi / DevyanaCT | DOCUMENTED |
| Review dependency-security findings | Tulasa / Prachi | PENDING |
| Complete applicable security-fix verification | Tulasa | PENDING |
| Verify local backup revision and startup | Tulasa | PENDING |
| Test backup switch-over and record duration | Tulasa | NOT RUN |
| Confirm final code ownership | All four members | PENDING |
| Confirm final speaking roles | All four members | PENDING |
| Complete full four-member rehearsal | All four members | PENDING |
| Record rehearsal duration and results | All four members | PENDING |
| Link final slides, report, and rehearsal evidence | Team 4 | PENDING |
| Record final APPROVE / CONDITIONAL APPROVE / HOLD | Prachi / Team 4 | PENDING — Issue #177 |

---

## 7. Important Evidence Links

- [CampusVibes Repository](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project)
- [Final MVP Decision — Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)
- [Final Team Rehearsal — Issue #228](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/228)
- [Core QA — Issue #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138)
- [Firestore QA — Issue #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166)
- [Google Authentication — Issue #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167)
- [RSVP QA — Issue #193](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/193)
- [Trip Planner QA — Issue #197](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197)
- [Independent Handoff — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Documentation Retest — Issue #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214)
- [Dark Mode — Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220)
- [Dark Mode PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221)
- [Gemini Repair PR #223](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/223)
- [Previously Selected Deployment](https://campusvibe-fnh5f79me-campus-vibe.vercel.app/)
- [GitHub README Deployment](https://campusvibe-theta.vercel.app/)

---

## 8. Final Status

**Documentation:** COMPLETE within independent handoff scope.

**Firestore Local QA:** COMPLETE within documented local scope.

**Authentication:** Targeted retests PASS.

**Individual Core-Demo QA:** COMPLETE — 11/11 PASS by DevyanaCT.

**Presentation Laptop Core Checks:** COMPLETE — Login, refresh, and logout PASS on the tested deployment.

**Supporting UI/Theme Verification:** COMPLETE — Light/Dark Mode switching PASS.

**Final Presentation Deployment:** PENDING RECONFIRMATION due to different features between the two deployment URLs.

**Full Four-Member Rehearsal:** PENDING.

**Backup Readiness:** Final switch-over NOT RUN.

**Build and Security:** Frozen-candidate smoke tests passed; candidate dependency findings and separate fix-branch disposition remain unresolved.

**Final MVP Approval:** PENDING — Issue #177.

### Conclusion

CampusVibes has completed its Week 15 individual core-demo QA with 11/11 PASS by DevyanaCT on the previously selected deployment.

The actual presentation laptop has been used for login, session refresh, logout, and supporting theme-switching checks.

The team must now confirm whether to retain the previously selected frozen deployment or approve the updated GitHub README deployment. If the deployment changes, the new revision and core-demo journey must be verified.

The remaining requirements are the full four-member rehearsal, backup switch-over, final security and production limitation decisions, and recorded team approval.

**Overall Readiness: PARTIALLY READY — FINAL APPROVAL PENDING.**

**Final Reminder:** Do not present individual QA, historical testing, supporting-branch repairs, or unverified deployment changes as proof of completed full-team rehearsal or unconditional release approval.

---

**Checklist Updated:** December 15, 2026  
**Final Team Decision:** PENDING
