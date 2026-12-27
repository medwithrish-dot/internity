# Local QA · 19 December 2026

Windows, Node 24.22.1, npm, Chrome and isolated guest and account fixtures. No hosted migrations, customer purchases, external AI requests or deployment.

| Check | Outcome |
| --- | --- |
| npm run typecheck | Passed |
| npm run lint | Passed without warnings |
| npm test | 42 passed, 0 failed |
| npm run build | Next.js production build passed |
| npm run smoke | Chrome passed with two isolated browser contexts |
| npm run test:games | All 13 scored games in Chrome with real timers, plus desktop practice checks |
| npm run test:library | Passed. Checked compact onboarding, navigation, manual exercise selection, review history, focus mocks and mobile pricing. |
| npm run test:flows | Passed including synthetic camera and 360px checks |
| npm run test:auth | Passed against production build with simulated Supabase and AI services |

The initial scoped lint baseline had four errors and two warnings. Early validation found the wrong local font import, hook dependency and recording ref problems, an overly strict browser locator, a SQL test-fixture quoting error and a mobile illustration overlap. These were corrected. Node may emit a module-detection warning in tests.

- The generator suite checks 300 seeds over the finite variant set and verifies IDs, exact prompt uniqueness, options, selected maths and table calculations. It tests random walk boundaries, crate recursion and three-dice enumeration. More independent derivations are required.
- Assessment tests cover exam redaction, late answers, skipping, locking and scoring. Browser checks cover launch, answering, bookmarking, refresh, explanations, navigation, submission, guest quota and disabled routes. A separate guest could neither export nor delete the first guest’s session.
- Full game blocks were simulated for 100 seeds per game. A separate set of tests checked answers against the displayed prompts for 50 seeds per game. Historical keys, invalid counts, duplicate indices, implausible latency, interruptions, false starts and resubmission have regression tests.
- Automated Chrome sessions completed all 340 scored rounds across 13 games at a 360px viewport using real timers, taps and keyboard input. Reports matched the expected results, including a deliberately wrong Priority Grid answer that reopened with the same job durations and deadlines. Desktop checks covered a six-round set, retrying a mistake, a fresh set, loss of focus, a timeout and a premature input. These tests use browser emulation. Physical devices and assistive technology still need field testing.
- The interview smoke test covers typed rehearsal and self-review. Evidence fixtures reject absent quotes, invalid ratings and blank text. Live AI, device recording permissions, failure recovery and prompt-injection resistance still need manual validation.
- PGlite ran the migration against a synthetic baseline with mocked auth.uid(), permissive earlier read policies and two user IDs. It checked restrictive read policies, blocked writes and direct session/content access, quota and cooldown. This cannot establish the grants or data integrity of the deployed project.
- Desktop and mobile homepage and desktop practice screenshots reviewed locally. Mobile horizontal overflow checked on 12 routes at 375px. Screen reader, high contrast, zoom, tablet and browser matrix remain.

## Question library and pricing

The 520 exercises give 2,038 distinct prompt strings across the twelve variants. Tests check option lengths, answer availability, all manually selected batches, review prioritisation, alternative draws and selected independent numeric derivations. Practice tests cover all 32 new table questions, 12 shape matrices, four constraint scenarios, answer variation, retired IDs and progress across resumed sessions. The shape sequences and reading claims still need external subject review. Avoid treating variants as independent evidence.

The checkout guard accepts a GBP 799 pence recurring monthly price and rejects mismatched amounts, intervals, billing models and currencies in fixtures. Verify the actual test price, customer portal and end-to-end webhook delivery before selling. No conversion figures are available.

## Additional checks

- The notebook tests reject unexpected fields, unsafe application links, impossible dates, repeated summaries and malformed progress. A second guest could not export the first guest's workspace. An outdated revision returned 409. PGlite applied the migration twice against a clean fixture and verified default free profiles and server-only notebook access.
- The Python tests run all 45 reference solutions, check that every starter fails at least one case and verify the output of 10 walkthroughs. Each case runs in a fresh MicroPython instance. The browser checks cover CodeMirror, completion sync without student code, worker cancellation and timeout, old challenge links and a Premium preview. The worker checks the integrity of the WebAssembly file it loads from the application origin.
- Chrome exercised role selection, application creation, editing and deletion, interview practice, a synthetic camera, answer retry, bookmarking, a follow-up, saving an answer-free summary, guide completion and local STAR drafting. Small-screen checks include new routes at 360px.
- The signup fixture uses the installed Supabase SDK with a temporary loopback service for signup, PKCE callback, login, logout and recovery. It uncovered an absolute redirect that changed the loopback hostname. Callback and logout use relative redirects. A fixed inference response also tested consent, credit reservation, quoted evidence and the follow-up field. The production browser test executes the first coding challenge through the worker.

## Before releasing

1. Review the migration and real profile triggers, backfill missing profiles, test sign-up, recovery and two staging accounts. Verify existing storage bucket permissions independently. Check HTTPS origins behind a reverse proxy.
2. Test signed Stripe events, duplicates, portal changes, pricing and cancellations using test credentials. Pilot AI feedback on consenting, synthetic examples. Verify staff publishing and unpublishing under real staging identities.
3. Add guest abuse controls, export throttling, retention jobs, full account erasure and a reviewed privacy process. The dashboard shows the latest 100 sessions. Session export covers current practice records, excluding older attempts and external billing data. Guest cookie expiry does not purge stored records. Daily units are reserved on creation and starts are not deduplicated across network retries.
4. Review question keys, rubrics, full accessibility, game measurement and licensing. No psychometric or legal clearance is asserted. See the implementation checklist for remaining product gaps.
