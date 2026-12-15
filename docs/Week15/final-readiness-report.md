# Final Readiness Report

**Team:** Team 4 — CampusVibes  
**Week:** 15 — Final Readiness and Hardening  
**Date:** December 15, 2026  
**Status:** PARTIALLY READY — Individual Core-Demo QA Complete; Final Team Approval Pending

## 1. Team and Project Information

- **Project:** CampusVibes
- **Team:** Team 4 — Ulsan College
- **Repository:** https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project
- **Previously confirmed deployment:** https://campusvibe-fnh5f79me-campus-vibe.vercel.app/
- **Previously selected SHA:** `e5f1888aa4600ac2013d6bda34a55554ba68195f`
- **GitHub README deployment:** https://campusvibe-theta.vercel.app/
- **Final presentation URL:** PENDING TEAM RECONFIRMATION
- **Approved demo account:** `chandthakuridevyana@gmail.com`
- **Live Demo Lead:** @DevyanaCT
- **QA Support:** @ujjalpoudel75
- **Release Coordinator:** @prachi2061
- **Backup Owner:** @tulseyy8848

### Deployment Clarification

The previously confirmed deployment was tested successfully for the core-demo journey.

However, the GitHub README deployment displays updated features that are not available on the previously selected deployment.

The team must confirm whether to retain the frozen candidate or approve the updated deployment for the final presentation.

The deployed commit SHA of the updated URL has not yet been verified.

The existing 11/11 PASS result applies to the previously tested deployment and does not automatically verify the updated deployment.

## 2. Readiness Check

| Area | Status | Evidence / Remaining Work |
|---|---|---|
| Core-demo individual QA | **COMPLETE — 11/11 PASS** | @DevyanaCT completed all required core-demo checks on the previously selected deployment. |
| Presentation laptop — core path | **COMPLETE for tested deployment** | Login, session refresh, and logout passed on the actual presentation laptop. |
| Light/Dark Mode | **COMPLETE — supporting QA** | Light/Dark Mode switching tested on the presentation laptop. Not required for the frozen core-demo journey. |
| Original screenshots | **COLLECTED** | Core-demo screenshots and dark-mode evidence collected. |
| Final deployment selection | **PENDING RECONFIRMATION** | Updated README deployment contains newer features; team decision and exact revision required. |
| Full team rehearsal | **PENDING** | Four-member presentation, actual duration, and final rehearsal evidence required. |
| Backup verification | **NOT RUN for final switch-over** | Tulasa must confirm backup revision, startup, and switch-over duration. |
| Production-provider and security limitations | **PENDING TEAM DECISION** | Risk disposition and approved revision must be recorded. |
| Code ownership sign-off | **PENDING** | All four members must confirm their responsibilities and explanations. |
| Final MVP approval | **PENDING** | Final decision must be recorded in Issue #177. |

## 3. Completed Verification Evidence

