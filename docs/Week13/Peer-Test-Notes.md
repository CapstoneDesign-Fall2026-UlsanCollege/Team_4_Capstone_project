# Peer Test Notes and Handoff Trial

**Testing person or team:** Oli J.N. Taj (`jn-oli`) — Team 5<br>
**Project tested:** CampusVibes — Team 4<br>
**Date:** November 28, 2026<br>
**Course:** Capstone Design — Fall 2026<br>
**Week:** 13 — Documentation, Setup, and Handoff Proof<br>
**Operating System:** Windows 11<br>
**Browser:** Google Chrome<br>
**Testing Environment:** Live deployment

**Documentation maintenance — November 28, `prachi2061`:** Linked the reviewer's final confirmation and completed README follow-up, and reconciled the pending items below. Email/verification screenshot embeds containing private details were removed from the linked public evidence. The original 22 reported manual results remain attributed to `jn-oli`; no new test or altered screenshot is supplied by this update.

## What we tried

1. Reviewed the Project README and Week 13 Setup Guide to understand the project purpose, features, requirements, and access instructions.

2. Accessed the live CampusVibes application using the documented instructions and tested the guest demonstration without creating an account.

3. Verified guest event discovery, event search, category filtering, no-results handling, and event details.

4. Registered a student test account, received the verification email, and successfully accessed the authenticated application.

5. Verified the authenticated Dashboard, navigation, event discovery, bookmarking, Saved Events, RSVP planning, RSVP cancellation, session persistence, and logout.

6. Located the event discovery source code, Architecture Sketch, AI Use and Code Ownership Audit, and relevant testing commands.

7. Identified a backup support contact to confirm that project handoff does not depend on a single area steward.

8. Compared the event listings available in guest mode and authenticated student mode.

## Area map and handoff

- **Area(s) / boundary we followed:**
  - Frontend authentication and navigation.
  - Dashboard and event discovery.
  - Sample event catalog.
  - Firebase Authentication and Firestore.
  - Personal planning and RSVP.
  - Backend API and external service boundaries.
  - Quality assurance and verification documentation.

- **Current area map link:**
  - [AI Use and Code Ownership Audit](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/95322c49ce1497b9656a317a1c53c54e2f97d28e/docs/Week13/Ai-use-audit-ownership.md)
  - [Week 13 Architecture Sketch](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week13/Architecture-Sketch.md)
  - [Project README](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/README.md)

- **Did we locate the check without relying on the steward? What was unclear?**

  The reviewer located the documented testing commands in the README and identified `npm run test:smoke` as the appropriate desktop and mobile browser verification command.

  The reviewer also located the event discovery source code at `frontend/discover.js` and identified `ujjalpoudel75` as a backup contact for frontend authentication and navigation.

  The existing documentation provided the necessary code locations and verification instructions.

  The difference between guest sample event listings and authenticated published event listings could be explained more clearly in the documentation.

  The testing command was identified but was not executed during this live application trial.

- **Cross-area dependency or handoff we observed:**

  The reviewer identified the following connections between application areas:

  | Area | Cross-area dependency |
  |---|---|
  | Frontend | React and Vite provide the application interface. |
  | Event discovery | Connects event search, filtering, and event details to available event data. |
  | Sample event catalog | `frontend/events.json` provides sample event listings. |
  | Authentication | Firebase Authentication manages account registration and authenticated access. |
  | Database | Cloud Firestore supports account information and shared application data according to the documented architecture. |
  | Backend | Vercel API handlers support server-side integrations. |
  | External services | Google Maps, Gemini, and Cloudinary provide additional application capabilities. |
  | Quality assurance | Browser smoke tests and feature-specific checks support verification. |

  During the trial, guest mode displayed nine sample events, while authenticated mode displayed 24 events, including 15 published campus events and nine sample events.

  This observation demonstrates a visible difference between guest and authenticated event discovery during the tested session.

  It does not independently establish complete Firestore integration or database security verification.

## What worked

### Documentation and setup

- The README provided understandable information about the project purpose and main features.
- The Week 13 Setup Guide provided instructions for accessing the live application.
- The live application was successfully accessible.
- Relevant source code locations and verification commands were documented.
- The Architecture Sketch was located and reviewed.
- The AI Use and Code Ownership Audit was accessible.
- A backup support contact was identified.

### Guest core journey

- Guest mode was accessible without registration.
- Searching for Jazz returned a matching sample event.
- Event category and listing filters could be applied.
- An appropriate no-results message was displayed when no matching events were available.
- Event details displayed the event title, category, date, time, venue, and map control.

### Authenticated student journey

