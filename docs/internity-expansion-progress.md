# Internity expansion

Baseline on main at 06504eb. 43 passing unit tests. The typecheck also picked up an unrelated untracked project, now excluded like the two existing exclusions. Leave all three directories untouched. No live data or hosted settings in scope.

| Built-in exercises | Easy | Medium | Hard | Expert |
|---|---:|---:|---:|---:|
|Numerical|15|43|35|0|
|Quant|3|20|25|11|
|Verbal|24|54|21|0|
|Critical|0|11|45|0|
|Abstract|10|14|20|0|
|Deductive|1|24|31|0|
|Judgement|0|21|19|0|
|Technical|4|52|17|0|

520 exercise IDs, 2,038 prompts including number variants. 105 studio prompts. Excludes any private Supabase additions. Existing sessions snapshot questions in prep_sessions. The service-only prep_content table supports append-only staff revisions. Keep the original allowance, role and coaching checks.

- [x] Inventory and baseline
- [x] Exhibit practice and assessment, review, timing and difficulty selector. Ten calibration questions pass the new tests and typecheck. Try /practice?cat=0&skill=Advanced%20data%20interpretation in local preview.
- [x] Logic grids and independent verification
- [x] Learn glossary and initial interactive examples
- [x] Technical self-review and 200 original IB calculations
- [x] Founder revisions, bulk levels, draft imports and aggregate evidence
- [x] 335 exhibit items, 40 collections, 24 sprint questions and 26 reasoning items
- [x] Statement, DCF, holding period, option, portfolio and regression examples plus a virtual quote exercise
- [x] Verify, count and document handover

Original practice only. No employer assessments, private imagery, reports or applicant records in the bank. New content remains for founder review before publication.
## Initial content checks

70 original exhibit exercises across five cases including a 30-question acquisition mock. 25 initial explanations paired with 25 technical self-practice prompts, reused as application cards. No additional count for follow-ups. Starter tests cover formula checks, navigation IDs, 300 case draws and answer redaction. Local preview only pending founder review.

Definition reading list for reviewers. The worked cases and language are original.