| Verification Area | Result | Evidence |
|---|---|---|
| Week 15 individual core-demo QA | **11/11 PASS — @DevyanaCT** | [Issue #228](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/228) |
| Presentation laptop login / refresh / logout | **PASS — @DevyanaCT** | Individual QA evidence |
| Light/Dark Mode switching | **PASS — @DevyanaCT** | Original testing evidence |
| Google Sign-In targeted testing | **6 primary PASS + 6 independent PASS** | [Issue #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167) |
| Firestore automated QA | **18/18 PASS — local emulator scope** | [Issue #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166) |
| RSVP manual QA | **12/12 PASS** | [Issue #193](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/193) |
| Trip Planner | **PASS within documented limits** | [Issue #197](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197) |
| Independent handoff | **22/22 PASS — @jn-oli** | [Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211) |
| Documentation retest | **8/8 PASS — @jn-oli** | [Issue #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214) |
| Dark-mode UI correction | **8/8 independent browser checks PASS** | [Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220) |
| Previous core QA | **9/9 reported PASS — @ujjalpoudel75** | [Issue #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138) |
| Frozen-candidate smoke testing | **118 PASS; dependency findings remain** | [Contribution Receipt Audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week14/Contribution-Receipt-Audit.md) |

### Week 15 — DevyanaCT Core-Demo Results

**Tester:** @DevyanaCT  
**Result:** 11/11 PASS  
**Tested deployment:** https://campusvibe-fnh5f79me-campus-vibe.vercel.app/  
**Device:** Actual presentation laptop  
**Browser / Version:** PENDING RECORD  
**Actual runtime SHA:** NOT INDEPENDENTLY VERIFIED

- [x] Landing Page
- [x] Login
- [x] Dashboard
- [x] Discover Events
- [x] Event Search
- [x] Category Filtering
- [x] Event Details
- [x] Empty Search
- [x] Restore Event Listings
- [x] Session Refresh
- [x] Logout

**Result:** All 11 individual core-demo checks passed.

**Evidence:** Original application screenshots collected.

**Scope:** These results verify the tested deployment only. They are not a complete four-member rehearsal or unconditional release approval.

## 4. Final Team Responsibilities

### DevyanaCT — Live Demo Lead

- Completed 11/11 individual core-demo checks.
- Verified login, session refresh, and logout on the presentation laptop.
- Verified Light/Dark Mode switching as supporting QA.
- Collected original application screenshots.
- Leads the complete live demonstration during the final presentation.
- Participates in the full four-member rehearsal.
- Rechecks the core-demo journey if the team approves a different deployment.

### Ujjal — QA Support

- Supports final core-demo verification.
- Assists with troubleshooting and regression checks.
- Supports the live demonstration when required.

### Prachi — Release Coordinator

- Confirms the final presentation deployment URL.
- Verifies the exact deployed commit SHA.
- Coordinates production limitations and security decisions.
- Records the final team release decision.

### Tulasa — Backup Owner

- Confirms the local backup revision.
- Verifies local backup startup.
- Tests backup switch-over on the presentation device.
- Records actual switch-over duration and evidence.

## 5. Presentation Roles

- **Prachi:** Introduction, project purpose, architecture, and implementation.
- **Ujjal:** Application features and QA support.
- **Devyana:** Live demonstration, UI/UX, testing results, and independent handoff.
- **Tulasa:** Technical setup, fallback plan, and deployment support.
- **Conclusion:** Prachi or an agreed team representative.

**Note:** Final speaking roles must be confirmed by the team during rehearsal.

## 6. Remaining Actions

| Action | Owner | Status |
|---|---|---|
| Complete individual core-demo QA | @DevyanaCT | **COMPLETE — 11/11 PASS** |
| Verify login, refresh, and logout on presentation laptop | @DevyanaCT | **COMPLETE** |
| Verify Light/Dark Mode switching | @DevyanaCT | **COMPLETE — Supporting QA** |
| Collect original core-demo screenshots | @DevyanaCT | **COMPLETE — Collected** |
| Record browser version and complete evidence links | @DevyanaCT | **PENDING RECORD** |
| Confirm final deployment URL and exact SHA | @prachi2061 / Team 4 | **PENDING RECONFIRMATION** |
| Recheck core-demo journey if deployment changes | @DevyanaCT | **CONDITIONAL — Only if new URL approved** |
| Support final regression review | @ujjalpoudel75 | **PENDING** |
| Verify local backup revision and startup | @tulseyy8848 | **PENDING** |
| Test backup switch-over and record duration | @tulseyy8848 | **NOT RUN** |
| Confirm production Firestore limitations | @prachi2061 / @DevyanaCT | **PENDING TEAM DECISION** |
| Review candidate dependency and security findings | @tulseyy8848 / @prachi2061 | **PENDING** |
| Confirm code ownership and backup responsibilities | All four members | **PENDING** |
| Complete full four-member presentation rehearsal | All four members | **PENDING** |
| Record presentation duration and rehearsal evidence | All four members | **PENDING** |
| Link final slide deck and rehearsal evidence | Team 4 | **PENDING** |
| Record final APPROVE / CONDITIONAL APPROVE / HOLD decision | @prachi2061 / Team 4 | **PENDING — Issue #177** |

## 7. Final Rehearsal Requirements

The final team rehearsal must include:

- All four members participating.
- The team-approved presentation deployment.
- The complete presentation from introduction to conclusion.
- DevyanaCT leading the live core-demo journey.
- Verification on the actual presentation laptop.
- Recording the browser version and presentation duration.
- Testing the backup switch-over.
- Recording any blockers and recovery actions.

**Rehearsal Status:** NOT RUN / PENDING EVIDENCE.

## 8. Risk and Release Decision

The team must explicitly review:

1. The previously frozen candidate and the updated deployment.
2. The exact SHA approved for presentation.
3. Dependency and security findings.
4. Production-provider limitations.
5. The separate security-fix branch and its remaining scrolling-test failure.
6. Backup readiness and full-team rehearsal results.

Passing tests on a separate branch does not establish that the changes are present in the approved presentation deployment.

The team must record whether these limitations are accepted, require additional fixes, or block release.

**Final team decision:** PENDING.

## 9. Team Readiness Decision

- [ ] Ready for the final gate
- [ ] Ready with the actions listed above
- [ ] Needs instructor guidance

**Current recommendation:** Ready with remaining actions, subject to successful rehearsal, deployment confirmation, backup verification, and team approval.

This recommendation is not an official team decision.

**Release Status:** PARTIALLY READY — FINAL APPROVAL PENDING.

## 10. Final Summary

**Completed:**

- Final candidate URL and SHA were previously selected.
- Approved demo account recorded.
- DevyanaCT completed 11/11 individual core-demo checks.
- Login, session refresh, and logout passed on the actual presentation laptop.
- Light/Dark Mode switching passed as supporting QA.
- Original core-demo screenshots collected.
- Previous independent handoff and documentation retests completed within their recorded scopes.

**Pending:**

- Confirm whether the team will retain the frozen deployment or approve the updated README deployment.
- Verify the exact deployed SHA of any newly selected URL.
- Complete the four-member rehearsal.
- Verify local backup and switch-over duration.
- Resolve or explicitly accept the documented security and production limitations.
- Confirm final code ownership and speaking roles.
- Record the actual final team decision in Issue #177.

**Conclusion:**

CampusVibes has completed its Week 15 individual core-demo QA with 11/11 PASS by DevyanaCT on the previously selected deployment.

The individual presentation-laptop checks are complete. Theme switching has also been verified, although it is not part of the required core-demo journey.

The updated GitHub README deployment contains newer features, so the team must confirm the final presentation URL and revision before treating either deployment as the final approved build.

Full-team rehearsal, backup verification, security disposition, and unconditional MVP approval remain pending.

---

**Prepared for:** Team 4 — CampusVibes  
**Reporting Period:** Week 15  
**Original Deployment Confirmation:** December 12, 2026  
**Report Updated:** December 15, 2026  
**Final Status:** PARTIALLY READY — FINAL TEAM APPROVAL PENDING

**Related Issues:**
- [Issue #177 — Final MVP Decision](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)
- [Issue #228 — Final Team Rehearsal](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/228)
