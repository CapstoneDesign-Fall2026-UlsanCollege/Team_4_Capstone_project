# Week 14 contribution receipt - prachi2061

**Owner/login:** `prachi2061` (Prachi). **Prepared:** December 9, 2026, Asia/Seoul. **Work dates:** December 7 repair and verification; December 8 peer review. This receipt records existing results, not a new test run.

**Scope:** supporting Assistant reliability work outside the frozen MVP. Closing [Issue #222](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/222) and merging [PR #223](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/223) do not close the final approval gate in [#177](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/issues/177).

## Changed revision and behavior

| Reference | Exact revision / deployment and meaning |
|---|---|
| Repair source baseline | `a3696403719ea1a4b71f7739a66a3deb09df0939`, inspected for the December 7 repair. This is a source baseline, not an independently established Git SHA for the before-failure deployment. |
| Before-failure observation | On December 7 at 13:05 KST, the production alias `https://campusvibe-theta.vercel.app/` returned HTTP 503 for `Hi, how are you?`. The correlated Vercel log identifies `dpl_3YZgFrj6NCCLCxHRPfffL3wMVJHe` and a Google 503. That log does not itself bind a Git SHA to the deployment. |
| Backend/model correction | [566e54bb1c4f059d0d21508c8b1f86f62acecd04](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/commit/566e54bb1c4f059d0d21508c8b1f86f62acecd04): Gemini 3.5 Flash-Lite and one bounded retry for transient transport/server errors; rate-limit responses are not automatically retried. |
| Client/retry correction and tested preview head | [2149da90855e95583a2954002314397a32ef06d1](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/commit/2149da90855e95583a2954002314397a32ef06d1): retain the failed question and Retry, avoid duplicate questions or automatic local-answer substitution, and offer an explicit local-helper action. Preview: `https://campusvibe-7hod4uonj-campus-vibe.vercel.app/`, deployment `dpl_2bTgd5pvYMqSLuLW6jsPVhvw7bsr`. |
| Repaired production release tested December 7 | Merge `058ff6a333f757f72702019f34cd13bd9151a424`; deployment `dpl_DHpt2RyGcUqFhhr8M4SFkY6ohFAX`; production alias `https://campusvibe-theta.vercel.app/` at the recorded test time. The alias can later serve another revision. |

The six changed files are `backend/src/assistant.js`, `backend/tests/assistant-api.test.js`, `frontend/react-app/src/Assistant.jsx`, `frontend/react-app/src/assistant/ai-contract.js`, `frontend/react-app/src/assistant/use-assistant.js`, and `frontend/react-app/tests/gemini.browser.js`. Authentication, verified-email and consent requirements, private-history exclusions, admission/output limits and cancellation remain in place. The repair did not change billing, keys, dependencies or teammate documents.

## Recorded verification

Primary public receipt: [December 7 production verification on PR #223](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/223#issuecomment-7472035176).

| Method / tested revision | Recorded result | Limit |
|---|---|---|
| Frontend contract/runner and backend API checks on the repaired source | 5 frontend + 6 backend checks PASS. Commands: `npm run test:gemini --workspace frontend/react-app`. | Controlled unit/API fixtures; not real provider or human execution evidence. |
| Local Auth/Firestore emulator browser regression on `2149da9` | PASS: consent, short AI history, failed-question Retry without duplicate questions/local substitution, explicit local-helper recovery, persistence, cancellation/stale-response isolation, account isolation, and 1440/390/320 px layouts. Test entry point: `frontend/react-app/tests/gemini.browser.js` (also exposed by `npm run test:gemini-browser --workspace frontend/react-app`). The recorded isolated run used Auth port 19599, Firestore port 18580 and Vite port 5207 with `ACCOUNT_TEST_URL=http://127.0.0.1:5207`, `VITE_FIREBASE_EMULATORS=true` and matching Vite emulator-port settings. | Gemini replies were mocked; the private orchestration script was outside the repository. Windows/Node 20.18.0 and installed Chrome were used; exact browser version was not recorded. The first run timed out before chat assertions; the DOM-readiness adjustment and rerun passed. |
| Production build and whitespace check | `npm run build` and `git diff --check` PASS. | Existing large-chunk warning remains; reused local dependencies, not a fresh clean install. |
| Real Gemini preview requests on `2149da9` | 3/3 HTTP 200, each `source: gemini`, for greeting, general knowledge and a contextual follow-up. | Automated connection check on a supporting preview, not candidate rehearsal. |
| Real Gemini production requests on `058ff6a` | 3/3 HTTP 200; details below. | Automated connection check on the repaired release, not the November 18 candidate. |

| December 7 production question | Expected / actual | API duration |
|---|---|---|
| `Hi, how are you?` | Natural Gemini greeting / PASS | 3.496 seconds |
| `Explain why the sky is blue in two simple sentences.` | Relevant general-knowledge answer / PASS | 3.651 seconds |
| `Can you make that explanation even shorter?` | Shorten the preceding sky explanation, retaining context / PASS | 3.295 seconds |

All three production replies had empty event-card lists. These live checks used disposable administrator-verified fixtures, removed afterward with their usage records; they do not prove email delivery, manual student login or an independent teammate test. Production request timestamps were 13:43:10-13:43:24 KST. No live web-search capability is claimed.

## Separate peer-review contribution

On December 8 KST, `prachi2061` [approved Devyana's PR #221](https://github.com/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/pull/221#pullrequestreview-6224341208), reviewing exact head `cf2604d7a76846f6e7758346af1d362fff3e37ed`. Eight local automated Assistant/Suggest page-theme-viewport combinations passed (light/dark, 1440/390 px), with theme persistence, chat/input and draft recovery checks. This is Prachi's review/verification contribution; the CSS implementation remains attributed to `DevyanaCT`. It is not a new runtime result for the frozen candidate or a whole-MVP sign-off.

## Frozen candidate and outstanding final approval

The existing frozen reference remains **`e5f1888aa4600ac2013d6bda34a55554ba68195f`**, tag **`mvp-candidate-2026-11-18`**, deployment **https://campusvibe-fnh5f79me-campus-vibe.vercel.app/**. Its GitHub [deployment record](https://api.github.com/repos/CapstoneDesign-Fall2026-UlsanCollege/Team_4_Capstone_project/deployments/7861261466) binds the URL to that SHA. The tag binding was checked on December 9; this metadata check is not a new runtime pass or a confirmed final presentation setup.

**Final presentation-candidate confirmation: PENDING. Complete team rehearsal on that candidate: NOT RECORDED. Final unconditional approval: PENDING in #177.** The current [Final Demo Script](../../Final-Demo-Script.md) explicitly leaves complete-team rehearsal unconfirmed. An earlier individual rehearsal, the Gemini repair, and the CSS review do not supply that missing team result.

**Prachi's next action before an approval claim:** retain or explicitly replace the selected reference through the team's decision, and record the exact presentation deployment URL/full SHA in #177. Link a complete rehearsal on that same revision with actual tester/participants, date, device/browser, full core path, expected/actual outcome, actual duration, fallback revision/result, issues and next owners. Preserve any NOT RUN/blocked result and obtain actual team decisions plus accepted limitations; do not manufacture sign-offs or move the tag. Keep existing follow-up responsibilities in the [Final Readiness Checklist](../../Final%20Readiness%20Checklist.md).

The frozen core remains Landing → verified login → Dashboard → Discover/search/category → Event Details, with session/logout and empty-search recovery. The newer Gemini release is supporting work and is excluded from candidate evidence unless the team explicitly selects a replacement revision and records the affected checks and rehearsal. This receipt records contribution evidence only; it does not approve the MVP.
