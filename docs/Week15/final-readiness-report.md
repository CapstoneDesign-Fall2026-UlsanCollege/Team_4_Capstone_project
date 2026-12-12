# Final Readiness Report

**Team:** Team 4 — CampusVibes  
**Week:** 15 — Final Readiness and Hardening  
**Date:** December 12, 2026  
**Status:** PARTIALLY READY — Final rehearsal and team approval pending

Use this special report in Week 15. Link it in the team's Week 15 GitHub Issue.

## Team and links

- **Team / project:** Team 4 — CampusVibes, Ulsan College Capstone Design.
- **Demo or presentation link:** [CampusVibes Final Deployment](https://campusvibe-fnh5f79me-campus-vibe.vercel.app/) — CONFIRMED by Team 4 on December 12, 2026.
- **Selected commit SHA:** `e5f1888aa4600ac2013d6bda34a55554ba68195f`
- **Approved demo account:** `chandthakuridevyana@gmail.com`
- **Live demo presenter:** `DevyanaCT`
- **Repository / release link:** [CampusVibes GitHub Repository](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project) — frozen candidate `e5f1888aa4600ac2013d6bda34a55554ba68195f`.
- **Final handoff guide link:** [Setup Guide](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week13/Setup-guide.md), [Final Handoff Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177).
- **Readiness checklist link:** [Final Readiness Checklist](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/8688ec6035474398cfa7a3e89526855175e87596/docs/Week15/Final%20Readiness%20Checklist.md).
- **Final Demo Script:** [Week 14 Final Demo Script](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week14/Final-Demo-Script.md).
- **Contribution evidence:** [Contribution Receipt Audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week14/Contribution-Receipt-Audit.md).
- **Code ownership:** [AI Use and Code Ownership Audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week14/ai-use-and-code-ownership-audit.md).

## Readiness check

| Area | Ready? | Evidence or remaining action |
|---|---|---|
| Demo path | **No — final rehearsal pending** | Team 4 confirmed the final deployment URL, commit SHA, and approved demo account on December 12. Previous core QA recorded 9/9 PASS by Ujjal. `DevyanaCT` is assigned to lead the final complete core-demo journey. Final exact-build rehearsal and results are still pending. [Core QA #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138#issuecomment-7549518101) |
| Presentation | **No — final rehearsal pending** | The Final Demo Script and PowerPoint presentation have been prepared. Speaking roles are proposed. A complete four-member rehearsal, actual duration, and final presentation-device confirmation are still needed. [Final Demo Script](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week14/Final-Demo-Script.md) |
| Setup and handoff | **No — final backup check pending** | README and Setup Guide have been reviewed. External reviewer `jn-oli` completed 22/22 original handoff checks and 8/8 documentation retests. Previous local setup and backup testing passed within recorded scopes. The exact final backup revision and presentation-device switch-over still require confirmation. [Handoff #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211), [Retest #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214) |
| Codebase area map / support paths | **No — final sign-off pending** | The current ownership audit identifies implementation, UI/UX, QA, data, and build responsibilities. Final personal source explanations and named internal backup acceptance remain to be confirmed. [Ownership Audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week14/ai-use-and-code-ownership-audit.md) |
| Major bugs and blockers | **No — final risk disposition pending** | Google Sign-In targeted retests passed. DevyanaCT's dark-mode fix was merged and independently retested 8/8 PASS. Firestore local QA was accepted. However, production-provider recovery, frozen-candidate dependency findings, and final release-risk acceptance remain separate. The security-fix branch has not been established as the approved frozen candidate. [Firestore #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166), [Dark Mode #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220) |
| Contribution receipts | **No — final confirmations pending** | All four students have linked work and test evidence. DevyanaCT's Firestore, RSVP, Trip Planner, documentation, and handoff contributions are recorded. Prachi's Gemini repair and release coordination, Ujjal's core QA, and Tulasa's setup and dependency checks also have receipts. Final individual ownership/explain-back and Week 14–16 sign-offs remain incomplete. [Contribution Receipt Audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week14/Contribution-Receipt-Audit.md) |

### Completed verification evidence

| Verification area | Result | Evidence |
|---|---|---|
| Google Sign-In | 6 primary PASS + 6 independent PASS | [Authentication #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167) |
| Firestore automated QA | 18/18 PASS — accepted local Emulator scope | [Firestore #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166) |
| RSVP manual QA | 12/12 PASS | [RSVP #193](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/193) |
| Trip Planner | PASS within documented limits | [Trip Planner #197](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197) |
| Independent CampusVibes handoff | 22/22 PASS by `jn-oli` | [Handoff #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211) |
| Documentation retest | 8/8 PASS by `jn-oli` | [Retest #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214) |
| Dark-mode UI correction | 8/8 independent browser checks PASS; merged | [Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220), [PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221) |
| Week 14 core manual QA | 9/9 reported PASS; runtime SHA not independently verified | [Core QA #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138#issuecomment-7549518101) |
| Frozen-candidate smoke testing | 118 PASS; dependency findings remain | [Week 14 Contribution Audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week14/Contribution-Receipt-Audit.md) |

**Evidence boundary:** Historical and supporting-branch results are not substitutes for a full final rehearsal on the chosen presentation revision.

## Final roles and fallback plan

### Demo roles

- **Devyana (`DevyanaCT`):** Lead the complete live demonstration: Login → Dashboard → Discover → Search/Filter → Event Details → Empty Search → Restore Listings → Refresh → Logout.
- **Ujjal (`ujjalpoudel75`):** Support live-demo preparation, core QA review, troubleshooting, and regression checks.
- **Prachi (`prachi2061`):** Confirm deployment details, Firebase integration, approved scope, and final release decision.
- **Tulasa (`tulseyy8848`):** Manage local backup, build verification, presentation-device support, and fallback.

### Presentation roles

- **Prachi:** Introduction, project purpose, architecture, and implementation.
- **Ujjal:** Application features and live demonstration.
- **Devyana:** UI/UX, testing results, quality assurance, and independent handoff.
- **Tulasa:** Technical setup, fallback plan, and deployment support.
- **Conclusion:** Prachi or an agreed team representative.

**Note:** These are proposed roles from the existing Final Demo Script. The team must confirm them during the rehearsal.

### If a team member, device, or connection fails

1. A designated backup presenter explains the affected section using the Final Demo Script and prepared slides.
2. If the live application is unavailable, use the verified local backup only after confirming its exact revision and startup behavior.
3. If local backup is unavailable, show previously captured original application screenshots and recorded test evidence.
4. If authentication fails, use the documented guest discovery path where available, clearly labeling sample events.
5. Open the README, Setup Guide, and linked GitHub test receipts to support technical explanations.
6. Do not claim that sample events represent live Firestore data or that local UI access proves offline authentication.

**Remaining fallback requirement:** Verify the switch-over on the actual presentation device and record its result and duration.

## Remaining actions

| Action | Owner | Due before final gate | Status |
|---|---|---|---|
| Confirm final presentation URL and full commit SHA | `prachi2061` / Team 4 | Before full team rehearsal | COMPLETE — December 12 |
| Confirm approved demo account | `prachi2061` / Team 4 | Before full team rehearsal | COMPLETE |
| Lead final complete core-demo verification and live demonstration | `DevyanaCT` | Before final team rehearsal | PENDING |
| Support final demo regression review | `ujjalpoudel75` | Before final rehearsal | PENDING |
| Verify approved-account login, session refresh, logout, and fallback on the presentation device | `DevyanaCT` / `prachi2061` | Before final demo | PENDING |
| Verify local backup revision, startup, fallback path, and switch-over duration | `tulseyy8848` | Before final team rehearsal | PENDING |
| Complete final UI/theme smoke checks and collect original screenshots of the selected build | `DevyanaCT` | Before final evidence submission | PENDING |
| Confirm production Firestore limitations and accepted local QA scope | `prachi2061` / `DevyanaCT` | Before final approval | PENDING — local QA acceptance already documented |
| Review frozen-candidate dependency vulnerabilities and security-fix branch findings | `tulseyy8848` / `prachi2061` | Before final release decision | PENDING |
| Confirm final code ownership, backup responsibilities, and personal explain-back | All four members | Before final submission | PENDING |
| Complete full team rehearsal and record participants, duration, browser, build, and results | All four members | Before final presentation | PENDING |
| Link final slide deck, rehearsal evidence, and readiness report in the Week 15 GitHub Issue | Team 4 | Before Week 15 submission | PENDING |
| Record final APPROVE, CONDITIONAL APPROVE, or HOLD decision with actual member confirmations | `prachi2061` / Team 4 | Before claiming final readiness | PENDING — [Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177) |

## Team readiness decision

- [ ] Ready for the final gate
- [ ] Ready with the actions listed above
- [ ] Needs instructor guidance

**Current recommendation:** Ready with the actions listed above, subject to successful final checks and team confirmation. This is a proposed disposition, not a recorded team approval.

**Reason:** CampusVibes has completed substantial implementation, independent testing, documentation review, and QA handoff. The final selected-build rehearsal, backup confirmation, candidate-specific security review, ownership sign-off, and whole-team release decision are still pending.

**Release status:** CONDITIONAL / FINAL APPROVAL PENDING.

## Instructor notes

 [Final guidance from the professor](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/course-materials/blob/720e1c9b142d23548ab124861aa9bdc88a7330a2/student-week-one-pagers/week-14-2026-12-03-final-demo-lock.md)

---

**Prepared for:** Team 4 — CampusVibes  
**Reporting period:** Week 15  
**Deployment confirmation:** December 12, 2026  
**Last recorded release-decision checkpoint:** December 9, 2026  
**Report updated:** December 12, 2026

**Final Status:** PARTIALLY READY.

**Completed:** Final deployment URL, selected commit SHA, and approved demo account confirmed by Team 4.

**Assigned:** DevyanaCT will lead the final core-demo verification and live demonstration, supported by Ujjal.

**Pending:** Complete team rehearsal, presentation-device verification, backup confirmation, security disposition, and final team APPROVE/HOLD decision in Issue #177.

**Final note:** Deployment selection is complete, but unconditional MVP approval has not yet been recorded.
