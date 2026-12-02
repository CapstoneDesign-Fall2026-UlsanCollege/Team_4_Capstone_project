
# Week 13 Work Checklist â€” Prove the Handoff

**Class:** Thursday, 2026-11-26
**Homework due:** Wednesday, 2026-12-02, by end of day
**Team:** Team 4 â€” CampusVibes
**Last updated:** December 2, 2026
**Status:** WEEK 13 DOCUMENTATION AND SCOPED QA HANDOFF COMPLETED â€” Final MVP release approval pending

> Keep the final demo promise fixed; improve the written route and let a new reader try it.

## 1. Bring the current project state

- [x] Review the current Final Demo Roadmap and frozen MVP promise.
- [x] Carry forward Week 12 QA results, remaining bugs, risks, and limitations.
- [x] Review README, Setup Guide, Architecture Sketch, and AI Use and Code Ownership Audit.
- [x] Compare the documentation with the demonstrated application behavior.
- [x] Keep new application features outside the frozen MVP scope.

### Progress and evidence

Previously completed QA results:

- Firestore independent automation: **18 PASS, 0 FAIL**.
- Firestore manual permission-denied UI: **PASS**.
- RSVP independent manual QA: **12 PASS, 0 FAIL**.
- Event Trip Planner: **PASS within documented limitations**.
- Google Sign-In targeted retesting: **6 PASS primary QA and 6 PASS independent QA**.

The November 30 Firestore owner decision accepted the 18-case automated evidence for local Emulator/controlled-callback handoff.

The exact November 28 independent review deployment commit remains unrecorded.

### Evidence

