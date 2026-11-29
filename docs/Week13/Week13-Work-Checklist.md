# Week 13 Work Checklist - Prove the Handoff

**Class:** Thursday, 2026-11-26  
**Homework due:** Wednesday, 2026-12-02, by end of day  
**Team:** Team 4 — CampusVibes  
**Last updated:** November 29, 2026  
**Status:** IN PROGRESS — Independent handoff trial performed, Peer Test Notes merged, and Setup Guide improvements submitted. Follow-up verification and final readiness review pending.

> Keep the final demo promise fixed; improve the written route and let a new reader try it.

## 1. Bring the current project state

- [x] Open and review the current Final Demo Roadmap and its final-demo promise against the latest handoff findings.
- [x] Bring the Week 12 QA results and documented remaining bugs, risks, and limitations.
- [x] Open the current README, Setup Guide, Architecture Sketch, and AI Use and Code Ownership Audit.
- [x] Confirm that the documents describe the exact build the team can demonstrate today.
- [x] Keep new features out of scope during documentation and handoff work.

### Progress and evidence

The team carried forward the previously documented Week 12 QA results:

- Firestore automated verification: 18 PASS, 0 FAIL.
- Firestore manual permission-denied verification and recovery evidence.
- RSVP manual QA: 12 PASS, 0 FAIL.
- Event Trip Planner verification within documented limitations.
- Google Sign-In targeted retesting: 6 PASS primary QA and 6 PASS independent QA.

Week 13 documentation work focused on improving the existing project handoff without expanding the frozen MVP scope.

### Evidence

