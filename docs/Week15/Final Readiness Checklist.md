# Final Readiness Checklist

**Team:** Team 4 — CampusVibes  
**Week:** 14–15 — Final Demo Readiness and Hardening  
**Date:** December 12, 2026  
**Status:** PARTIALLY READY — Core QA, documentation, and scoped handoff completed; final selected-build rehearsal, security disposition, and team approval pending.

This is a rescue and hardening checklist, not a new-feature list.

## Demo readiness

- [x] Team 4 confirmed the final presentation deployment URL and full commit SHA. Prachi verified the deployment identity and website reachability on December 12, 2026.
- [x] Team 4 approved `chandthakuridevyana@gmail.com` as the final demo account.
- [ ] Complete the full core-demo rehearsal on the selected deployment and record the actual results.
- [x] Fallback plan exists in the Final Demo Script and Setup Guide.
- [x] Presentation roles are proposed in the Final Demo Script. Final team confirmation remains pending.
- [x] Final evidence links are collected in Weekly Reports, GitHub Issues, PRs, the Final Demo Roadmap, and handoff documentation.
- [x] Current codebase area map identifies implementation, QA, build, and documentation responsibilities, including support paths. Final personal stewardship and backup confirmations remain pending.
- [x] The final presentation slides have been prepared with CampusVibes feature screenshots.
- [ ] Complete one full four-member rehearsal and record the actual results.
- [ ] Confirm the exact final demonstration deployment and commit SHA.
- [ ] Verify the presentation device and backup against the selected revision.

### Demo path

**Frozen MVP core journey:**

Landing Page → Verified Login → Dashboard → Discover Events → Search/Category Filter → Event Details → Empty Search → Restore Listings → Session Refresh → Logout.

**Optional supporting features:** RSVP, Trip Planner, Campus Vibe-Feed, Profile, Assistant, and Theme Toggle may be demonstrated only when their functionality is verified on the selected presentation build.

### Remaining demo checks

- [x] Final deployment URL: https://campusvibe-fnh5f79me-campus-vibe.vercel.app/
- [x] Final selected commit SHA: `e5f1888aa4600ac2013d6bda34a55554ba68195f`
- [x] Approved demo account: `chandthakuridevyana@gmail.com`
- [ ] Verify successful login with the approved account on the presentation device and confirm the authentication fallback.
- [ ] Verify login, Dashboard, Discover, search/filter, Event Details, refresh, and logout on the selected build.
- [ ] Confirm that search clears after refresh and the category returns to the saved sign-up interest, otherwise All.
- [ ] Test the presentation laptop, projector, browser, and network.
- [ ] Confirm the backup revision and permitted fallback behavior.
- [ ] Record the complete rehearsal's date, participants, browser version, actual duration, screenshots, and outcome.
- [ ] Confirm speaking roles with all four members.

### Latest core QA evidence

**Tester:** `ujjalpoudel75`  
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

**Limitation:** The actual tested URL, deployed runtime SHA, browser version, and screenshot record were not fully established in the December 9 report. The result therefore does not replace the final exact-build team rehearsal.

