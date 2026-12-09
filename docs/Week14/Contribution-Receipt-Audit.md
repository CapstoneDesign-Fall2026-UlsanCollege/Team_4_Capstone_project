# Contribution Receipt Audit

**Team:** Team 4 — CampusVibes
**Week:** 14–16
**Created Date:** December 5, 2026
**Last Updated:** December 8, 2026

Use this to check that each student has visible contribution evidence.
Include roadmap-slice work and area stewardship/handoff evidence where
relevant; apply the existing course criteria rather than creating a separate score.

| Student | Roadmap slice / contribution evidence | Area stewardship / handoff evidence | Week receipts complete? | Missing evidence / concern |
|---|---|---|---|---|
| `DevyanaCT` | Completed Firestore automated QA (18/18 PASS), manual permission-denied verification, search/filter checks, RSVP QA (12/12 PASS), and Trip Planner testing within documented limits. Prepared Setup Guide, Architecture Sketch, QA documentation, Week 14 Weekly Report, Final Demo Script, and final-demo materials. Coordinated CampusVibes independent review by `jn-oli` (22/22 PASS and 8/8 documentation retest PASS). Personally reviewed Team 5 Smart Study Companion (18/18 PASS), with 28 screenshots. Identified Dark Mode contrast defects and implemented a bounded CSS-only correction through PR #221. [Firestore #166](../../issues/166), [RSVP #193](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/193), [Trip Planner #197](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197), [Team 5 Review #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118), [Dark Mode Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220), [Dark Mode PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221) | Prepared and maintained documentation, completed independent local backup verification, coordinated external handoff and documentation retest, and recorded Firestore QA owner acceptance. Maintained frontend UI/theme consistency through a focused two-file CSS correction independently reviewed by `prachi2061` with 8/8 automated browser combinations PASS. [Backup #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/118), [Handoff #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211), [Retest #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214), [Owner Decision](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166#issuecomment-7268808934), [Week 14 Weekly Report](./Weekly-Report.md), [Final Demo Script](./Final-Demo-Script.md), [Independent Review — PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221) | Partial — individual contribution receipts linked; final Week 14–16 verification pending | Final selected-build verification, full team rehearsal, ownership explain-back, and release approval remain pending. Manual Firestore terminal-error and Retry-click checks were NOT RUN. Issue #220 is outside the current frozen MVP demo path. Exact post-merge deployment revision and remaining author regression checks require documentation. |
| `prachi2061` | December 7 Gemini reliability repair: commits `566e54b` and `2149da9`, merged through [PR #223](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/223), with closed [Issue #222](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/222). [Own Week 14 receipt](./evidence/prachi2061/week14-contribution-receipt.md) identifies source revisions, preview/production deployments and expected/actual results. | Backend/frontend failure recovery and verification boundaries documented. [PR #221 approval](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221#pullrequestreview-6224341208) records 8/8 local CSS checks; Devyana remains the CSS implementation author. No human explain-back or new backup acceptance is certified by this entry. | Supporting-fix/review receipt linked; final candidate and team readiness evidence still pending. | Prachi coordinates exact presentation URL/full SHA, a complete same-candidate team rehearsal with actual duration and fallback result, accepted limitations and actual team decisions in [#177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177). Supporting release `058ff6a` does not replace frozen candidate `e5f1888`. |
| `ujjalpoudel75` | **Week 14 — Core Journey QA:** Completed independent manual testing on December 9, 2026, with 9/9 reported PASS and 0 FAIL. Verified Google Sign-In, Dashboard, Discover Events, search, category filtering, Event Details, empty-search handling, session persistence, and logout. [Week 14 QA evidence #138](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/138#issuecomment-7549518101). | **Primary QA and Core Integration:** Responsible for core-journey regression and authentication verification. Previous evidence includes Week 12 Google authentication (6/6 PASS), Week 13 backup switch-over (7/7 PASS), and final-demo readiness checks. [Authentication #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167), [Backup #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/118), [Handoff #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177). | Partial — individual Week 14 QA result recorded; final release checks pending. | Exact tested URL and deployed runtime SHA not verified. Email/password fallback NOT RUN. Browser version and screenshots not recorded. Final full-team rehearsal, source explanation, and release approval remain pending. |
| `tulseyy8848` | **Week 14 — Frozen Candidate Verification and Dependency Security Fix:** Ran `npm ci`, successfully completed the production build on frozen MVP candidate `e5f1888aa4600ac2013d6bda34a55554ba68195f` (Vite 6.4.3; 3,907 modules; large-chunk warning), and completed 118 Playwright smoke tests with 0 failures and 0 skipped in 5.5 minutes. Identified 4 dependency vulnerabilities (3 high, 1 critical) in the frozen candidate. On a separate branch, `fix/week14-dependency-vulnerabilities`, updated vulnerable dependencies through the lockfile and confirmed `npm audit` reported 0 vulnerabilities. The updated production build passed. An initial full smoke run passed 156 tests; a subsequent run reported 155 passed and 1 failed, with the Discover independent-scrolling test failure reproduced in isolation. Final full-suite verification remains pending. Committed and pushed the security-fix changes in commit `77f21c7`. The security-fix branch is separate from the November 18 frozen candidate; its audit result does not mean the frozen candidate's vulnerabilities have been resolved. | **Dependency-security stewardship evidence:** [Security-fix commit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/commit/77f21c7), [Security-fix branch](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/tree/fix/week14-dependency-vulnerabilities), [Updated audit evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/fix/week14-dependency-vulnerabilities/docs/Week14/evidence/tulseyy8848/week14-security-audit.json), [Build evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/fix/week14-dependency-vulnerabilities/docs/Week14/evidence/tulseyy8848/week14-security-build.txt) | Partial — frozen-candidate build, smoke, and audit evidence recorded; separate security-fix branch committed and pushed. Final smoke verification and release checks remain pending. | Frozen candidate still has its original 4 audit findings. Security-fix branch requires successful full smoke verification and review. Local backup/restore, presentation-device verification, assigned-area ownership explain-back, and final team rehearsal remain pending. No final release approval claimed. |

## Week 14 Documentation Receipts — DevyanaCT

| Contribution | Evidence | Status |
|---|---|---|
| Weekly Report preparation | [Week 14 Weekly Report](./Weekly-Report.md) | Document prepared |
| Final Demo Script preparation | [Final Demo Script](./Final-Demo-Script.md) | DRAFT — final rehearsal pending |
| Independent handoff coordination | [Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211) | Documented |
| Independent documentation retest coordination | [Issue #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214) | 8/8 PASS by jn-oli |
| Dark Mode defect identification | [Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220) | Documented |
| Focused Dark Mode CSS correction | [PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221) | MERGED |
| Independent Dark Mode verification | [PR #221 Review](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221) | 8/8 PASS by prachi2061 |
| Post-merge visual evidence | [Issue #220](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/220) | Screenshots attached |

## Bounded Week 15 UI/UX Hardening

### Dark Mode Correction — Issue #220 / PR #221

- **Owner and QA Tester:** @DevyanaCT
- **Independent Reviewer:** @prachi2061
- **Severity:** Minor
- **Scope:** Assistant and Suggest an Event Dark Mode styling.
- **Implementation:** 124 CSS additions and 0 deletions across two existing CSS files.
- **Modified Files:**
  - `frontend/react-app/src/assistant.css`
  - `frontend/react-app/src/suggestions.css`
- **Reviewed Commit:** `cf2604d7a76846f6e7758346af1d362fff3e37ed`
- **Independent Review:** APPROVED.
- **Independent Automated Browser Verification:** 8/8 PASS.
- **Implementation Status:** MERGED.
- **Post-Merge Evidence:** Screenshots attached to Issue #220.

### Scope Classification

Assistant and Suggest an Event are not included in the current
approved core demo path.

This correction is recorded as a bounded Week 15 hardening
contribution and does not expand the frozen MVP scope.

The merged correction does not establish a new runtime PASS
for the November 18 frozen MVP candidate.

If these pages are added to the approved demonstration,
the team must approve the exact updated candidate and
retest both affected pages in Light and Dark Mode.

No additional feature expansion is proposed.

## Receipt Reconciliation

The Final Readiness Checklist indicates that existing
contribution receipts are available for all students.

However, the shared receipt audit does not yet contain
complete roadmap-slice and stewardship links for every student.

Each student must add or confirm their actual contribution
receipts. Missing links must remain explicitly pending
rather than being treated as completed evidence.

Availability of existing receipts does not establish
completion of the final Week 14–16 contribution audit.

## Notes

- `DevyanaCT` has documented QA, documentation, UI/UX hardening,
  cross-team review, and independent handoff contributions
  with linked evidence.

- The CampusVibes 22/22 original review and 8/8 documentation
  retest were performed by external reviewer `jn-oli`,
  not by `DevyanaCT`.

- The Team 5 Smart Study Companion review was personally
  completed by `DevyanaCT`: 18/18 PASS within the documentation
  and live application scope. Local setup (6 checks),
  automated execution, and production RLS verification
  were NOT RUN.

- The 8/8 Dark Mode automated browser results were produced
  by `prachi2061`, not by `DevyanaCT`.

- Dark Mode verification used local demo/sample data.
  Real-account, Gemini-provider, poster-upload, and
  reviewer-publication functionality were not established
  by this review.

- No new Week 14 runtime PASS is claimed for the selected
  November 18 frozen MVP candidate.

- Cross-team testing does not establish completion of the
  Team 4 full rehearsal or final release approval.

- Existing contribution evidence is available, but final
  Week 14–16 receipt completion is not yet established.

- Final release approval remains pending in
  [Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177).

## Remaining Actions

- [x] Link DevyanaCT's existing QA and documentation receipts.
- [x] Link Dark Mode Issue #220 and PR #221.
- [x] Record independent Dark Mode review and 8/8 PASS results.
- [x] Classify Issue #220 as bounded Week 15 hardening.
- [ ] Confirm remaining roadmap-slice receipts for Prachi.
- [ ] Confirm roadmap-slice receipts for Ujjal.
- [ ] Confirm roadmap-slice receipts for Tulasa.
- [ ] Link each student's assigned-area stewardship evidence.
- [ ] Complete author ownership explain-back.
- [ ] Confirm exact selected deployment and SHA.
- [ ] Complete selected-candidate verification.
- [ ] Complete full team rehearsal.
- [ ] Record final APPROVE/HOLD decision.

**Audit Status:** PARTIALLY COMPLETE

**Release Status:** Final approval pending.