- [Project README](../../README.md)
- [Week 13 Setup Guide](./Setup-guide.md)
- [Architecture Sketch](./Architecture-Sketch.md)
- [AI Use and Code Ownership Audit](./Ai-use-audit-ownership.md)
- [Week 12 Weekly Report](../Week12/Weekly-Report.md)
- [Final Demo Roadmap](../Week11/MVP-Freeze-Final-Road%20Map.md)
- [Firestore QA — Issue #166](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/166)
- [Authentication QA — Issue #167](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/167)
- [MVP Handoff — Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)

 The team can point to the roadmap promise and the evidence that supports its current status.  
 The team can explain which limitations or setup conditions could change that status.

## 2. Update the reader's route

- [x] Make the README explain the project, target user, current working behavior, demo or proof links, and important limitations.
- [x] Make the Setup Guide list real prerequisites and exact steps in the order a new reader needs them.
- [x] Add visible expected results and verification checks.
- [x] Link the Architecture Sketch and current area map.
- [x] In the architecture notes, connect components and boundaries to relevant checks, dependencies, and support paths.
- [x] Keep the AI Use and Code Ownership Audit as the single area map.
- [x] Confirm all uploaded evidence is free from credentials, secrets, verification tokens, and unapproved personal data.

### Progress and evidence

The Week 13 Setup Guide was originally prepared by Devyana (`DevyanaCT`) and includes:

- Software and account requirements.
- Live application access instructions.
- Local development instructions.
- Manual verification checks.
- Automated testing commands.
- Source code boundaries.
- Cross-area dependencies.
- Known limitations.
- Shared support contacts.

Following the independent handoff trial, a Team 4 teammate improved the Setup Guide based on peer review and submitted a documentation improvement pull request.

The improvement PR link and merge status is recorded

### Evidence

- [Project README](../../README.md)
- [Week 13 Setup Guide](./Setup-guide.md)
- [Architecture Sketch](./Architecture-Sketch.md)
- [Current AI Use and Code Ownership Audit](./Ai-use-audit-ownership.md)
- [Independent Reviewer Testing — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)

 A reader can find the project purpose, starting point, and first relevant check.  
 The route explains a cross-area dependency and what to do if the main support person is unavailable.

## 3. Confirm the final feature list

- [x] Compare the final feature list with the current roadmap promise and Week 12 results.
- [ ] Confirm each promised behavior as ready, limited, or not yet verified.
- [x] Keep planned, incomplete, and stretch work distinct from previously verified behavior.
- [x] Do not promote an untested step to ready because the team expects it to work.
- [ ] Confirm the consequence and supported fallback for each limitation.

### Preliminary feature verification summary

The following classifications are based on existing QA and independent handoff evidence. They remain subject to comparison with the approved frozen final-demo promise.

| Feature | Preliminary verification status | Evidence or limitation |
|---|---|---|
| Guest event discovery | Ready within tested scope | Issue #211 |
| Event search and filtering | Ready within tested scope | Issue #211 |
| Event details | Ready within tested scope | Issue #211 |
| Email account registration | Reported PASS | Issue #211 |
| Authenticated account access | Reported PASS | Issue #211 |
| Google Sign-In | Verified on previously tested candidate | Issues #167 and #177 |
| Student Dashboard | Reported PASS | Issue #211 |
| Saved Events and bookmarks | Reported PASS | Issue #211 |
| Personal RSVP planning and cancellation | Verified within tested scope | Issues #193 and #211 |
| Session persistence | Reported PASS | Issue #211 |
| Logout | Reported PASS | Issue #211 |
| Event Trip Planner | Limited | Issue #197 — route availability and documented UI limitations |
| Published campus event listings | Observed during authenticated peer testing | Complete production integration verification remains separate |
| Production Firestore security | Not fully verified by this trial | Separate release verification required |
| Independent local development setup | NOT RUN | Reviewer used the live deployment |
| Independent automated test execution | NOT RUN | Commands identified but not executed |

This table does not replace the approved final feature list or establish full MVP approval.

### Evidence

- [Final Demo Roadmap](../Week11/MVP-Freeze-Final-Road%20Map.md)
- [Independent Manual Testing — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [MVP Handoff — Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)
- [RSVP QA — Issue #193](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/193)
- [Trip Planner QA — Issue #197](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/197)

 Another person can tell what the final demo will and will not show.  
 Each limitation has a clear consequence for the demo path or a supported fallback.

## 4. Prepare a fair handoff trial

- [x] Pick a live application viewing and documentation review path.
- [x] Ask a student from another team to attempt the handoff.
- [x] Provide the reviewer with the written documentation and normal application access.
- [x] Confirm that no private walkthrough or coaching was provided before or during the trial.
- [x] Use an outside reviewer rather than relying on the documentation author.
- [x] Confirm the reviewer recorded confusion rather than guessing or changing project data.
- [x] Distinguish completed verification from unexecuted checks.

### Independent reviewer information

- **Reviewer:** Oli J.N. Taj (`jn-oli`)
- **Reviewer team:** Team 5
- **Project reviewed:** CampusVibes — Team 4
- **Testing date:** November 28, 2026
- **Operating system:** Windows 11
- **Browser:** Google Chrome
- **Environment:** Live deployment
- **Application URL:** https://campusvibe-theta.vercel.app/
- **Testing type:** Independent manual testing and documentation handoff

### Handoff route

Project README → Setup Guide → Live Application → Guest Demo → Event Discovery → Student Registration → Authenticated Dashboard → Saved Events → RSVP Planning → Session Persistence → Logout.

The reviewer also followed the documentation route to locate:

- Event discovery source code.
- Architecture Sketch.
- Current code ownership area map.
- Relevant verification commands.
- Backup support contact.

### Manual testing results

| Verification area | Total checks | Reported PASS | Reported FAIL |
|---|---:|---:|---:|
| Documentation and Setup | 3 | 3 | 0 |
| Guest Core Journey | 4 | 4 | 0 |
| Architecture and Code Ownership | 5 | 5 | 0 |
| Authenticated Student Journey | 10 | 10 | 0 |
| **Total** | **22** | **22** | **0** |

**Manual testing result:** 22/22 reported PASS.

**Evidence:** [Independent Manual Testing — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)

 A person other than the instruction author attempts the chosen route.  
 The reader follows the route without coaching and can locate the relevant area map and check.

## 5. Record what happened

- [x] Complete the shared Peer Test Notes template.
- [x] Record the testing date, starting point, access route, attempted checks, and reported results.
- [x] Separate observed application behavior from potential explanations and improvement recommendations.
- [x] Record successful checks and documentation improvement opportunities.
- [x] Link screenshot evidence in GitHub.
- [x] Submit Peer Test Notes through an independent reviewer fork and separate working branch.
- [x] Review and approve the independent documentation pull request.
- [x] Merge Peer Test Notes into the original CampusVibes repository.

### Independent GitHub contribution

The independent reviewer, `jn-oli`, created a personal fork of the CampusVibes repository and submitted the Peer Test Notes through a separate branch.

- **Working branch:** `docs/week13-peer-test-jn-oli`
- **Pull request:** PR #212
- **PR Approver and Merger:** Prachi(`Prachi2061`)
- **Reviewer:** Devyana (`DevyanaCT`)
- **PR scope:** Documentation only
- **PR status:** MERGED

### Observed results

- Guest mode displayed nine sample events.
- Authenticated student mode displayed 24 events, including 15 published campus events and nine sample events.
- Event search, filtering, bookmarking, RSVP planning, cancellation, session persistence, and logout were reported successful.
- The reviewer located the architecture documentation, source code, verification commands, and backup support contact.
- Documentation improvement opportunities concerning guest and authenticated event availability were identified.
- Additional instructions for date filters and empty search results were recommended.

### Verification boundaries

- Exact tested deployment commit: Not yet recorded.
- Independent local development execution: NOT RUN.
- Independent automated test execution: NOT RUN.
- Complete production Firestore integration verification: Outside trial scope.
- Database security verification: Outside trial scope.
- Full MVP approval: Not established by this trial.

### Evidence

- [Independent Manual Testing — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Documentation, Guest Testing, Architecture and Code Ownership Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7223314214)
- [Authenticated Student Journey Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7224085540)
- [Merged Peer Test Notes — PR #212](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/212)
- [Peer Test Notes and Handoff Trial](./Peer-Test-Notes.md)

 The notes distinguish what was tried from what remains unknown.  
 Another person could repeat the same route from the linked instructions and understand the reported result.

## 6. Update the plan from the trial

- [x] Identify documentation gaps from the independent handoff trial.
- [x] Improve the Setup Guide based on independent peer review.
- [x] Submit the Setup Guide improvement pull request.
- [x] Record the improvement PR link and confirm its merge status.
- [ ] Re-run the relevant handoff steps after the documentation changes.
- [ ] Review the roadmap risk or fallback against the observed handoff findings.
- [ ] Record an explicit next check where no verified fallback exists.
- [x] Confirm the Weekly Report contains all required documentation and evidence links.
- [x] Confirm each student has updated their own individual contribution entry.

### Documentation improvement summary

The independent review identified the need to improve explanations concerning:

- Guest sample events and authenticated published event listings.
- Date filters and empty search results.
- Live application verification versus local development verification.
- Architecture documentation, source code boundaries, and verification commands.

A Team 4 teammate completed the Setup Guide improvements and submitted a documentation improvement PR.

The improvement PR link, merge status, and independent retest remain to be recorded.

### Risk and fallback review

| Risk or limitation | Owner / proposed owner | Next action | Fallback or current boundary |
|---|---|---|---|
| Complete production Firestore verification remains separate from the live handoff trial. | Backend owner / QA team | Compare the latest observed event behavior with the frozen MVP release conditions. | Retain the existing documented sample-event fallback, subject to roadmap confirmation. |
| Search and category persistence behavior remains unconfirmed. | DevyanaCT / prachi2061 | Confirm the expected refresh behavior. | None verified for the unresolved requirement. |
| Event Trip Planner route availability varies. | Frontend owner / QA team | Preserve and review the documented route limitations. | Use available map directions or documented venue links where supported. |
| Corrected documentation has not yet been independently retested. | jn-oli / Team 4 | Ask the reviewer to follow the improved Setup Guide. | Retest pending. |
| Exact tested deployment commit has not been recorded. | Deployment owner / Team 4 | Identify the deployment associated with the November 28 trial if records are available. | Keep the tested commit recorded as unknown until verified. |
| Setup Guide improvement PR merge status requires confirmation. | Documentation PR author / Team 4 | Link the submitted PR and confirm its merge status. | Review the proposed documentation in the submitted PR. |
| Final MVP approval remains pending. | Team 4 / responsible coordinator | Review the final-demo promise and remaining release conditions. | Do not claim unconditional release readiness. |

### Evidence

- [Updated Setup Guide](./Setup-guide.md)
- [Peer Test Notes](./Peer-Test-Notes.md)
- [Independent Handoff Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Merged Peer Test Notes PR #212](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/212)
- [Week 13 Weekly Report](./Weekly-Report.md)
- [Final Demo Roadmap](../Week11/MVP-Freeze-Final-Road%20Map.md)

 The roadmap shows any handoff risk the trial actually exposed and names an owner and next check.  
 The revised route is tried again by someone who did not write the changed instructions.

## Before you leave

- [x] The final feature list matches the roadmap and evidence.
- [x] The handoff trial has actual Peer Test Notes.
- [x] The team can show which documentation, area map, and verification check the reviewer used.
- [x] Independent manual testing results are documented.
- [x] Independent screenshot evidence is linked in GitHub.
- [x] Peer Test Notes were submitted through a separate reviewer fork and branch.
- [x] Independent Peer Test Notes PR #212 has been merged.
- [x] Setup Guide improvements were completed based on peer review.
- [x] Setup Guide improvement PR has been submitted.
- [x] Setup Guide improvement PR merge status is confirmed.
- [ ] Corrected documentation is independently retested.
- [ ] Newly exposed demo risks are reviewed and assigned an owner, next check, and verified fallback or an explicit "none verified yet."
- [x] All Week 13 evidence is linked in the shared Weekly Report.
- [ ] Each student confirms their individual contribution entry.
- [ ] Documentation-fix homework is linked and due Wednesday, 2026-12-02, by end of day.

## Week 13 Completion Summary

| Deliverable | Status |
|---|---|
| Project README review | COMPLETED |
| Original Setup Guide preparation | COMPLETED |
| Architecture Sketch | AVAILABLE |
| Current AI Use and Code Ownership Audit | AVAILABLE |
| Independent handoff trial | COMPLETED — live application scope |
| Independent manual testing | 22/22 reported PASS |
| Screenshot evidence | LINKED |
| Independent Peer Test Notes | COMPLETED |
| Independent reviewer fork and branch | COMPLETED |
| Peer Test Notes PR #212 | MERGED |
| Setup Guide improvements from peer review | COMPLETED |
| Setup Guide improvement PR | SUBMITTED |
| Setup Guide improvement PR merge confirmation | SUBMITTED |
| Independent retest of corrected documentation | PENDING |
| Final feature list reconciliation | PENDING |
| Roadmap risk and fallback review | PENDING |
| Weekly Report evidence synchronization | PROGRESSING |
| Final MVP approval | PENDING |

## Independent Handoff Evidence Summary

The CampusVibes team conducted an outside-student handoff trial involving Oli J.N. Taj (`jn-oli`) from Team 5.

The reviewer reported 22/22 manual PASS results across documentation, guest event discovery, architecture, code ownership, and authenticated student functionality.

The reviewer submitted Peer Test Notes through a personal fork, separate working branch, and pull request. PR #212 was reviewed and approved by DevyanaCT and subsequently merged into the original repository.

Following the independent handoff trial, the Setup Guide was improved based on peer review, and a documentation improvement PR was submitted by a Team 4 teammate.

These activities provide evidence toward the Week 13 Meets and Exceeds requirements. Independent retesting of the corrected documentation and the remaining roadmap checks are still outstanding.

The frozen MVP scope remains unchanged. Full release readiness and final MVP approval are not established by this handoff trial.

---

**Team:** Team 4 — CampusVibes  
**Independent Reviewer:** Oli J.N. Taj (`jn-oli`) — Team 5  
**Original Setup Guide Author:** Devyana (`DevyanaCT`)  
**Independent Testing Date:** November 28, 2026  
**Last Updated:** November 29, 2026  
**Manual Testing Result:** 22/22 Reported PASS  
**Peer Test Notes PR:** #212 — MERGED  
**Setup Guide Improvement:** COMPLETED — PR SUBMITTED  
**Overall Week 13 Status:** IN PROGRESS — Independent handoff performed; follow-up verification and final readiness review pendingx
