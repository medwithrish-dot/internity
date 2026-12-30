# Internity delivery checklist

Checked 30 December 2026. Ticks indicate implemented features. Live checks and limits are listed separately.

## Finding a route
- [x] Homepage explains internships, insight programmes and graduate applications. Leads with personal feedback, exercises and games. No promise of a job.
- [x] 60 available career paths and 12 paused Technology paths, including specialist actuarial, law and engineering options. Employer suggestions include Magic Circle and US firms. See lib/careerPaths.ts and tests/employer-search.test.mjs.
- [x] Plans link CV research, assessments, video prompts, interviews and assessment centres. Law starts with written applications. See lib/planProgram.ts.
- [x] Free CV workshop and specialist evidence prompts. See tests/cv-roles.test.mjs.
- [ ] Check every employer, office and scheme against its latest application form. Directory entries and original practice cases do not establish what a firm currently asks.

## Assessments and study
- [x] Starter papers have 20 questions, worked answers and fresh draws. Engineering progression uses 4 easy, 10 medium, 4 hard and 2 very hard. Random draws can overlap.
- [x] Premium practice currently offers 8,760 prompts. There are 3,500 available technical drills and 5,260 mathematical logic problems. These include generated variants. One set contains ten questions. See lib/drillCount.ts and tests/logicBank.test.mjs.
- [x] The latest 500 sets vary routes, instructions, switches, approval dependencies, force balances, returns, allocations, reserves, probabilities and geometry. Focused mocks rotate in a new family every third paper. Set selection shows 30 links at a time. Questions are generated on demand.
- [x] Tables, grid diagrams, lever directions, calculator guidance and illustrated answer review where relevant. See app/mocks/Visual.tsx and Assessment.tsx.
- [x] 100 focused papers and interview sets per specialist law and engineering path, with shared practice families. See tests/focused.test.mjs.
- [x] 35 available free courses. Search titles and summaries, jump to matching lessons, filter courses in progress and resume in this browser. The six Technology courses and coding practice are temporarily closed. See tests/learn-courses-browser.mjs.
- [x] Behavioural and technical starter video prompts share a rolling 24-hour window across paths. See tests/videoWindow.test.mjs. Review, transcript availability and recording depend on browser capabilities.
- [ ] Further editorial variety and worked visual examples. Prompt uniqueness is checked automatically. It does not measure the number of distinct reasoning methods or certify every solution by hand.

## Firm writing
- [x] Ten general starter tasks and six further workshop tasks across 13 law paths. Programme guides cover 51 routes across 33 organisations. The editor counts words or characters and supports custom limits and text download. Published caps are labelled separately from practice targets. Eight matched firms add a case, changed instructions and a handover. See lib/lawRoutes.ts and the source links on each programme. See lib/firmWriting.ts and tests/law.test.mjs.
- [Clifford Chance](https://jobs.cliffordchance.com/how-we-hire-london) — Purchase price note. Prepare for a written task linked to a case interview. Keep a record of the assumptions you may have to defend.
- [Slaughter and May](https://www.slaughterandmay.com/careers/early-careers/apply/the-interview/) — Challenge an editorial. Practise written analysis and prepare to discuss an article from more than one perspective.
- [Linklaters](https://www.linklaters.com/en/careers/early-careers/your-application) — Supplier transition. For a written case followed by interviews, prepare both a business recommendation and an example of your own judgement.
- [A&O Shearman](https://careers.aoshearman.com/en-gb/london-training-contract) — Funding presentation. Use a written outline to rehearse a short commercial case presentation for the London training contract.
- [Freshfields](https://ssl.freshfields.com/uktrainees/ebrochure/files/assets/basic-html/page21.html) — Correct a client update. An earlier trainee brochure describes a short writing exercise. Check the current invitation before choosing a practice format.
- [Weil](https://ukrecruiting.weil.com/application-process) — Bid comparison. Use the case study to practise weighing an opportunity against execution risk.
- [Willkie](https://www.lawcareers.net/Solicitors/Willkie-Farr-Gallagher-UK-LLP) — Reconcile evidence. Practise concise written analysis. Check the firm’s latest recruitment information alongside this third-party profile.
- [Herbert Smith Freehills Kramer](https://careers.hsfkramer.com/global/en/uk/early-careers/faqs) — Evidence triage. Plan for case and scenario questions by rehearsing how new information changes a decision.

For independent maths preparation see [UAT-UK](https://esat-tmua.ac.uk/prepare/) and [British Physics Olympiad](https://www.bpho.org.uk/bpho/a2-challenge.html). The puzzles use original scenarios and data.

## Games and account scope
- [x] Signal Dock, Daybreak, Pin Point, Air Reserve, River Call and other training modes have dedicated rules and coaching. Daily Signal Dock deducts five seconds per miss. Daily uses a two-minute attempt with game-specific scoring separate from ordinary practice. See tests/daily.test.mjs and tests/games.test.mjs.
- [ ] Global ranking, database and payment work paused by request. Live device limits and cross-device enforcement were not reverified here. No Max tier requested.
- [ ] Full production load test and authenticated end-to-end checks remain open. Public spot checks cover the bank total, a matched law firm and free lessons. Local browser tests cover both phone and desktop workshop layouts.
