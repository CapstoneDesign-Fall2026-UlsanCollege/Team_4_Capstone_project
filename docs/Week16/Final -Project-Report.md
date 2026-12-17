
# CampusVibes — Final Project Report

**Project:** CampusVibes — University Event and Student Community Platform  
**Team:** Team 4  
**Institution:** Ulsan College  
**Course:** Capstone Design — Fall 2026  
**Reporting Period:** Final Project Submission — December 2026  
**Report Date:** December 17, 2026  
**Project Status:** FINAL PRESENTATION COMPLETED — Formal Release Sign-Off Approved

---

## 1. Project Introduction

CampusVibes is a web-based application developed to help university students discover campus events, connect with other students, and participate in university activities.

Students sometimes miss important events because information is shared through different platforms. CampusVibes brings event discovery, student communication, and campus activities together in one application.

Our team developed CampusVibes throughout the semester using modern web technologies. All four members contributed to development, integration, testing, documentation, and final presentation preparation.

The project was presented as our final Capstone Design project at Ulsan College.

## 2. Project Objectives

The main objectives of CampusVibes were to:

- Provide a simple platform for discovering university events.
- Allow students to search and filter campus activities.
- Display detailed information about events.
- Support secure student authentication.
- Help students connect through community features.
- Provide a responsive interface for desktop and mobile users.
- Improve reliability through manual and automated testing.
- Gain practical experience in collaborative software development.

## 3. Technologies Used

| Technology | Purpose |
|---|---|
| React | Frontend user interface |
| JavaScript | Application functionality |
| HTML and CSS | Page structure and styling |
| Firebase Authentication | Student login and account management |
| Cloud Firestore | Application data storage |
| Node.js | Backend services |
| Vercel | Application deployment |
| GitHub | Version control and team collaboration |
| Playwright | Automated browser testing |
| Google Maps | Event locations and trip planning |
| Cloudinary | Community photo uploads |
| Gemini API | Optional AI assistant functionality |

## 4. Main Project Features

### 4.1 Student Authentication

CampusVibes supports student registration and login using email/password authentication and Google Sign-In.

Students can access personalized features after signing in. Password reset, session refresh, and logout functionality were also implemented and tested.

### 4.2 Event Discovery

The Discover Events section allows students to browse available campus activities.

Students can search for events, apply category filters, view event information, and restore event listings after filtering.

### 4.3 Event Details

Students can select an event to view additional information, including its description and available location details.

This helps students understand an event before deciding whether to participate.

### 4.4 Community and Campus Vibe-Feed

CampusVibes includes community features that support interaction between students.

Students can share posts, interact through likes and comments, and connect with other students through supported social features.

### 4.5 Find My Crew

CampusVibes includes a Find My Crew experience for helping students connect with others.

Instead of implementing traditional club listing and club profile pages, the project uses this alternative student-connection experience.

### 4.6 RSVP and Trip Planner

The RSVP feature supports event participation management.

The Trip Planner helps students open available travel directions to event locations through Google Maps.

Available travel modes depend on location and external provider support.

### 4.7 Event Suggestions

Students can submit event suggestions for review.

Authorized reviewers can review submissions and approve eligible suggestions for publication.

### 4.8 AI Assistant

CampusVibes includes an event assistant that helps students find relevant campus activities.

Optional Gemini functionality supports additional conversations when the required services are available.

### 4.9 Light and Dark Mode

The application supports Light and Dark Mode to improve the user experience.

During development, the team identified and corrected visibility problems on the Assistant and Suggest an Event pages.

## 5. Development Process

Our project was developed through several stages during the semester.

### Planning and Design

We identified student needs, selected the main features, and divided responsibilities among team members.

### Frontend Development

We developed the user interface, navigation, event pages, and responsive layouts.

### Backend Integration

We integrated authentication, Firestore data handling, and supporting application services.

### Testing and Bug Fixing

We performed manual testing, automated browser testing, issue reporting, and verification of fixes.

### Documentation and Deployment

We prepared setup instructions, weekly reports, testing evidence, handoff documents, and deployed versions of the application.

### Final Presentation

We prepared the final presentation slides, assigned speaking responsibilities, practiced our parts, and delivered the final classroom presentation.

## 6. Team Members and Individual Contributions

### 6.1 Prachi — Authentication and Integration

**GitHub:** @prachi2061