- Student account registration and email verification were reported successful.
- Authenticated account access worked.
- The personalized student Dashboard loaded successfully.
- Navigation checks were reported successful.
- Authenticated event search returned the Fireworks event.
- The Fireworks event was successfully bookmarked and appeared in Saved Events.
- The Plan to go feature updated the personal RSVP status.
- Removing the event plan restored the original RSVP status.
- The authenticated session remained active after refreshing the browser.
- Logout successfully returned the application to the login page.

## What confused us

The following documentation observations were confirmed in the [reviewer's final feedback](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7224367502):

- The README describes nine sample event listings, but authenticated event discovery displayed 24 listings during the trial.

- The distinction between sample events and published campus events could be explained more explicitly.

- Some date and category filter combinations returned no matching events.

- Additional instructions explaining how to browse past events or clear filters would help new users understand the available event listings.

- The local development commands were documented, but the trial did not include executing those commands.

These observations did not prevent the reported completion of the live application manual testing.

## Bugs or problems found

| Problem | Severity | Suggested Issue title |
|---|---|---|
| Documentation does not fully explain the observed difference between guest and authenticated event listings. | Minor — proposed | Update README and Setup Guide to Clarify Guest and Authenticated Event Listings |
| New users may not understand why certain date or category filters return no matching events. | Minor — proposed | Improve Documentation for Event Filters and Empty Search Results |
| Local development setup has not been independently executed during this trial. | Verification gap | Independently Verify CampusVibes Local Setup Instructions |

No application blocker or major functional failure was reported within the completed manual testing scope.

The observations above are documentation improvement opportunities and verification gaps, rather than confirmed application defects.

## One useful suggestion

- Update the README and Week 13 Setup Guide with a short section explaining the difference between guest sample events and authenticated published campus events.

  The documentation should also explain how users can change date filters, browse past events, and clear filters when no matching events are displayed.

  This improvement would make CampusVibes easier to understand for new students and future maintainers without changing existing application functionality.

## Handoff trial (required in Week 13)

- **Access or setup path followed:**

  Project README → Week 13 Setup Guide → Live CampusVibes Application → Guest Demo → Student Account Registration → Authenticated Dashboard → Event Discovery → Saved Events → RSVP Planning → Logout.

- **Area map / check path followed:**

  Project README → Project Structure → Event Discovery Source Code → Architecture Sketch → AI Use and Code Ownership Audit → Testing Commands → Backup Support Contact.

- **Could they run, view, or understand the project without team-member guidance?**

  The reviewer successfully viewed and tested the live CampusVibes application using the available documentation.

  The reviewer located the relevant architecture documentation, source code boundaries, verification commands, and backup support contact.

  In the [final feedback](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7224367502), the reviewer confirmed that no Team 4 assistance was required and that the manual trial and documentation review were completed independently.

  Local development setup and automated test execution were not performed.

- **Result and remaining friction:**

  The manual testing checklist recorded 22/22 reported PASS results.

  The live application viewing and documentation handoff path was successfully demonstrated within the reported testing scope.

  The main remaining documentation improvement is clarifying the difference between guest sample event listings and authenticated published event listings.

  Additional guidance for date filters and empty search results would improve the experience for new users.
 
The README clarification was merged in [PR #213](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/213).

The Setup Guide was subsequently improved following the independent reviewer feedback.

On November 30, 2026, external reviewer `jn-oli` completed the independent documentation retest and reported **8/8 PASS, 0 FAIL**.

The reviewer confirmed that the corrected README and Setup Guide resolved the earlier documentation concerns. No assistance from Team 4 was required, and no remaining documentation issues were reported.

This retest is separate from the original November 28 handoff trial (22/22 reported PASS).


## Manual Testing Summary

| Testing Area | Total Checks | Reported PASS | FAIL |
|---|---:|---:|---:|
| Documentation and Setup | 3 | 3 | 0 |
| Guest Core Journey | 4 | 4 | 0 |
| Architecture and Code Ownership | 5 | 5 | 0 |
| Authenticated Student Journey | 10 | 10 | 0 |
| **Total** | **22** | **22** | **0** |

- **Manual Testing Result:** 22/22 reported PASS.
- **Manual Testing Completion:** 100% reported.
- **Reported Functional Failures:** 0.
- **Local Development Execution:** NOT RUN.
- **Automated Test Execution:** NOT RUN.
- **Firestore Security Verification:** Outside the trial scope.
- **Full MVP Approval:** Not established by this trial.

The live alias was tested; the exact deployed commit SHA and browser version were not recorded. These results do not certify the pinned MVP candidate. Registration and verification-email receipt remain reviewer-reported observations; the private email/verification images are omitted from the public evidence.

## Evidence and GitHub Links

- [Independent Manual Testing and Handoff Verification — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)

- [Documentation, Guest Testing, Architecture and Code Ownership Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7223314214)

- [Authenticated Student Journey Evidence](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7224085540)

- [Final independent reviewer confirmation and no-assistance statement](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211#issuecomment-7224367502).

- README documentation improvement: [PR #213 — merged](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/213). Setup Guide improvement remains pending.

- **Corrected Documentation Retest — November 30:** COMPLETED — 8/8 PASS, 0 FAIL, reported by external reviewer `jn-oli`. No assistance required; no remaining documentation concerns observed. [Evidence Issue](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/214)
.

## Frozen Final-Demo Promise and Risk Review

The independent trial demonstrated the reported availability of the existing guest and authenticated student journeys.

No new functional blocker was reported during the completed manual testing scope.

However, the observed difference between sample and published event listings should be reconciled with the current README, frozen feature list, and release verification records.

The team should retain the documented sample-event fallback until the relevant production event-data verification requirements are satisfied.

This independent handoff trial does not automatically upgrade the project's frozen MVP status or establish final-demo approval.

## Follow-up Actions

- [x] Conduct independent live application manual testing.
- [x] Review README and Setup Guide.
- [x] Locate architecture documentation.
- [x] Locate the current code ownership area map.
- [x] Identify verification commands.
- [x] Identify a backup support contact.
- [x] Test guest event discovery.
- [x] Test authenticated student functionality.
- [x] Record reported manual test results.
- [x] Link screenshot evidence in GitHub.
- [x] Link the final reviewer feedback and confirmed no-assistance statement.
- [x] Ask the reviewer to reread these documentation corrections.
- [x] Update README based on confirmed feedback — PR #213.
- [x] Update Setup Guide based on confirmed feedback.
- [x] Merge the README documentation improvement PR — #213; remaining guide work stays separate.
- [x] Independently retest corrected documentation, if applicable.
- [x] Link the completed handoff records in the Week 13 Weekly Report.


## November 30 — Independent Documentation Retest

**Reviewer:** Oli J.N. Taj (`jn-oli`) — Team 5  
**Coordinator:** `DevyanaCT` — Team 4  
**Retest Date:** November 30, 2026  
**Environment:** Windows 11 / Google Chrome  
**Result:** 8/8 PASS, 0 FAIL — Reviewer-reported  
**Status:** COMPLETED

### Retest Results

| Check | Result |
|---|---|
| Updated README instructions are clear | PASS |
| Updated Setup Guide instructions are clear | PASS |
| Guest mode can be accessed using the documentation | PASS |
| Sample and published campus events are clearly explained | PASS |
| Date-filter instructions are understandable | PASS |
| Empty-search recovery instructions work as documented | PASS |
| Architecture, testing commands and backup contacts are easy to locate | PASS |
| Previous documentation concerns are resolved | PASS |

### Independent Reviewer Feedback

The reviewer independently followed the corrected CampusVibes README and Setup Guide.

The documentation improvements clarified the distinction between guest sample listings and authenticated published campus events, date-filter instructions, and empty-search recovery.

**Assistance required:** None.

**Remaining documentation issues:** None observed.

**Previous documentation concerns:** Resolved within the tested scope.

### Evidence

- Original independent handoff: [Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- Corrected documentation retest: [Reviewer retest report](PASTE_RETEST_ISSUE_OR_COMMENT_URL_HERE)

**Independent documentation retest: PASS — 8/8.**

The corrected README and Setup Guide were successfully verified by the external reviewer within the documented handoff scope.

The November 30 retest is separate from the November 28 original trial (22/22 reported PASS). Neither result constitutes full production security verification or unconditional MVP approval.


## Conclusion

The Week 13 independent handoff trial provided evidence that an outside student could access the live CampusVibes application, review its documentation, perform guest and authenticated manual testing, and locate relevant code areas and verification instructions.

The manual testing checklist recorded 22/22 reported PASS results with no reported functional failures.

The trial also identified opportunities to improve documentation concerning guest and authenticated event listings, event filters, and sample-data boundaries.

The final documentation improvement and follow-up verification will strengthen the project handoff without changing existing application functionality.

---

**Independent Reviewer:** Oli J.N. Taj (`jn-oli`)<br>
**Reviewer Team:** Team 5<br>
**Project Team:** Team 4 — CampusVibes<br>
**Setup Guide Prepared By:** Devyana (`DevyanaCT`)<br>
**Testing Date:** November 28, 2026<br>
**Manual Testing Status:** 22/22 Reported PASS<br>
**Handoff Trial:** Performed — live application and documentation scope<br>
**Documentation Follow-up:** COMPLETED — README and Setup Guide improved; independent documentation retest completed November 30, 2026, with 8/8 PASS, 0 FAIL reported by `jn-oli`. No assistance required and no remaining documentation concerns observed.

