
# Final Readiness Checklist

**Team:** Team 4 — CampusVibes  
**Week:** 14-15 — Final Demo Readiness and Hardening  
**Date:** December 5, 2026  
**Status:** PARTIALLY READY — Documentation and scoped QA completed; final release approval pending.

This is a rescue and hardening checklist, not a new-feature list.

## Demo readiness

- [ ] Final demo path works on the exact selected presentation deployment. Previous core-journey tests passed, but a complete final team rehearsal is not yet documented.
- [x] Fallback plan exists in the Final Demo Script and Setup Guide.
- [x] Presentation roles are proposed in the Final Demo Script. Final team confirmation remains pending.
- [x] Final evidence links are collected in the Weekly Reports, Final Demo Roadmap, GitHub Issues, and handoff documentation.
- [x] Current codebase area map identifies relevant checks and backup/support paths. Final individual stewardship confirmation remains separate.

### Demo path

Landing Page → Verified Login → Dashboard → Discover Events → Search/Category Filter → Event Details → Empty Search → Restore Listings → Session Refresh → Logout.

**Optional features:** RSVP, Trip Planner, and community enhancements may be shown only if verified on the selected demo build.

**Remaining checks:**
- [ ] Confirm the exact demo deployment URL and commit SHA.
- [ ] Confirm the approved demo account and login fallback.
- [ ] Test the presentation laptop, projector, browser, and network.
- [ ] Complete a full team rehearsal and record the result.
- [ ] Confirm the local backup revision and permitted fallback behavior.

## Project readiness

- [x] README and Setup Guide updated and independently reviewed.
- [x] Final handoff documentation updated with available QA results and limitations. Final approval record remains pending.
- [ ] Blocker bugs are fixed or clearly explained — final candidate-specific issue triage still requires coordinator confirmation.
- [ ] Major bugs are fixed or clearly explained — final dependency, production-provider, and release-risk dispositions remain open.
- [x] No risky new features are being added to the frozen MVP scope.

### Verified progress

- **Google Sign-In:** 6 PASS primary QA and 6 PASS independent QA.
- **Firestore local automation:** 18 PASS, 0 FAIL; accepted for local handoff on November 30.
- **Firestore manual permission-denied UI:** PASS.
- **Search and filtering:** PASS; refresh requirement confirmed.
- **RSVP manual QA:** 12 PASS, 0 FAIL.
- **Event Trip Planner:** PASS within documented limitations.
- **Independent CampusVibes handoff:** 22/22 manual PASS by `jn-oli`.
- **Corrected documentation retest:** 8/8 PASS by `jn-oli`.

### Known limitations

- Firestore manual terminal-error callback and actual Retry-button activation were NOT RUN manually.
- Production-provider failure recovery is not independently verified.
- Google Maps route availability depends on location and provider coverage.
- Final candidate-specific dependency security review remains pending.
- Final MVP approval is still conditional.

## Contribution readiness

- [x] Each student has existing contribution receipts in previous Weekly Reports, Issues, PRs, and handoff documentation.
- [x] Important PRs and Issues are linked in the project documentation.
- [x] AI-use notes are included in the AI Use and Code Ownership Audit.
- [x] A teammate other than the area steward completed independent documentation and application checks. This supports the handoff within the tested scope.

### Individual contribution evidence

| Student | Contribution / Evidence |
|---|---|
| `prachi2061` | MVP coordination, implementation review, authentication fixes, frontend improvements, and release coordination. [Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177) |
| `ujjalpoudel75` | Core QA, Google authentication testing, regression checks, and demo preparation. [Issue #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167) |
| `DevyanaCT` | Firestore QA, RSVP and Trip Planner testing, documentation, independent handoff coordination, and Team 5 cross-team review. [Firestore #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166), [Independent Handoff #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211) |
| `tulseyy8848` | Local setup, backup verification, smoke testing, and independent authentication QA. [Issue #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/118) |

**Remaining confirmation:**
- [ ] Each student verifies their final contribution entry.
- [ ] Confirm final code ownership and backup responsibilities.

## Last hardening tasks

| Task | Owner | Due |
|---|---|---|
| Confirm final deployment URL, exact commit SHA, and demo account | `prachi2061` | Before final team rehearsal |
| Complete final core-journey verification on selected build | `ujjalpoudel75` | Before final team rehearsal |
| Review Firestore production limitations and accepted QA evidence | `prachi2061` / `DevyanaCT` | Before final approval |
| Confirm dependency security findings and record disposition | `prachi2061` | Before final approval |
| Verify local backup revision and presentation-device setup | `tulseyy8848` | Before final team rehearsal |
| Confirm QA documentation, screenshots, and evidence links | `DevyanaCT` | Before final submission |
| Confirm each member's contribution and ownership record | All team members | Before final submission |
| Complete full team rehearsal and record actual duration | All team members | Before final demonstration |
| Record final APPROVE or HOLD decision in Issue #177 | `prachi2061` / Team 4 | Before claiming unconditional release readiness |

## Important Evidence Links

- [CampusVibes Repository](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project)
- [Final MVP Handoff — Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)
- [Firestore QA — Issue #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166)
- [Google Authentication — Issue #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167)
- [Independent CampusVibes Handoff — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Documentation Retest — Issue #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214)
- [RSVP QA — Issue #193](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/193)
- [Trip Planner QA — Issue #197](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197)
- [Peer Test Notes — PR #212](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/212)
- [README Improvement — PR #213](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/213)

## Final Status

**Documentation:** COMPLETED within independent handoff scope.

**Local QA:** COMPLETED within accepted scope.

**Core MVP Testing:** Previous verification completed; final selected-build rehearsal pending.

**Presentation Preparation:** IN PROGRESS.

**Final MVP Approval:** PENDING — Issue #177.

**Conclusion:** CampusVibes has substantial verified functionality, documented contributions, and successful independent handoff evidence. The remaining work is to confirm the final demonstration build, perform the complete team rehearsal, resolve outstanding release limitations, and record the final team approval decision.

**Final Reminder:** Do not introduce unnecessary new features or claim unverified production behavior as PASS.