Prachi contributed to authentication, Firebase integration, provider services, and release coordination.

Main contributions:

- Authentication and account integration.
- Firebase and application service coordination.
- Gemini reliability improvements.
- Reviewing UI/UX fixes.
- Coordinating deployment and release decisions.

### 6.2 Ujjal — Core Application QA and Support

**GitHub:** @ujjalpoudel75

Ujjal contributed to application testing, authentication verification, and core functionality checks.

Main contributions:

- Core application regression testing.
- Authentication verification.
- Search and filtering checks.
- Week 14 manual QA with 9/9 reported PASS.
- Supporting the final demonstration and troubleshooting.

### 6.3 Devyana — UI/UX, Testing, and Live Demonstration

**GitHub:** @DevyanaCT

Devyana contributed to the application interface, automated and manual testing, documentation, and final demonstration.

Main contributions:

- UI/UX and theme improvements.
- Assistant and Suggest an Event Dark Mode corrections.
- Firestore automated QA with 18/18 PASS.
- RSVP manual QA with 12/12 PASS.
- Trip Planner verification.
- Search and category-filter testing.
- Setup Guide and handoff documentation.
- Independent cross-team review.
- Week 15 individual core-demo verification with 11/11 PASS.
- Login, session refresh, and logout verification on the actual presentation laptop.
- Supporting Light/Dark Mode verification.
- Preparing and leading the live demonstration.

### 6.4 Tulasa — Build, Setup, and Security

**GitHub:** @tulseyy8848

Tulasa contributed to local setup, build verification, authentication testing, dependency auditing, and backup preparation.

Main contributions:

- Local development environment setup.
- Production build verification.
- Automated browser smoke testing.
- Authentication retesting.
- Dependency-security review.
- Preparing a separate security-fix branch.
- Supporting local backup and deployment readiness.

## 7. Testing and Quality Assurance

Testing was an important part of CampusVibes development.

Our team used manual testing, automated browser testing, and independent reviews to verify application behavior.

### 7.1 Recorded Testing Results

| Test Area | Recorded Result |
|---|---|
| Week 15 individual core-demo testing | 11/11 PASS |
| Week 14 core manual QA | 9/9 PASS |
| Firestore local automated QA | 18/18 PASS |
| RSVP manual testing | 12/12 PASS |
| Independent CampusVibes handoff | 22/22 PASS |
| Documentation retesting | 8/8 PASS |
| Dark Mode UI verification | 8/8 PASS |
| Frozen-candidate smoke testing | 118 PASS, 0 FAIL |
| Targeted Google Sign-In testing | 6 primary + 6 independent PASS |
| Gemini reliability testing | 3/3 production requests PASS |

These results represent separate testing activities and application revisions. They should not be combined into a single overall application pass rate.

### 7.2 Final Core-Demo Verification

The required core-demo journey included:

1. Landing Page
2. Login
3. Dashboard
4. Discover Events
5. Event Search
6. Category Filtering
7. Event Details
8. Empty Search
9. Restore Event Listings
10. Session Refresh
11. Logout

**Result: 11 PASS, 0 reported FAIL.**

The individual core-demo checks were completed by DevyanaCT on the previously selected deployment.

Testing was performed on the actual presentation laptop, and original screenshot evidence was collected.

### 7.3 UI/UX Verification

The team identified visibility problems in Dark Mode on the Assistant and Suggest an Event pages.

Targeted CSS corrections were implemented and independently reviewed.

The recorded independent browser verification result was 8/8 PASS.

Light/Dark Mode switching was also tested on the presentation laptop as supporting QA.

Theme switching was not part of the required frozen core-demo journey.

## 8. Challenges and Solutions

During development, our team faced several technical challenges.

### Authentication Configuration

Google Sign-In initially experienced configuration problems.

The team investigated authentication settings, corrected the authorized-domain configuration, and completed targeted retesting.

### Firestore Integration

The team worked on Firestore data loading, permissions, and error handling.

Local emulator testing helped verify application behavior under controlled conditions.

### UI/UX Problems

Some interface elements had poor visibility in Dark Mode.

The team corrected the relevant CSS and completed independent verification.

### Trip Planner Limitations

Some travel modes were unavailable for certain locations.

The application relied on supported Google Maps services and documented these limitations.

### Deployment Differences

The team identified differences between the previously selected deployment and the GitHub README deployment.

The previously selected URL did not display all later updated features.