- [NYU Stern valuation](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/val.html) and [financial measures](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/definitions.html)
- [SEC financial statements overview](https://www.sec.gov/about/reports-publications/investorpubsbegfinstmtguide)
- [Penn State regression](https://online.stat.psu.edu/stat800/Lesson08)
- [Options Industry Council on Greeks](https://www.optionseducation.org/advancedconcepts/understanding-options-greeks)
- [OpenStax on CAPM](https://openstax.org/books/principles-finance-2e/pages/15-3-the-capital-asset-pricing-model-capm)
- [Ohio State on continuous yields, calls and sensitivities](https://math.osu.edu/~ban.1/5632/black_scholes.pdf) and [Stanford on portfolio risk](https://www-leland.stanford.edu/~wfsharpe/mia/rr/mia_rr5.htm)

## Local preview and release

Use Node 24. With dependencies installed, run the following in PowerShell.

```powershell
$env:INTERNITY_LOCAL='1'
npm.cmd run dev -- --hostname 127.0.0.1 --port 3210
```

Do not use that flag on a hosted site. The existing guest limit is five questions a day. A longer mock requires the matching allowance. No new migration, keys, price or account changes. Hosted approval uses the existing prep_content table and INTERNITY_EDITOR_IDS allowlist. Nothing was pushed, deployed or published. Built-in assessments and interview prompts retain their original identifiers. The hosted bank stays at baseline until a founder approves material. Local previews include all drafts.

### Five minutes as a student

1. Open /practice/library, select Investment banking, choose a topic and start one exercise. Enter a number and open the explanation. Close with Escape and check your draft. Submit and review the working.
2. Open /practice?cat=0&skill=Advanced%20data%20interpretation. Choose Harbour Lane, explore and compare exhibits. Set one or two questions. Try Exam, save a question, refresh, finish and review highlighted evidence.
3. Open /practice/library?cat=5&skill=Logic%20grids. Select a puzzle. Mark a square and undo. Only the final timetable is graded. Working marks and notes stay in the current tab.
4. Search /learn for R squared or EBITDA. Try a flashcard, change an example under Go deeper, and open Ask me in an interview. Self-review is the student's own assessment. Typed answers stay in the tab unless the student explicitly requests coaching or downloads them.

### Five minutes as a founder

1. Use a private staging editor account and /admin/content. The local guest adapter deliberately denies access. Review and release shows original pending content. Search a case name, inspect the workings, select the items, record the source and reason, and review the version preview before approving. Approve the relevant Learn cards as well for linked support and interview prompts.
2. Under Approved or Built in, select one or more items, choose Medium, enter a reason and inspect the before/after preview. Publish to append revisions. Republish an earlier version to restore it or withdraw an override to restore built-in difficulty. Older sessions use their own snapshots.
3. For a new multiple-choice item, use a fresh lower-case reference, source and the question template. The answer must match one option exactly. Save a draft first. Alternatively download CSV or linked JSON, retain the headers or object structure, preview errors and import drafts. Use the version picker for edits. Repeated imports skip matching first revisions. The API limit is 64,000 bytes per request.
4. Evidence shows attempts, distinct learners, first-attempt accuracy, skips and common option errors by version, assistance and mode within the latest 500 sessions. Interpret this as a sample. Older attempts lack help markers. No elapsed time per item is inferred from interrupted sessions.

## Handover inventory

The local assessment bank grows from 520 to 1,255 exercise IDs. Including the original numerical variations gives 2,773 prompts. The interview library adds 100 technical prompts, from 105 to 205. These figures exclude any content already stored privately by founders.

| Added assessment section | Easy | Medium | Hard | Total |
|---|---:|---:|---:|---:|
| Advanced data interpretation | 2 | 120 | 213 | 335 |
| Investment banking calculations | 10 | 91 | 99 | 200 |
| Logic timetables | 25 | 76 | 49 | 150 |
| Estimation | 3 | 14 | 7 | 24 |
| Data sufficiency | 0 | 9 | 11 | 20 |
| Conditional reasoning | 0 | 5 | 1 | 6 |
| Total | 40 | 315 | 380 | 735 |

- 586 individually authored assessment tasks. The remaining 149 are generated timetables from one constraint engine with different clue patterns. The first timetable is hand-authored. Independent backtracking finds exactly one answer for each of the 150. No extra count for changing the seed, order or names.
- 40 fictional exhibit collections and 10 IB calculation topics. Of the 335 exhibit exercises, 300 cite cells or tables from at least two exhibits and 35 use a single table. Tests check IDs, normalised case wording, answer shapes, references and independent numerical controls. They do not independently prove every calculation or wording choice. Full-length 30-question single-case practice is available with Harbour Lane and a sufficient allowance. Other collections offer shorter sets. Across cases permits mixed practice.
- 100 short glossary explanations each have a separate application interview prompt with an answer and probe. The deck reuses these for 200 recall and application flashcards. The interview additions cover 25 investment banking, 11 M&A, 9 private equity, 2 asset management, 15 sales and trading, 19 quant, 6 risk, 6 actuarial and 7 general finance. Branching uses a self-check count, a concept-specific probe and special paths for EBITDA and regression. Follow-ups, examples, flashcards and simulations add zero to question totals.
- 835 additional question IDs overall including 149 generated variants, or 686 authored tasks including interviews. All additions are pending founder review. Zero new hosted releases or database writes. The examples use simplified, fictional assumptions. No photo, provider name or assessment text was imported. Originality and suitability still need human review before release.

### More places to try

- /practice?cat=0&skill=Estimation supports 30, 60 and 120 seconds for the whole set. Timed starts use Exam. Learn is untimed. Timed requests for immediate marking are rejected server-side.
- /practice?cat=0&skill=Data%20sufficiency includes all five two-statement outcomes. /practice?topic=1 includes the eight-round synthetic order book when the quote concept is available. Nothing is traded and there is no real money.
- /learn?term=statements, /learn?term=dcf, /learn?term=irr, /learn?term=call, /learn?term=diversification and /learn?term=regression open the worked examples under Go deeper.
- /interviews/questions?topic=Technical filters the new prompts by career path. Existing AI requests still require the account, configuration and allowance checks.

## Remaining work

1. Review the 40 cases before releasing them. From the repository root run `node --test tests/sectors.test.mjs tests/expansion.test.mjs` and compare a full Harbour Lane attempt with the founder preview. The next content pass should independently recompute each answer, review the difficulty ratings against real evidence, check structural near-duplicates, identify questions that disclose each other and add distractor-specific feedback and targeted retries. Run `node --test tests/grids.test.mjs` after changing the puzzle generator.
2. The 1,500 goal is unfinished. Against the brief's primary categories there are 300/300 multi-dataset items, 150/150 grids including generated puzzles, 200/200 IB calculations, 25/300 strictly IB-tagged interviews, 19/400 quant and 15/150 markets. The other 41 interview prompts and 85 additional assessment items are additional coverage outside those categories. Add 150 glossary entries and 300 more recall/application cards to reach the study targets. Prioritise deeper IB chains for spring weeks, internships and graduate roles.
3. Extend the model inputs to support dated intermediate distributions and richer scenario assumptions. Add more chart formats with accessible alternatives, deeper guided logic steps and the full arbitrary-clue editor. Complete bespoke follow-up trees, reasoning rubrics, stage-specific mocks, live two-way voice, transcript correction and partial-credit marking. No claimed analysis of unprocessed recordings.
4. Founder tools still need arbitrary chart, pack, timetable and interview rubric editing, timed release scheduling, per-item active timing, configurable evidence thresholds and broader historical difficulty review. Current analytics use up to 500 recent sessions. Review local drafts in private staging before approving. No migration is required for these changes.
## Check results

Local testing on Node 24 with Chrome and the repository's loopback fixture settings from README.

- `npm.cmd test` passed 63 tests including migrations on test data, generated grid uniqueness, account boundaries, duplicate imports, mathematical examples, estimation and the multi-exhibit count. `npm.cmd run lint` and `npm.cmd run typecheck` passed.
- `npm.cmd run build` passed with 52 pages. The local preview runs with `$env:INTERNITY_LOCAL='1'` and `npm.cmd run start -- --hostname 127.0.0.1 --port 3210`. This is a fixture build. Rebuild in the normal hosting pipeline using that environment's own configuration.
- `npm.cmd run smoke`, `npm.cmd run test:flows`, `npm.cmd run test:games`, `npm.cmd run test:library`, `npm.cmd run test:auth` and `node tests/expansion-browser.mjs` passed in Chrome. The auth fixture checks founder release, draft imports, access gates, account flows and simulated coaching. The last 35 additions changed case content only. The bank and expansion suites were run again after rebuilding.
- Earlier checks caught a stale development module, a filename collision with the founder analytics module and a test selector that did not identify the skill dropdown. The filename collision was removed, the analytics module restored and the selector corrected. The fresh production build was used for browser verification.
- No live Supabase, Stripe, email or AI integration was tested or changed. No production migration, credentials or candidate data were used. The service tests use local substitutes. The static and browser checks do not constitute independent financial, accessibility or copyright review.
