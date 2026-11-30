# CampusVibes — Deployment Notes

**Project:** CampusVibes — Team 4  
**Course:** Capstone Design — Fall 2026  
**Institution:** Ulsan College  
**Prepared Date:** November 30, 2026  
**Deployment Platform:** Vercel  
**Release Status:** CONDITIONALLY APPROVED — Final MVP approval pending

## 1. Deployment Overview

CampusVibes is a web application designed to help university students discover campus events, explore student activities, and manage their personal campus experiences.

The application is hosted on Vercel and uses Firebase services for authentication and cloud data management.

| Component | Technology |
|---|---|
| Frontend | React / Vite |
| Hosting | Vercel |
| Authentication | Firebase Authentication |
| Database | Cloud Firestore |
| Backend integrations | Server-side API handlers |
| Version control | GitHub |
| Local development | Node.js / npm |

## 2. Deployment Information

**Live Application:** https://campusvibe-theta.vercel.app/

**GitHub Repository:** https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project

**Frozen MVP Candidate:** `mvp-candidate-2026-11-18`

**Frozen Candidate Commit SHA:** `e5f1888aa4600ac2013d6bda34a55554ba68195f`

**Frozen Candidate Deployment:** https://campusvibe-fnh5f79me-campus-vibe.vercel.app/

**Current Live Deployment Commit:** [Confirm from Vercel]

**Last Deployment Date:** [Confirm from Vercel]

**Deployment Owner:** [Confirm responsible team member]

The frozen candidate and current live application may represent different revisions. The exact revision demonstrated must be recorded before claiming candidate-specific verification.

## 3. Deployment Configuration

The application requires the correct frontend, Firebase, and optional integration configuration.

Configuration areas include:

- Vercel project and connected GitHub repository.
- Deployment branch and build settings.
- Firebase Authentication configuration.
- Cloud Firestore configuration and applicable security rules.
- Firebase authorized domains for authentication providers.
- Optional Gemini and Cloudinary integration settings.

**Security:** Environment variable names may be documented, but private API keys, service-account credentials, tokens, and secrets must never be included in public GitHub documentation.

The deployment owner should confirm the actual environment variable names and values privately through the authorized hosting configuration.

## 4. Deployment Procedure

Deployment should follow the team's approved GitHub and Vercel workflow.

1. Confirm the approved repository branch and target commit.
2. Review the changes and verify that they are within the approved project scope.
3. Run the production build using `npm run build`.
4. Run the relevant tests using the commands in the Week 13 Setup Guide.
5. Confirm the required environment configuration is available in Vercel.
6. Deploy the approved revision through the team's configured Vercel workflow.
7. Open the resulting deployment URL and verify the core application journey.
8. Record the deployment URL, commit SHA, date, verification result, and responsible team member.

**Note:** The actual Vercel build settings, deployment branch, and deployment mechanism must be confirmed by the deployment owner before performing a new release.

## 5. Post-Deployment Verification

After deployment, verify the existing frozen MVP journey.

| Check | Expected Result |
|---|---|
| Landing page | Application loads successfully |
| Authentication | Approved test account can log in |
| Dashboard | Student Dashboard loads |
| Discover Events | Event listings display |
| Search | Matching events can be found |
| Category filtering | Listings respond to selected category |
| Event Details | Selected event information appears |
| Empty search | No-results message appears |
| Search recovery | Available events return after clearing filters |
| Session refresh | Expected authenticated behavior is preserved |
| Logout | User signs out successfully |

These are verification instructions, not a claim that a new deployment was tested on the date of this document.

## 6. Backup and Recovery

If the live application fails during deployment or demonstration:

1. Check the Vercel deployment status and available build logs.
2. Check whether the failure involves the frontend, authentication, network, or an external service.
3. Refer to the last verified working deployment.
4. Use Vercel's authorized rollback or previous-deployment recovery procedure, if available.
5. For a demonstration, follow the approved local backup instructions in the Setup Guide.
6. Record any failure, recovery action, and resulting verification status in GitHub.

A previous deployment must be confirmed working before being described as an approved recovery target.

## 7. Known Limitations

- The frozen November 18 MVP candidate has conditional approval.
- Final unconditional MVP release readiness is not yet established.
- The November 30 owner decision accepted 18 automated Firestore cases for the bounded local emulator handoff.
- Separate manual terminal-error callback and actual Retry-click scenarios remain NOT RUN manually.
- Complete production-provider failure verification remains a separate release concern.
- Event availability can vary depending on authentication status, selected filters, and current data.
- Some map directions depend on external provider availability.

These limitations should remain visible in final-demo and deployment records.

## 8. Testing and Handoff Evidence

The following completed verification activities support the documented application handoff:

| Verification | Recorded Result |
|---|---|
| Original independent handoff — November 28 | 22/22 reported PASS |
| Independent documentation retest — November 30 | 8/8 reported PASS |
| Independent local Firestore automation | 18 PASS, 0 FAIL |
| RSVP manual QA | 12 PASS, 0 FAIL |
| Final MVP approval | CONDITIONAL |

The original independent handoff and documentation retest were conducted by Oli J.N. Taj (`jn-oli`) from Team 5.

**Evidence References:**

- [Independent Handoff — Issue #211](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/211)
- [Firestore QA Decision — Issue #206](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/206)
- [MVP Freeze and Approval — Issue #177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177)

## 9. Related Documentation

For detailed local setup, installation, verification commands, source code boundaries, and support contacts, refer to:

- [Week 13 Setup Guide](Setup-guide.md)
- [Week 13 Architecture Sketch](Architecture-Sketch.md)
- [Week 13 Peer Test Notes](Peer-Test-Notes.md)
- [Project README](../../README.md)
- [Final Demo Roadmap](../Week11/MVP-Freeze-Final-Road%20Map.md)

## 10. Final Deployment Status

**Application Hosting:** Vercel  
**Live Application:** Available at the documented URL  
**Frozen MVP Scope:** Preserved  
**Documentation Handoff:** Completed within tested scope  
**Deployment Configuration:** Requires owner confirmation  
**Exact Current Deployment Revision:** Pending confirmation  
**Final MVP Approval:** CONDITIONAL

### Conclusion

CampusVibes has an accessible live application, a documented frozen MVP candidate, and recorded QA and independent handoff evidence.

These deployment notes provide the essential information needed to understand the hosting arrangement, release process, deployment checks, and recovery approach.

The document supplements the existing Setup Guide without duplicating its detailed local installation instructions.

Unconditional final MVP approval remains subject to the responsible team's formal release decision.

---

**Prepared for:** CampusVibes — Team 4  
**Documentation:** Week 13 — Final Handoff  
**Date:** November 30, 2026