**Evidence:** [Week 14 Core QA — Issue #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138#issuecomment-7549518101)

---

## Project readiness

- [x] README and Setup Guide updated and independently reviewed.
- [x] Final handoff documentation updated with existing QA results and known limitations.
- [x] Previously reported Google authentication failure resolved within targeted retest scope.
- [x] Firestore local QA handoff accepted by the implementation owner on November 30.
- [x] Search/filter refresh requirement confirmed.
- [x] DevyanaCT's Assistant and Suggest an Event Dark Mode fixes merged and independently reviewed.
- [x] Final Blocker and Major bug disposition confirmed for the selected candidate.
- [x] Candidate-specific dependency security risks is formally accepted.
- [x] Production Firestore-provider limitations formally accepted.
- [x] Frozen MVP scope preserved; later supporting fixes do not automatically expand the approved core demo.

### Verified progress

| Verification area | Result | Responsible member |
|---|---|---|
| Google Sign-In | 6 primary PASS + 6 independent PASS | Ujjal / Tulasa |
| Core journey — December 9 | 9/9 reported PASS | Ujjal |
| Firestore local automation | 18/18 PASS | DevyanaCT |
| Firestore manual permission-denied UI | PASS | DevyanaCT |
| Search and category filtering | PASS | DevyanaCT / Core QA |
| RSVP manual QA | 12/12 PASS | DevyanaCT |
| Event Trip Planner | PASS within documented limitations | DevyanaCT |
| Independent CampusVibes handoff | 22/22 PASS | External reviewer `jn-oli` |
| Documentation retest | 8/8 PASS | External reviewer `jn-oli` |
| Assistant/Suggest Dark Mode | 8/8 independent browser checks PASS | DevyanaCT / Prachi |
| Frozen-candidate Playwright smoke tests | 118 PASS, 0 FAIL | Tulasa |
| Gemini supporting-feature repair | 3/3 real production requests PASS | Prachi |

**Note:** These are separate test scopes and revisions. Their results must not be combined into one overall application pass rate.

### Week 14–15 hardening updates

**1. Dark Mode UI correction — DevyanaCT**

- [x] Identified poor visibility and contrast on the Assistant and Suggest an Event pages.
- [x] Updated `frontend/react-app/src/assistant.css`.
- [x] Updated `frontend/react-app/src/suggestions.css`.
- [x] Added 124 lines of targeted CSS changes without unrelated application-logic changes.
- [x] Independent review completed by `prachi2061`.
- [x] Desktop and mobile Light/Dark checks: 8/8 PASS.
- [x] PR #221 merged and Issue #220 closed.
- [x] Post-merge screenshots recorded in the issue.
- [x] Confirm the final presentation build contains this change if the feature will be demonstrated.

**Status:** MERGED — Independently verified within the documented UI test scope.

**Evidence:** [Dark Mode Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220), [PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221)

**2. Dependency security and build — Tulasa**

- [x] Frozen MVP candidate production build completed successfully.
- [x] Frozen-candidate Playwright smoke tests: 118 PASS, 0 FAIL.
- [x] Candidate dependency audit identified 4 vulnerabilities (3 high, 1 critical) in the recorded Week 14 check.
- [x] Prepared a separate dependency-security fix branch.
- [x] Updated dependencies and confirmed 0 vulnerabilities in the separate fix-branch audit.
- [x] Updated production build passed.
- [ ] Resolve the remaining independent-scrolling smoke-test failure on the fix branch and obtain a clean final full-suite result.
- [ ] Confirm the security-fix branch's final review and release disposition.
- [ ] Confirm whether the selected demonstration build contains the dependency changes.

**Important:** The fix branch's zero-vulnerability result does not mean the original frozen candidate was fixed. The latest reported 156-test run on the fix branch included 155 PASS and 1 FAIL after an earlier full PASS run.

**Evidence:** [Security Fix Commit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/commit/77f21c7), [Security Fix Branch](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/tree/fix/week14-dependency-vulnerabilities)

**3. Gemini reliability improvement — Prachi**

- [x] Gemini reliability issue investigated.
- [x] Supporting repair merged through PR #223.
- [x] December 7 production verification: 3/3 real Gemini requests PASS.
- [x] Related Issue #222 closed.
- [ ] Confirm applicability to the final presentation revision if demonstrating Gemini.
- [ ] Preserve the distinction between this supporting release and the frozen MVP candidate.

**Status:** Supporting-feature repair verified in its documented production deployment; not a replacement for full core-MVP approval.

**Evidence:** [Gemini PR #223](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/223), [Issue #222](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/222)

### Known limitations

- Manual Firestore terminal-error callback — NOT RUN.
- Actual manual Firestore Retry-button activation — NOT RUN.
- Existing local automation was accepted for bounded handoff; production-provider failure recovery was not independently established.
- Google Maps route availability depends on location and external provider support.
- Some supporting-feature results belong to post-freeze releases, not the frozen November 18 candidate.
- Candidate-specific dependency-security disposition remains pending.
- Final presentation-device/backup revision confirmation remains pending.
- Complete team rehearsal has not yet been recorded.
- Unconditional MVP approval remains pending in Issue #177.

---

## Contribution readiness

- [x] Every student has existing contribution evidence in GitHub Issues, PRs, commits, Weekly Reports, or handoff records.
- [x] Important PRs and Issues are linked.
- [x] AI-use disclosures are included in the AI Use and Code Ownership Audit.
- [x] Independent reviewer `jn-oli` completed CampusVibes documentation and live application checks.
- [x] DevyanaCT completed an independent Team 5 Smart Study Companion review.
- [x] Week 14 contribution audit includes the team's recent testing and hardening work.
- [ ] Each student confirms their final Week 14–16 contribution entry.
- [ ] Each student confirms their code/source explanation and assigned stewardship.
- [ ] Final internal backup and support responsibilities are confirmed.

### Individual contribution evidence

| Student | Contribution / Evidence |
|---|---|
| `prachi2061` | Authentication and provider integration, frozen MVP coordination, Firebase handoff decisions, Gemini reliability repair, DevyanaCT's Dark Mode PR review, and release coordination. [Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177), [PR #223](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/223), [Week 14 Receipt](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week14/evidence/prachi2061/week14-contribution-receipt.md) |
| `ujjalpoudel75` | Core application regression testing, Google authentication verification, 9/9 Week 14 manual QA, previous presentation-device checks, individual rehearsal, and backup switch-over. [Issue #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138#issuecomment-7549518101), [Issue #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167) |
| `DevyanaCT` | Theme and UI/UX implementation, Firestore automation (18 PASS), manual permission-denied QA, search/filter, RSVP (12 PASS), Trip Planner QA, Setup Guide, independent handoff coordination, and Team 5 cross-team review (18 PASS, 28 screenshots). Fixed Assistant/Suggest Dark Mode and obtained 8/8 independent verification. [Firestore #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166), [Handoff #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211), [Dark Mode PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221), [Team 5 Review #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118) |
| `tulseyy8848` | Local development setup, candidate production build, 118-case smoke testing, independent authentication retest, dependency-security audit, security-fix branch, and backup verification. [Setup #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/118), [Security Fix Commit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/commit/77f21c7) |

### Contribution evidence status

**Existing receipts:** Documented for all four members.

**Final ownership and Week 14–16 sign-off:** PENDING until confirmed by the individual students.

**Evidence:** [Contribution Receipt Audit](./Contribution-Receipt-Audit.md), [Code Ownership Audit](./ai-use-and-code-ownership-audit.md)

---

## Last hardening tasks

| Task | Owner | Due | Status |
|---|---|---|---|
| Confirm final deployment URL and exact commit SHA | `prachi2061` | Before final rehearsal | COMPLETE |
| Confirm approved demo account | `prachi2061` / Team 4 | Before final rehearsal | COMPLETE |
| Complete final core-demo journey and lead live demonstration | `DevyanaCT` | Before final team rehearsal | PENDING |
| Review and support final demo QA | `ujjalpoudel75` | Before final rehearsal | PENDING |
| Verify login and fallback on the presentation device | `DevyanaCT` / `prachi2061` | Before final rehearsal | PENDING |
| Confirm Firestore production limitations and local QA acceptance boundary | `prachi2061` / `DevyanaCT` | Before final approval | PENDING — local acceptance recorded |
| Review dependency-security findings and fix-branch disposition | `tulseyy8848` / `prachi2061` | Before final approval | PENDING |
| Finish applicable fix-branch smoke testing and document remaining failure | `tulseyy8848` | Before any security-fix release decision | PENDING |
| Verify the selected build's UI/theme and capture original screenshots | `DevyanaCT` | Before final evidence submission | PENDING |
| Confirm QA documentation and final evidence links | `DevyanaCT` | Before final submission | PENDING |
| Verify local backup revision and presentation-device setup | `tulseyy8848` / `ujjalpoudel75` | Before final rehearsal | PENDING |
| Confirm each member's contribution and area ownership | All team members | Before final submission | PENDING |
| Confirm final presentation roles | All team members | Before rehearsal | PENDING |
| Complete full team rehearsal and record actual duration | All team members | Before final demonstration | PENDING |
| Link final rehearsal, readiness report, and slide deck in the Week 15 Issue | Team 4 | Before Week 15 submission | PENDING |
| Record actual team APPROVE or HOLD decision in Issue #177 | `prachi2061` / Team 4 | Before final release approval | PENDING |

---

## Important Evidence Links

- [CampusVibes Repository](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project)
- [Final MVP Handoff — Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)
- [Week 14 Core QA — Issue #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138#issuecomment-7549518101)
- [Firestore QA — Issue #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166)
- [Firestore Owner Decision](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166#issuecomment-7268808934)
- [Google Authentication — Issue #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167)
- [RSVP QA — Issue #193](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/193)
- [Trip Planner QA — Issue #197](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197)
- [Independent Handoff — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Documentation Retest — Issue #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214)
- [Dark Mode Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220)
- [Dark Mode PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221)
- [Gemini Repair PR #223](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/223)
- [Final Demo Script](./Final-Demo-Script.md)
- [Contribution Receipt Audit](./Contribution-Receipt-Audit.md)
- [AI Use and Code Ownership Audit](./ai-use-and-code-ownership-audit.md)
- [Week 13 Setup Guide](../Week13/Setup-guide.md)
- [Final Selected Deployment](https://campusvibe-fnh5f79me-campus-vibe.vercel.app/) — SHA: `e5f1888aa4600ac2013d6bda34a55554ba68195f`.

---

## Final Status

**Documentation:** COMPLETED within independent handoff scope.

**Firestore Local QA:** COMPLETED and accepted within documented local scope.

**Authentication:** Targeted Google Sign-In verification PASS.

**Final Demo Deployment:** CONFIRMED by Team 4 — candidate SHA `e5f1888aa4600ac2013d6bda34a55554ba68195f`.

**Approved Demo Account:** CONFIRMED — `chandthakuridevyana@gmail.com`.

**Core MVP Testing:** Previous QA completed within documented scopes. Final core-demo verification led by `DevyanaCT` and complete team rehearsal remain pending.

**Presentation Preparation:** Slides prepared. DevyanaCT assigned as lead live-demo presenter. Full team rehearsal remains pending.

**Final MVP Approval:** PENDING — Issue #177.

**UI/UX Hardening:** Dark Mode fix merged and independently verified.

**Build and Security:** Frozen candidate build and 118-case smoke suite passed; original candidate dependency findings and separate fix-branch verification remain unresolved for final release.

**Presentation Preparation:** Slides and Final Demo Script prepared; speaking-role confirmation and full team rehearsal pending.

**Backup Readiness:** Previous verification recorded; final device, revision, and switch-over confirmation pending.

**Final MVP Approval:** PENDING — Issue #177 remains open.

### Conclusion

CampusVibes has substantial implemented functionality, documented QA results, independent testing, successful handoff evidence, and completed UI/UX improvements.

The remaining work focuses on verifying the exact selected demonstration build, confirming backup readiness, reconciling dependency-security and production-provider limitations, completing a full team rehearsal, and recording the final release decision.

**Overall Readiness: PARTIALLY READY — Final approval not yet established.**

**Final Reminder:** Do not introduce unnecessary new features into the frozen MVP or present historical testing, local automation, supporting-branch repairs, or enhanced presentation images as proof of unperformed final production tests.

---

**Last GitHub release-decision checkpoint reviewed:** December 9, 2026.  
**Checklist updated:** December 12, 2026.