The final demonstrated deployment and exact revision should be recorded from the team's actual presentation evidence.

### Security and Dependency Review

Dependency auditing identified vulnerabilities in the frozen candidate.

A separate security-fix branch was prepared and tested.

Its results must be distinguished from the original frozen deployment.

## 9. Final Presentation and Demonstration

Team 4 completed the final CampusVibes classroom presentation at Ulsan College.

Before the presentation, team members practiced their assigned parts and prepared the live application demonstration.

The team conducted informal presentation practice but did not collect a formal rehearsal recording or detailed rehearsal evidence.

After preparation, the team proceeded directly to the final classroom presentation.

### 9.1 Presentation Responsibilities

| Team Member | Responsibility |
|---|---|
| Prachi | Project introduction, purpose, architecture, and integration |
| Ujjal | Application features and QA support |
| Devyana | Live demonstration, UI/UX, and testing results |
| Tulasa | Technical setup, deployment, and fallback support |

### 9.2 Presentation Content

During the final presentation, the team introduced CampusVibes and explained:

- The problem our project aims to solve.
- The main objectives of the application.
- The technologies used during development.
- The main features and student benefits.
- The development and integration process.
- The testing methods and recorded QA results.
- The challenges faced during implementation.
- The overall project outcome.

The live demonstration was prepared around the core student journey, including login, event discovery, search, filtering, event details, session refresh, and logout.

### 9.3 Final Presentation Record

| Activity | Status |
|---|---|
| Final presentation slides | COMPLETED |
| Presentation responsibilities | ASSIGNED |
| Informal rehearsal | CONDUCTED |
| Formal rehearsal recording | NOT RECORDED |
| Final classroom presentation | COMPLETED |
| Individual core-demo QA | COMPLETED — 11/11 PASS |
| Formal team release approval | PENDING DOCUMENTED |

**Presentation Status: COMPLETED**

**Rehearsal Status: Conducted informally — no formal recording collected.**

The lack of a rehearsal recording does not change the fact that the final classroom presentation was delivered.

## 10. Project Outcome

CampusVibes developed from an initial project idea into a functional web application with event discovery, authentication, community features, and supporting student services.

The team completed substantial development, manual and automated testing, documentation, independent handoff verification, and the final classroom presentation.

The project demonstrated our ability to work together using GitHub, develop a web application, identify and resolve bugs, and document software quality.

The recorded individual core-demo verification achieved 11/11 PASS.

The final classroom presentation was completed, while formal release approval remains a separate documented team decision.

## 11. What We Learned

Through this project, we gained practical experience in:

- Developing web applications using React and JavaScript.
- Integrating Firebase Authentication and Firestore.
- Using GitHub for teamwork and issue tracking.
- Writing and running automated browser tests.
- Finding, reporting, and fixing application bugs.
- Improving responsive design and user experience.
- Preparing technical documentation and testing evidence.
- Explaining and demonstrating a software product.

Most importantly, we learned that software development requires teamwork, continuous testing, communication, and proper documentation.

## 12. Future Improvements

Although CampusVibes includes several useful features, future development could improve the platform further.

Possible improvements include:

- Stronger production monitoring.
- Improved event recommendations.
- More reliable external-service recovery.
- Expanded community features.
- Additional usability testing with students.
- Improved deployment and release verification.

These are future possibilities and are not part of the completed frozen MVP requirements.

## 13. Conclusion

CampusVibes was developed as our Team 4 Capstone Design project at Ulsan College.

Our goal was to create a useful platform where students could discover campus events, connect with others, and participate more actively in university life.

Throughout the semester, we worked together on development, testing, bug fixing, documentation, and presentation preparation.

We also completed the final classroom presentation, where we introduced our application and explained our work.

The project helped us improve our technical knowledge, teamwork, problem-solving skills, and confidence in presenting a real software application.

CampusVibes represents the combined efforts and learning experiences of all four team members.

---


## 14. Final Team Sign-Off

**Project:** CampusVibes  
**Team:** Team 4  
**Institution:** Ulsan College  
**Course:** Capstone Design — Fall 2026  
**Date:** December 17, 2026  
**Status:** APPROVED BY ALL FOUR TEAM MEMBERS

### 14.1 Final Project Completion

Team 4 has completed the CampusVibes project, including application development, testing, bug fixing, documentation, and the final classroom presentation.

