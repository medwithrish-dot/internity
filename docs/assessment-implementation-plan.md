# Internity implementation plan

Baseline 17 December 2026. Next 16.1.6 App Router, React 19.2.3, TypeScript, npm, Tailwind 4, Supabase SSR, Stripe. No root agent instructions or tracked migrations. Starter README. Existing working tree includes edits to StageAccordion and CV upload, plus three unrelated untracked project folders. Leave these intact. Work in the current tree, isolate by explicit path staging after review. Baseline scoped ESLint reported four errors and two warnings.

- Replace the homepage and shared navigation in response to the redesign request. Keep working routes, rebuild guide links and authentication, add beginner journeys.
- Replace six repetitive numerical items and one test stub in the active player with versioned families, private solutions, reproducible marking and review. Retain historical rows.
- Replace both client-scored attempt endpoints, fix cookie refresh, recovery routing and subscription reconciliation. Block unstaffed CV endpoints before upload. Add additive, server-only Supabase session storage with ownership checks and quotas. Test using isolated fixtures. No production access.
- Add games with recorded responses, reports, private history and targeted practice. Build interviews with local rehearsal first and opt-in server coaching.
- Validate content, build, browser journeys and migration. Document measured coverage and launch gaps.

Source map: app for routes and UI, components for interactive views, lib for engines and adapters, supabase for migration, tests for fixtures, docs for QA. Existing tables inferred from queries are profiles, question_attempts and cv_submissions. Verify actual constraints in staging before rollout.

## Implementation checkpoint

- Replaced the landing page, navbar and shared styles with responsive layouts and custom SVG. Reworked all primary routes. Added Learn and retained older guide, practice, tutor and video-interview entry points. Old subsection links lead to category setup. Unverified mentor listings and the previous CV sales flow are unavailable. Removed the superseded hard-coded bank, client player, practice cards and promotional banner. The prior tracked versions are recoverable from Git. Existing StageAccordion edits remain untouched and the modified CV handler is retained behind a disabled guard.
- Added server-marked v1 assessments, guest practice, mixed career presets, hints, timed sessions, versioned saves, private reports and printable review. Existing question_attempts records remain in place. New sessions capture immutable questions and changing responses in one revision-controlled document. Only server code reads full items. A transaction reserves daily units and inserts a session. Each update matches owner, ID and revision. Duplicate final submissions return the saved result.
- Added 13 short games, a shared event engine, trial summaries, personal comparisons, saved questions, weakest-skill links and basic progress history. Added text rehearsal, device-local recordings and optional AI feedback. Added an allowlisted staff review route for custom multiple-choice questions with draft and publication history.
- Updated authentication, cookie propagation, recovery, billing routes, disabled unstaged checkout and separated local test fixtures. See README and QA before considering rollout. This continuation is local. The database migration and hosted rollout remain separate.

## December 18 continuation

- Introduced UK application tracking, personal goals, weekly activity, a refreshed home page, interactive sampler, game previews and a server-owned workspace. The workspace uses revision checks and is included in data export. Guide completion, role-specific practice and the dashboard are linked.
- Added the eight-chapter coding handbook, 19 practice challenges, independent browser runner and four hackathon briefs. Expanded interview practice to 105 prompts, eight role packs, STAR drafting, self-review, a recorded rehearsal flow and optional summary history.
- Added a temporary loopback account fixture for isolated checks. See the README for setup. The last previously published code is separate from this working tree.

## Continuation checklist

1. Finish staging validation and privacy work in qa-report.md. Test concurrency, offline recovery, storage cleanup, double starts and stale tabs. Add paid-plan quota overrides and complete account management.
2. Expand expert-reviewed original content to the requested quotas. Add remaining interactive answer types, editable charts, spaced revision, provider references, independently reviewed workplace rubrics and a separate work-style reflection section. Extend staff tools with CSV, batch validation and audit comparisons.
3. Implement the nine remaining games, deeper task-specific scoring, accessible alternatives, training plans and longitudinal trends. Pilot with consenting students before making any measurement claims.
4. Expand technical references, multi-turn follow-up grading, accessible transcription and aggregate coaching. Run staged provider tests. None of these extensions is represented as finished.
