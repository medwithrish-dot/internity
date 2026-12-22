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
- [ ] Verify, count and document handover

Original practice only. No employer assessments, private imagery, reports or applicant records in the bank. New content remains for founder review before publication.
## Initial content checks

70 original exhibit exercises across five cases including a 30-question acquisition mock. 25 initial explanations paired with 25 technical self-practice prompts, reused as application cards. No additional count for follow-ups. Starter tests cover formula checks, navigation IDs, 300 case draws and answer redaction. Local preview only pending founder review.

Definition reading list for reviewers. The worked cases and language are original.

- [NYU Stern valuation](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/lectures/val.html) and [financial measures](https://pages.stern.nyu.edu/~adamodar/New_Home_Page/definitions.html)
- [SEC financial statements overview](https://www.sec.gov/about/reports-publications/investorpubsbegfinstmtguide)
- [Penn State regression](https://online.stat.psu.edu/stat800/Lesson08)
- [Options Industry Council on Greeks](https://www.optionseducation.org/advancedconcepts/understanding-options-greeks)
- [OpenStax on CAPM](https://openstax.org/books/principles-finance-2e/pages/15-3-the-capital-asset-pricing-model-capm)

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

## Checkpoint 7 inventory

Local assessments rise from 520 to 940. The 420 additions comprise 200 IB calculations in ten topics (10 Easy, 91 Medium, 99 Hard), 70 numerical questions (2 Easy, 34 Medium, 34 Hard) and 150 timetables (25 Easy, 76 Medium, 49 Hard). One timetable is hand-authored and 149 generated with different constraint patterns. All 150 have exactly one solution under independent backtracking. Generated puzzles are separate from authored families. No extra count for shuffles, hints or follow-ups.

Interview bank rises from 105 to 205 in preview. 100 short concepts each provide a separate application interview prompt. The two-sided study deck reuses this material for 200 recall and application prompts. The 100 interview prompts include 25 investment banking, 11 M&A, 9 private equity, 2 asset management, 15 sales and trading, 19 quant, 6 risk, 6 actuarial and 7 general finance. Review state is pending founder verification throughout. All financial examples use simplified teaching assumptions.

## Remaining work

The brief's coverage goals exceed these checkpoints. Add 230 exhibit items and 35 collections, prioritising population, training, logistics and budget reconstruction. Add deeper quant, markets and IB interviews, 150 more glossary entries and 300 more flashcards. More work remains on question-specific distractor feedback, automatic alternative grading, full dialogue branching, live two-way voice, advanced widgets, visual editors for arbitrary grids and rubrics, per-item timing, pack scheduling and historical difficulty audit. No promise of copyright clearance. The founders should check factual assumptions, originality and wording before any release.
