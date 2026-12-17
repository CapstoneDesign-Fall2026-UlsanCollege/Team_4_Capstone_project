Prachi's CampusVibes Project Contribution
Student: Prachi (prachi2061)[2412053]
This section explains my contribution to CampusVibes. Team members' separate test results and implementation ownership are identified where appropriate.
1. Main user journey
I helped organize and improve the main CampusVibes flow:
Landing page -> Login or Signup -> Dashboard -> Discover Events -> Search and Filters -> Event Details -> Refresh and Logout.
The goal was to make sure a student can open the website, sign in or browse the demo, reach the Dashboard, search for events, filter them by category or date, open event details, save or RSVP to an event, refresh the page without losing the session, and log out safely.
I also included an empty-search case. If the search returns no events, the user can clear the search and restore the event list. This tests a recovery situation, not only the successful path.
2. Frontend and user interface work
The frontend uses React, Vite, JavaScript, HTML, and CSS. I worked on the visual structure and interactions for the landing page, dashboard, Discover Events page, event cards, event details, search and filtering, profile, Campus Vibe-Feed, Assistant, Suggest an Event, notifications, saved events, RSVP, and trip-planning areas.
I improved the navigation so users can move between Community, Campus Vibe-Feed, Assistant, Saved Events, Profile, and Notifications. I also worked on the visual consistency of the product, including CampusVibes branding, logo use, purple, teal, pink, and orange styling, header icons, cards, buttons, empty states, loading and error messages, mobile layout, and light/dark theme behavior.
Some of these UI changes are supporting features outside the frozen MVP path. I kept them separate from the main presentation path so the team would not claim that every feature was part of the final verified demo.
3. Authentication and account access
Firebase Authentication is used for account access and session management. I worked with email and password login, signup, logout, session persistence, Google sign-in handoff, authorized-domain configuration, account-specific data, email-verification boundaries, login errors, popup cancellation, and retry behavior.
I helped investigate the Google sign-in problem caused by the deployed hostname and Firebase authorized-domain settings. I checked the provider handoff and helped repair the domain configuration. I also helped check that a cancelled provider popup can be retried.
The important limitation is that opening the Google provider page is not the same as proving that every account can complete authentication. Therefore, the evidence identifies the exact tester, browser, deployment, and result instead of claiming that every possible login scenario is complete.
4. Firebase, Firestore, and persistence
Firebase Firestore is used for account-related data and published campus events. The project includes Firestore security rules and emulator tests to control which users can read published events, edit their own profile, save their own events, access private data, and use allowed social features.
I worked with persistence and permission boundaries so data does not exist only in the browser. However, local emulator testing verifies rules and application behavior in a controlled environment; it does not automatically prove that the deployed production website behaves identically.
The application separates sample data from published data. Guest users can see the sample catalog, while permitted signed-in users can access published campus events. A sample event is not presented as proof that the production Firestore path is fully verified.
5. Campus Vibe-Feed and social features
I worked on the social side of the website so users could communicate more easily. The Feed supports creating campus posts, viewing shared posts, likes, comments, saved posts, friends, messages, notifications, and account-specific activity where implemented.
I also considered privacy issues, such as not showing unnecessary member identifiers to other users. Account information should be limited according to the user's permissions. Public shared posts and private account activity should remain separate.
For posts and suggestions, I separated draft creation from publishing. A user can create content, but content that should appear publicly may require approval. This prevents unreviewed content from being immediately published as an official campus update.
6. Suggest an Event
I worked on the Suggest an Event flow. A user can enter the event name, host or club, category, date, location, and description. A poster or attachment can be optional.
The suggestion is submitted to a shared review queue instead of immediately appearing as a public event. The process is:
- The user creates a suggestion.
- The suggestion is stored as pending.
- A reviewer checks it.
- The reviewer approves or rejects it.
- Only an approved suggestion becomes a published event.
This prevents anyone from publishing unreviewed content. Poster uploads are optional and depend on Cloudinary configuration. Firebase Storage billing was not enabled, so Cloudinary was used as the optional image provider. If the provider is unavailable, the suggestion should remain usable without an image and the user should receive a clear retry or error message.
7. Gemini Assistant reliability
One of my main documented technical contributions was improving the CampusVibes Assistant. The Assistant originally failed when the Gemini provider returned an error. A normal question such as "Hi, how are you?" could produce a server failure instead of a useful answer.
On the backend, I used the available Gemini model, added one bounded retry for temporary transport or server errors, avoided automatically retrying rate-limit responses, and kept the provider key on the server side instead of exposing it in the browser. Authentication, consent, usage limits, and output limits remained in place.
On the frontend, I kept the failed question visible, added a clear Retry action, prevented duplicate questions, prevented an unrelated local answer from silently replacing a failed Gemini response, added an explicit local-helper option, preserved conversation context, and added loading, cancellation, and stale-response handling.
The changed areas included the backend Assistant handler, backend Assistant tests, the React Assistant page, the Assistant request contract, the Assistant state hook, and the Gemini browser test.
The recorded checks included 5 frontend checks passing, 6 backend checks passing, a local emulator and browser regression passing, 3 out of 3 preview Gemini requests passing, and 3 out of 3 production Gemini requests passing. The production questions included a greeting, a general-knowledge question, and a contextual follow-up asking for a shorter answer.
This was supporting work after the frozen MVP candidate, so it should be explained as a later reliability improvement rather than proof that the entire MVP was newly approved.
8. Maps and trip planning
I helped improve the event map experience. When a user selects an event, the event location becomes the destination. The user can choose a starting point by using current location when permission is available, typing a starting address, or selecting a different starting location.
The trip planner can show walking, driving, cycling, or public-transport options when supported by the map provider. Route accuracy depends on the address data and the external map service. Sample venues should not be treated as verified real-world locations.
9. Profile, progress, and badges
I worked on the profile experience. The profile includes a photo, name, email, bio, campus, study program, study year, interests, saved events, recent activity, profile completion, progress, and badges.
The Vibe Progress feature gives users points for activities such as saving events or participating in campus features. When users reach a certain level, they can receive a badge. This makes the website more engaging and helps users see their progress.
The profile completion display should be based on the actual stored account data. If a user has already completed the profile, the application should not incorrectly show an unfinished profile after refresh.
10. Notifications
I helped add notification behavior for Community and Campus Vibe-Feed activity. Notifications can inform users about likes, comments, friend activity, messages, event or RSVP updates, and suggestion or review results.
The notification area is connected to the signed-in account so users do not see another user's private notifications. This gives the product a more realistic account-based experience.
11. Testing and evidence
I helped organize testing evidence so that results were connected to exact revisions, testers, environments, and limitations.
The testing work included frontend tests, backend API tests, Playwright browser checks, Firebase Emulator tests, responsive desktop and mobile checks, build checks, provider request checks, error and retry checks, and session persistence checks.
For my Gemini work, the recorded results were 5 frontend checks passing, 6 backend checks passing, a local mocked-provider browser regression passing, 3 out of 3 preview Gemini requests passing, and 3 out of 3 production Gemini requests passing.
I also reviewed Devyana's Dark Mode correction. Devyana remained the implementation owner, while I reviewed the result across light and dark themes, desktop and mobile widths, Assistant and Suggest an Event pages, text contrast, input visibility, and draft recovery. The recorded result was 8 out of 8 local combinations passing.
The other testing results on the presentation belong to the named teammates. I do not claim Devyana's Firestore or RSVP results as my own. My documented testing contribution is mainly the Gemini repair verification and the Dark Mode review.
12. Documentation and project organization
I contributed to the README, Weekly Reports, evidence receipts, Final Demo materials, Issue descriptions, Pull Request notes, testing boundaries, deployment references, MVP handoff information, and release-readiness notes.
The README explains what CampusVibes does, the main user journey, the architecture, Firebase and Firestore, Gemini and Cloudinary, local setup, tests, sample-data boundaries, limitations, and evidence locations.
I also helped keep supporting work separate from the frozen MVP. A later feature or later deployment should not automatically be treated as part of the original tested candidate. Each claim should be connected to the correct revision and test result.
13. Technologies used
The project uses React, Vite, JavaScript, CSS, Firebase Authentication, Firestore, Firebase Emulator, Vercel, Gemini, Cloudinary, Node.js, npm, Playwright, and backend API handlers.
React and Vite build the interface. Firebase manages authentication and published data. Backend handlers protect provider requests. Gemini supports the optional Assistant. Cloudinary supports optional images and posters. Playwright and Node tests check browser and API behavior. The Firebase Emulator checks local rules and persistence behavior.
14. How I would summarize my work
My main contribution was working across the frontend, backend integration, user experience, and testing evidence. I helped organize the core journey from login to event discovery and details, worked on authentication, Firestore persistence, feed, suggestions, profiles, maps, notifications, and responsive UI improvements.
My main documented technical contribution was repairing the Gemini Assistant. I added a safer provider and retry path, kept failed questions visible, added Retry and local-helper recovery, and verified the behavior with frontend, backend, emulator, browser, preview, and production checks. I also reviewed the Dark Mode correction with 8 out of 8 local desktop and mobile combinations passing. I kept sample data, published Firestore data, supporting features, and testing limitations clearly separated so the project would not claim more than the evidence proves.
