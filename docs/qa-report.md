# Local QA · 17 December 2026

Windows, Node 24.22.1, npm, Chrome and isolated guest mode. No hosted migrations, customer purchases, external AI requests or deployment.

| Check | Outcome |
| --- | --- |
| npm run typecheck | Passed |
| npm run lint | Passed without warnings |
| npm test | 20 passed, 0 failed |
| npm run build | Next.js production build passed |
| npm run smoke | Chrome passed with two isolated browser contexts |

The initial scoped lint baseline had four errors and two warnings. Early validation found the wrong local font import, hook dependency and recording ref problems, an overly strict browser locator, a SQL test-fixture quoting error and a mobile illustration overlap. These were corrected. Node may emit a module-detection warning in tests.

- The generator suite checks 300 seeds over the finite variant set and verifies IDs, exact prompt uniqueness, options, selected maths and table calculations. It tests random walk boundaries, crate recursion and three-dice enumeration. More independent derivations are required.
- Assessment tests cover exam redaction, late answers, skipping, locking and scoring. Browser checks cover launch, answering, bookmarking, refresh, explanations, navigation, submission, guest quota and disabled routes. A separate guest could neither export nor delete the first guest’s session.
- Full game blocks were simulated for 100 seeds per game. Tests check result consistency, invalid counts, duplicate indices, implausible latency, interruptions, false starts and resubmission. Chrome completed Signal Dock with rapid keyboard input to exercise premature responses. Full manual play of the other games remains.
- The interview smoke test covers typed rehearsal and self-review. Evidence fixtures reject absent quotes, invalid ratings and blank text. Live AI, device recording permissions, failure recovery and prompt-injection resistance still need manual validation.
- PGlite ran the migration against a synthetic baseline with mocked auth.uid(), permissive earlier read policies and two user IDs. It checked restrictive read policies, blocked writes and direct session/content access, quota and cooldown. This cannot establish the grants or data integrity of the deployed project.
- Desktop and mobile homepage and desktop practice screenshots reviewed locally. Mobile horizontal overflow checked on 12 routes at 375px. Screen reader, high contrast, zoom, tablet and browser matrix remain.

## Before releasing

1. Review the migration and real profile triggers, backfill missing profiles, test sign-up, recovery and two staging accounts. Verify existing storage bucket permissions independently. Check HTTPS origins behind a reverse proxy.
2. Test signed Stripe events, duplicates, portal changes, pricing and cancellations using test credentials. Pilot AI feedback on consenting, synthetic examples. Verify staff publishing and unpublishing under real staging identities.
3. Add guest abuse controls, export throttling, retention jobs, full account erasure and a reviewed privacy process. The dashboard shows the latest 100 sessions. Session export covers current practice records, excluding older attempts and external billing data. Guest cookie expiry does not purge stored records. Daily units are reserved on creation and starts are not deduplicated across network retries.
4. Review question keys, rubrics, full accessibility, game measurement and licensing. No psychometric or legal clearance is asserted. See the implementation checklist for remaining product gaps.