- [Project README](../../README.md)
- [Week 13 Setup Guide](./Setup-guide.md)
- [Architecture Sketch](./Architecture-Sketch.md)
- [AI Use and Code Ownership Audit](./Ai-use-audit-ownership.md)
- [Week 12 Weekly Report](../Week12/Weekly-Report.md)
- [Final Demo Roadmap](../Week11/MVP-Freeze-Final-Road%20Map.md)
- [Firestore QA â€” Issue #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166)
- [Authentication QA â€” Issue #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167)
- [Final Handoff â€” Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)

**Meets:** The team can identify the frozen MVP promise and its supporting evidence.

**Exceeds:** The team can explain the remaining limitations and their impact on the demonstration.

---

## 2. Update the reader's route

- [x] Update README with the project purpose, target users, working features, and limitations.
- [x] Prepare the Setup Guide with actual prerequisites and ordered instructions.
- [x] Include live application access and local development instructions.
- [x] Include expected results and verification commands.
- [x] Link the Architecture Sketch.
- [x] Link the current AI Use and Code Ownership Audit.
- [x] Document implementation boundaries, dependencies, and backup support contacts.
- [x] Review screenshot evidence for sensitive information.

### Documentation work

The original Week 13 Setup Guide was prepared by `DevyanaCT` and included:

- Software and account requirements.
- Live application access instructions.
- Local development and testing commands.
- Manual and automated verification instructions.
- Source code boundaries and dependencies.
- Known limitations and fallback procedures.
- Shared support contacts.

Following independent reviewer feedback, a Team 4 teammate improved the Setup Guide and submitted a documentation improvement pull request.

**Setup Guide improvement PR:** Submitted; exact PR link and merge status require confirmation.

### Evidence

- [README](../../README.md)
- [Setup Guide](./Setup-guide.md)
- [Architecture Sketch](./Architecture-Sketch.md)
- [Ownership Audit](./Ai-use-audit-ownership.md)
- [Independent Handoff â€” Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)

**Meets:** A new reader can find the application's purpose and starting point.

**Exceeds:** The documentation explains relevant dependencies, troubleshooting, and backup support.

---

## 3. Confirm the final feature list

- [x] Compare the final feature list with the MVP roadmap.
- [x] Review completed Week 12 verification.
- [x] Identify which features are ready, limited, or unverified.
- [x] Keep stretch features separate from the frozen core demonstration.
- [x] Document expected fallbacks and outstanding limitations.

### Feature verification summary

| Feature | Status | Evidence |
|---|---|---|
| Guest event discovery | PASS within tested scope | Issue #211 |
| Event search and filtering | PASS within tested scope | Issues #166 and #211 |
| Event details | PASS within tested scope | Issue #211 |
| Email account registration | Reported PASS | Issue #211 |
| Authenticated student access | Reported PASS | Issue #211 |
| Google Sign-In | Targeted retest PASS | Issues #167 and #177 |
| Dashboard | Reported PASS | Issue #211 |
| Saved events | Reported PASS | Issue #211 |
| RSVP planning and cancellation | PASS within tested scope | Issues #193 and #211 |
| Session persistence | Reported PASS | Issue #211 |
| Logout | Reported PASS | Issue #211 |
| Event Trip Planner | PASS with limitations | Issue #197 |
| Firestore automated recovery | 18 PASS, 0 FAIL â€” local scope | Issue #166 |
| Production Firestore failure verification | Separate acceptance required | Issue #177 |
| Independent local setup by external reviewer | NOT RUN | Issue #211 |
| Automated testing by external reviewer | NOT RUN | Issue #211 |

**Important:** These results do not establish unconditional MVP approval.

---

## 4. Prepare a fair handoff trial

- [x] Select an independent documentation and live application testing route.
- [x] Invite an external student reviewer.
- [x] Provide normal application access and written instructions.
- [x] Avoid coaching the reviewer during testing.
- [x] Use a reviewer outside the CampusVibes team.
- [x] Record observations and completed checks.
- [x] Separate tested behavior from unexecuted verification.

### Independent reviewer information

**Reviewer:** Oli J.N. Taj (`jn-oli`)
**Team:** Team 5
**Project reviewed:** CampusVibes â€” Team 4
**Date:** November 28, 2026
**OS:** Windows 11
**Browser:** Google Chrome
**Environment:** Live deployment
**URL:** https://campusvibe-theta.vercel.app/

### Handoff route

README â†’ Setup Guide â†’ Live Application â†’ Guest Demo â†’ Event Discovery â†’ Registration â†’ Dashboard â†’ Saved Events â†’ RSVP â†’ Session Persistence â†’ Logout.

The reviewer also located the Architecture Sketch, code ownership map, source code areas, testing commands, and backup support contacts.

### Original independent testing results

| Verification area | PASS | FAIL |
|---|---:|---:|
| Documentation and Setup | 3 | 0 |
| Guest Core Journey | 4 | 0 |
| Architecture and Code Ownership | 5 | 0 |
| Authenticated Student Journey | 10 | 0 |
| **Total** | **22** | **0** |

**Result:** 22/22 manual PASS â€” November 28, 2026.

**Tester:** `jn-oli` â€” external reviewer.

**Testing boundary:** Live application and documentation only. Local installation, automated test execution, and complete production Firestore security verification were not performed.

### Evidence

- [Independent Handoff Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Documentation and Guest Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7223314214)
- [Authenticated Student Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7224085540)

**Meets:** An outside reviewer completed the chosen handoff route.

**Exceeds:** The reviewer followed the route independently and located relevant technical documentation.

---

## 5. Record what happened

- [x] Complete the Peer Test Notes.
- [x] Record the testing date, environment, and application route.
- [x] Document all reported PASS/FAIL results.
- [x] Capture and upload available screenshots.
- [x] Record documentation improvement opportunities.
- [x] Submit Peer Test Notes through an independent fork and branch.
- [x] Review and approve the documentation pull request.
- [x] Merge Peer Test Notes into CampusVibes.

### Independent GitHub contribution

**Reviewer:** `jn-oli`
**Branch:** `docs/week13-peer-test-jn-oli`
**Pull request:** #212
**Reviewer:** `DevyanaCT`
**Approver / merger:** `prachi2061`
**PR scope:** Documentation only
**PR status:** MERGED

### Observed results

- Guest mode displayed nine sample events.
- Authenticated mode displayed 24 events, including 15 published and nine sample events.
- Search, filtering, saved events, RSVP, session persistence, and logout were reported successful.
- Documentation source locations, architecture, ownership map, verification commands, and contacts were found.
- Improvements were recommended for guest/authenticated event explanations, date filters, and empty search behavior.

### Limitations

- Exact November 28 deployed SHA was not recorded.
- Independent local setup was NOT RUN.
- Automated tests were NOT RUN by the external reviewer.
- Complete production Firestore integration and security verification were outside the trial scope.

### Evidence

- [Peer Test Notes](./Peer-Test-Notes.md)
- [Independent Reviewer Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Merged Peer Test Notes PR #212](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/212)

---

## 6. Update the plan from the trial

- [x] Identify documentation gaps.
- [x] Improve Setup Guide instructions based on feedback.
- [x] Submit documentation improvement PR.
- [x] Record the improvement submission.
- [x] Independently retest corrected documentation.
- [x] Review demo risks and fallbacks.
- [x] Update the shared Weekly Report with supporting evidence.
- [x] Record remaining QA limitations.

### Documentation improvement results

Independent feedback identified improvements concerning:

- Sample versus published event listings.
- Date filtering and empty search results.
- Live application versus local development verification.
- Architecture and code ownership references.
- Testing commands and handoff instructions.

The Setup Guide was improved by a Team 4 teammate.

### November 30 â€” Independent documentation retest

**Reviewer:** `jn-oli`
**Result:** 8/8 PASS, 0 FAIL
**Assistance required:** None
**Remaining documentation concerns:** None reported

The corrected instructions were independently retested. This result is separate from the original November 28 manual handoff result of 22/22 PASS.

**Evidence:** [Documentation Retest â€” Issue #214](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214)

### Risk and fallback review

| Risk / limitation | Owner | Next action / boundary |
|---|---|---|
| Production Firestore verification | Backend owner / QA team | Final accepted limitations and release decision in #177 |
| Search/category refresh behavior | `prachi2061` / QA | Requirement confirmed November 30; search clears and category restores saved sign-up interest or All |
| Manual Firestore terminal-error/Retry checks | `DevyanaCT` / `prachi2061` | NOT RUN manually; local automated evidence accepted |
| Event Trip Planner route limitations | Frontend owner / QA | Preserve provider and UI limitations |
| Corrected Setup Guide | `jn-oli` / Team 4 | Retested November 30, 8/8 PASS |
| Exact deployed revision | Deployment owner | Identify SHA if available |
| Setup Guide improvement PR merge status | Documentation PR author | Confirm using exact PR link |
| Final MVP approval | Team coordinator | Separate decision in Issue #177 |

### Evidence

- [Updated Setup Guide](./Setup-guide.md)
- [Peer Test Notes](./Peer-Test-Notes.md)
- [Week 13 Weekly Report](./Weekly-Report.md)
- [Final Demo Roadmap](../Week11/MVP-Freeze-Final-Road%20Map.md)

---

## 7. November 30 â€” Firestore QA Owner Decision and Handoff

**Tester:** `DevyanaCT`
**Decision owner:** `prachi2061`
**Status:** LOCAL QA HANDOFF COMPLETE â€” Final release acceptance pending

- [x] Completed independent local Firestore automation â€” **18 PASS, 0 FAIL**.
- [x] Verified the manual permission-denied error UI.
- [x] Confirmed the Retry control was visible.
- [x] Confirmed sample event listings remained accessible.
- [x] Restored original local Firestore rules â€” HTTP 200.
- [x] Observed normal Discover recovery.
- [x] Verified search and category filtering.
- [x] Received confirmation of search/filter refresh requirements.
- [x] Received owner acceptance of automated tests for local QA handoff.
- [ ] Manual terminal-error callback â€” NOT RUN.
- [ ] Actual manual Retry-button activation â€” NOT RUN.
- [ ] Production-provider failure acceptance â€” separate in #177.
- [ ] Final release approval â€” pending.

### Confirmed search/filter behavior

- Search clears after browser refresh.
- Category returns to the browser's saved sign-up category, otherwise All.
- The behavior matches the approved November 24 requirement.

### Owner decision

On November 30, the implementation owner accepted the existing 18-case automated Firestore evidence for the isolated local Emulator/controlled-callback handoff scope.

Additional duplicate manual testing is not required for that bounded handoff.

**Important:** The separate manual terminal-error and Retry-click checks remain NOT RUN and must not be described as manually passed.

### Evidence

- [Firestore QA â€” Issue #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166)
- [November 30 Owner Decision](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166#issuecomment-7268808934)
- [Firestore Follow-Up â€” Issue #206](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/206#issuecomment-7268816421)
- [Automated QA Evidence â€” 18 PASS](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166#issuecomment-7003471002)

---

## 8. December 2 â€” Independent Cross-Team Review (Team 5)

**Reviewer:** `DevyanaCT` â€” Team 4
**Reviewed Project:** Smart Study Companion â€” Team 5
**Date:** December 2, 2026
**Environment:** Windows 11 / Google Chrome
**Scope:** Documentation and live application review
**Status:** COMPLETED â€” 18/18 PASS within selected scope

### Documentation review

- [x] README and project instructions.
- [x] Setup Guide and Reviewer Guide.
- [x] Architecture and data flow documentation.
- [x] AI Use and Code Ownership Audit.
- [x] Testing commands and application routes.
- [x] Code ownership and support contacts.
- [x] Known limitations.

**Result:** 7/7 PASS.

### Live application review

- [x] Registration and login.
- [x] Academic onboarding and subject selection.
- [x] Dashboard navigation.
- [x] Study task creation, editing, completion, and deletion.
- [x] Analytics and task completion updates.
- [x] Quiz Practice and results.
- [x] Session persistence after refresh.
- [x] Light/dark theme.
- [x] Simulated mobile responsiveness.
- [x] Logout.
- [x] Additional selected application navigation and state checks.

**Result:** 11/11 PASS.

### Evidence

- [x] Captured 28 screenshots.
- [x] Submitted independent Peer Test Notes.
- [x] Completed the selected review without Team 5 assistance.

### Testing boundaries

- [ ] Local setup verification â€” 6 NOT RUN.
- [ ] Automated test execution â€” NOT RUN.
- [ ] Production Supabase database/RLS verification â€” NOT RUN.
- [ ] Exact deployed revision verification â€” NOT RUN.

### Results summary

| Verification area | PASS | FAIL | NOT RUN |
|---|---:|---:|---:|
| Documentation review | 7 | 0 | 0 |
| Live application verification | 11 | 0 | 0 |
| Local setup | 0 | 0 | 6 |
| **Total** | **18** | **0** | **6** |

**Final result:** PASS â€” Independent documentation and live application review completed within the selected scope.

**Important:** This review was personally completed by `DevyanaCT`. It is separate from `jn-oli`'s review of CampusVibes.

It does not establish local development readiness, production RLS security, or unconditional approval.

**Evidence:**
- [Team 5 Independent Review â€” Issue #118](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team-5-Capstone-Design/issues/118)

---

## Before you leave

- [x] The final feature list was compared with available roadmap and QA evidence.
- [x] The independent CampusVibes handoff trial was completed.
- [x] Peer Test Notes were recorded.
- [x] Manual results and screenshots were linked.
- [x] Independent reviewer fork and branch were used.
- [x] Peer Test Notes PR #212 was merged.
- [x] Setup Guide improvements were completed.
- [x] Setup Guide improvement PR was submitted.
- [x] Corrected documentation retest completed â€” 8/8 PASS.
- [x] Firestore local QA handoff accepted November 30.
- [x] Search/filter refresh requirement confirmed.
- [x] Independent Team 5 cross-team review completed â€” 18/18 PASS.
- [x] Remaining testing limitations documented.
- [ ] Confirm the Setup Guide improvement PR's merge status from its exact URL.
- [ ] Confirm all team members' Week 13 contribution entries.
- [ ] Confirm documentation-fix homework submission evidence before the deadline.
- [ ] Final whole-MVP approval â€” separate in Issue #177.

---

## Week 13 Completion Summary

| Deliverable | Status |
|---|---|
| README review | COMPLETED |
| Original Setup Guide | COMPLETED |
| Architecture Sketch | AVAILABLE |
| AI Use and Code Ownership Audit | AVAILABLE |
| CampusVibes independent handoff | COMPLETED |
| Original independent manual review | 22/22 PASS â€” `jn-oli` |
| Independent Peer Test Notes | COMPLETED |
| Peer Test Notes PR #212 | MERGED |
| Setup Guide improvements | COMPLETED |
| Setup Guide improvement PR | SUBMITTED â€” Merge confirmation pending |
| Corrected documentation retest | 8/8 PASS â€” `jn-oli` |
| Firestore local automated QA | 18/18 PASS â€” Accepted for local handoff |
| Manual Firestore terminal-error and Retry-click tests | NOT RUN |
| Search/filter refresh requirement | CONFIRMED |
| RSVP manual QA | 12/12 PASS |
| Event Trip Planner QA | PASS within tested scope |
| Team 5 cross-team review by `DevyanaCT` | 7/7 documentation PASS; 11/11 live PASS |
| Team 5 local setup checks | 6 NOT RUN |
| Team 5 automated and production RLS checks | NOT RUN |
| Final MVP approval | PENDING â€” Issue #177 |

---

## Independent Handoff Evidence Summary

Team 4 completed the Week 13 independent CampusVibes handoff with Team 5 reviewer Oli J.N. Taj (`jn-oli`).

On November 28, the reviewer reported **22/22 manual PASS**. After documentation improvements, the same reviewer completed an independent corrected-documentation retest on November 30, reporting **8/8 PASS, 0 FAIL**, with no assistance required.

Peer Test Notes were submitted through an independent fork and branch. PR #212 was reviewed by `DevyanaCT` and merged by `prachi2061`.

The November 30 Firestore owner decision accepted the 18-case automated QA result for the bounded local Emulator handoff, while the separate manual terminal-error and Retry-click cases remained NOT RUN.

On December 2, `DevyanaCT` personally reviewed Team 5's Smart Study Companion, completing **7/7 documentation PASS** and **11/11 live application PASS**, with 28 screenshots. Local setup, automated testing, and production RLS verification were not performed.

These activities support the Week 13 documentation and independent handoff requirements but do not establish unconditional MVP approval.

---

**Team:** Team 4 â€” CampusVibes
**External CampusVibes Reviewer:** `jn-oli` â€” Team 5
**Original Setup Guide Author:** `DevyanaCT`
**Original Handoff Date:** November 28, 2026
**Documentation Retest Date:** November 30, 2026
**Cross-Team Review Date:** December 2, 2026
**Last Updated:** December 2, 2026
**CampusVibes Handoff:** 22/22 PASS
**Corrected Documentation Retest:** 8/8 PASS
**Team 5 Independent Review:** 18/18 PASS within selected scope
**Firestore QA:** LOCAL HANDOFF ACCEPTED
**Final MVP Status:** CONDITIONALLY APPROVED â€” Final release decision pending in #177