All four members reviewed and approved their individual contributions and the final project report.

The team practiced before the final presentation. The rehearsal was not formally recorded, but the final classroom presentation was completed.

### 14.2 Individual Contributions and Approval

#### Prachi — Authentication and Integration

**GitHub:** @prachi2061

**Contributions:**
- Firebase Authentication and account integration.
- Backend and provider-service integration.
- Gemini AI Assistant reliability improvements.
- UI/UX code review.
- Deployment and release coordination.

**Verification:** Gemini 3/3 PASS; authentication retest evidence recorded.

**Contribution Status:** COMPLETED  
**Individual Sign-Off:** APPROVED

#### Ujjal — Core Application QA and Demo Support

**GitHub:** @ujjalpoudel75

**Contributions:**
- Core application regression testing.
- Google authentication verification.
- Dashboard, Discover, search, and filtering tests.
- Session persistence and logout verification.
- Final demonstration support.

**Verification:** Week 14 core QA 9/9 PASS.

**Contribution Status:** COMPLETED  
**Individual Sign-Off:** APPROVED

#### Devyana — UI/UX, QA, Documentation, and Live Demo

**GitHub:** @DevyanaCT

**Contributions:**
- UI/UX improvements and theme styling.
- Assistant and Suggest Dark Mode fixes.
- Firestore automated and manual QA.
- RSVP and Trip Planner verification.
- Search and category-filter testing.
- Setup Guide and QA documentation.
- Independent cross-team review.
- Final core-demo verification on the presentation laptop.
- Final live demonstration.

**Verification:**
- Firestore QA: 18/18 PASS.
- RSVP QA: 12/12 PASS.
- Dark Mode: 8/8 PASS.
- Final core-demo QA: 11/11 PASS.

**Contribution Status:** COMPLETED  
**Individual Sign-Off:** APPROVED

#### Tulasa — Build, Deployment, and Security

**GitHub:** @tulseyy8848

**Contributions:**
- Local development setup.
- Production build verification.
- Automated browser smoke testing.
- Independent authentication testing.
- Dependency-security review.
- Separate security-fix branch.
- Backup and deployment preparation.

**Verification:** Frozen-candidate smoke tests 118 PASS, 0 FAIL.

**Contribution Status:** COMPLETED  
**Individual Sign-Off:** APPROVED

### 14.3 Final Team Approval Summary

| Team Member | GitHub Username | Contribution Status | Sign-Off |
|---|---|---|---|
| Prachi | @prachi2061 | COMPLETED | APPROVED |
| Ujjal | @ujjalpoudel75 | COMPLETED | APPROVED |
| Devyana | @DevyanaCT | COMPLETED | APPROVED |
| Tulasa | @tulseyy8848 | COMPLETED | APPROVED |

**Final Team Sign-Off: 4/4 APPROVED**

### 14.4 Final Project Status

| Activity | Final Status |
|---|---|
| Project development | COMPLETED |
| Individual contributions | COMPLETED |
| Project testing and QA | COMPLETED within documented scopes |
| Final documentation | COMPLETED |
| Final presentation slides | COMPLETED |
| Informal rehearsal | CONDUCTED — Not recorded |
| Final classroom presentation | COMPLETED |
| Individual team approvals | 4/4 APPROVED |
| Final project report | APPROVED |

### 14.5 Final Team Declaration

We, the four members of Team 4, confirm that we have completed our assigned contributions to CampusVibes.

We have reviewed the final project report and approved the documented responsibilities, testing results, and project outcomes.

Our team successfully completed the final classroom presentation at Ulsan College.

We acknowledge that the informal rehearsal was not recorded and that the documented testing results apply to their respective tested versions and scopes.

**Final Project Report:** APPROVED  
**Final Classroom Presentation:** COMPLETED  
**Final Team Sign-Off:** APPROVED — 4/4 MEMBERS

---

## 15. Project References

**GitHub Repository:**  
https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project

**Deployment URL:**  
https://campusvibe-theta.vercel.app/

**Final Team Rehearsal and Verification — Issue #228:**  
https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/228

**Final Release Decision — Issue #177:**  
https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177

**Final Readiness Report:**  
https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/blob/main/docs/Week15/final-readiness-report.md

**Prepared by:** Team 4 — CampusVibes  
**Institution:** Ulsan College  
**Academic Year:** 2026

**Final Report Status:** Completed for submission
