# Internity

A UK student practice app. Next.js 16, TypeScript, React, Supabase and Stripe. This is a development preview. No live services are needed to try guest practice.

## What to try

1. [Browse 520 exercises](http://127.0.0.1:3210/practice/library). Start from [Practice](http://127.0.0.1:3210/practice) to choose a skill or mix topics. In the bank, filter by subject, skill, difficulty or progress. Practise one exercise or build a set. The eight subjects include 2,038 prompts counting number variants. After submitting answers, try a [focus mock](http://127.0.0.1:3210/assessments). This Premium option is unlocked in local preview.
2. [Set a goal](http://127.0.0.1:3210/onboarding), add an [application](http://127.0.0.1:3210/applications) at the interview stage and visit the [dashboard](http://127.0.0.1:3210/dashboard). The sector, time available and next stage shape the practice links. Dates are London calendar days. There are no automatic reminders.
3. [Choose an interview](http://127.0.0.1:3210/interviews), [draft a STAR answer](http://127.0.0.1:3210/interviews/stories), record a take, try a follow-up and save an optional summary. Recordings and typed answers stay in the tab unless you choose to download your text or request remote coaching for a typed answer.
4. [Open Code lab](http://127.0.0.1:3210/coding). The editor uses CodeMirror. A separate browser worker runs Python in MicroPython WebAssembly with time and output limits. The editor, reference solutions and exercise checks are study aids. Completions are client-reported and unsuitable for verified grades. [Hackathon briefs](http://127.0.0.1:3210/coding/hackathons) include checklists, sample data and pitch rehearsal.
5. [Browse the arcade](http://127.0.0.1:3210/games). Play the ten-game circuit, open the [skills profile](http://127.0.0.1:3210/games?game=Profile) or choose an exercise by skill or provider. The reasoning, trading and interview labs work without a saved session. The original drills and their account reports remain available. See [the scoring guide](docs/game-design-and-scoring.md).

## Python course

[Open the course](http://127.0.0.1:3210/coding/course) for eight sections from first functions to a shortlist project. All notes and worked examples are free. The first exercise and mock plus two challenges in each track are free. The remaining exercises and mocks require a Premium profile.

Each section has notes, a worked example, an exercise and a four-mark mock. Pass every practice check to open the mock. Passing the mock requires three marks including the coding mark. Retakes preserve the highest score and any previous pass. Progress and scores use the existing notebook table. Code drafts stay in the tab and are lost on reload. The course endpoint grades quiz choices, accepts the browser's coding result for self-study and checks the plan before saving. The production fixture in `npm run test:auth` exercises all eight sections with simulated accounts.

See [daily game ideas](docs/daily-game-ideas.md) for four concepts and a proposed pilot.

## Local preview

Use Node 24 and npm. From this directory in PowerShell, run the following commands.

```powershell
npm ci
$env:INTERNITY_LOCAL='1'
npm run dev -- --hostname 127.0.0.1 --port 3210
```

[Open the app](http://127.0.0.1:3210). The local flag disables remote authentication, checkout and coaching. Guest sessions are stored as files in the ignored .internity directory. All games are unlocked in this preview. Each new browser profile has five assessment questions daily. A clean browser context gives you a fresh preview identity. Use fictitious data. The file adapter is for one local development process only. Never set this flag on a hosted site. Leave existing private env files untouched.

From a second terminal in the same directory, with the same local flag, run these checks.

```powershell
npm run typecheck
npm run lint
npm test
npm run build
npm run smoke
npm run test:flows
npm run test:library
npm run test:games
```

Smoke uses installed Google Chrome and the isolated development server on port 3210. PGlite tests PostgreSQL in memory. The content bank runs in server code, with no seed command. The Node test runner may warn about module detection for TypeScript. Lucide provides icons and Fontsource bundles DM Sans locally. Prettier is for consistent formatting.

## Configure a private staging environment

1. Use a separate Supabase project. See [.env.example](.env.example) for the names. Set INTERNITY_LOCAL to 0 and INTERNITY_DB to supabase. In dev, omitting the database setting selects file storage. For an entirely offline run always set INTERNITY_LOCAL to 1. Use only Internity credentials and keep all secrets server-side.
2. Inspect [the migration](supabase/internity.sql) against the actual schema before applying it. It can create the minimal profiles and question_attempts tables in a new Supabase project. Existing tables must already have compatible columns. It also adds prep_notebooks. Run the migration before serving this revision to signed-in or returning guest users. Back up policies, grants, profile triggers and data. Resolve conflicts with any existing profile trigger or required columns. Check legacy user and storage grants including column-level grants. New rows use the existing profile ID. Prior attempts remain historical since the old schema cannot represent a timed multi-item session.
3. Review and apply the SQL transaction to staging. New session, workspace, content and usage tables deny direct browser access. The app server filters by verified subject or hashed guest token. Test with two users and a guest. Set the site URL without trailing slash and allow the exact /auth/callback and /auth/callback?recovery=1 URLs in Supabase. Check sign-up, confirmation, password reset and sign-out. Review the 18+ signup boundary and policy with counsel.
4. Only approved staff UUIDs belong in INTERNITY_EDITOR_IDS, separated by commas. At /admin/content select a revision or paste one original multiple-choice item using the example structure. Verify the key and source before publication. Revisions are append-only. A withdrawal hides the custom item from new draws. Existing sessions retain snapshots.
5. The [pricing page](http://127.0.0.1:3210/pricing) offers £7.99 monthly and £79.99 yearly. Set STRIPE_PRICE_ID for 799 pence per month and STRIPE_ANNUAL_PRICE_ID for 7999 pence per year. Use active GBP recurring Stripe test prices on one Premium product (per unit, licensed quantity, interval count 1), test secret, signed webhook secret and a customer portal configured for cancellation. This code creates no Stripe prices. The checkout route verifies the price before creating a customer or session. If changing the offer, update lib/plans.ts and test the matching price before opening checkout. Check existing subscription mapping before replacing an existing price ID. Set NEXT_PUBLIC_SITE_URL to the preview origin. Only enable INTERNITY_CHECKOUT=enabled in an isolated Stripe test environment after reviewing the price and entitlements. Route checkout.session.completed and customer.subscription.created, updated and deleted events to /api/stripe/webhook. Check retries, cancellation, price changes and duplicate subscriptions. Use prices with no trial period. Only active subscriptions for the configured prices grant paid Premium access. Keep both IDs configured while subscriptions exist. Test changing intervals before payment and verify that an active subscription blocks a second checkout. No CV orders or uploads.
6. To test opt-in coaching, use an Internity-only OPENAI_API_KEY, an available Responses model supporting structured output in INTERNITY_AI_MODEL and a positive integer INTERNITY_AI_MONTHLY_LIMIT. Set project spending controls separately. Never include these secrets in a public variable. See [rubric](docs/ai-interview-rubric.md).
7. For a private preview, build with the staging environment, serve with npm start behind HTTPS and repeat the manual gates in [QA](docs/qa-report.md). No deployment or live database change has been performed. For rollback, stop new writes, restore prior code and reviewed grants, triggers and policies from backup together. Retain the new tables privately for recovery. Do not reopen the old unchecked scoring endpoints to public traffic.

See [implementation notes](docs/assessment-implementation-plan.md), [catalogue](docs/assessment-content-catalogue.md), [game scoring](docs/game-design-and-scoring.md) and [sources](docs/source-register.md).

## Public search pages

Use the final HTTPS origin in NEXT_PUBLIC_SITE_URL before building the public version. The sitemap is generated at /sitemap.xml. Local, HTTP and Vercel preview builds exclude all URLs. The site has no Google account connection. After deployment verify the public origin in Search Console and submit the sitemap. Search visibility remains up to the search engine.

## Automated account check without credentials

Use a separate PowerShell session with Node 24. These literal values point the browser and production build at a temporary loopback service. The test starts its own application on port 3212 and a local identity fixture on 34127. Its child process replaces external inference requests with a fixed test response. No live account, email or AI request is needed.

```powershell
$env:INTERNITY_LOCAL='0'
$env:INTERNITY_DB='supabase'
$env:NEXT_TELEMETRY_DISABLED='1'
$env:NEXT_PUBLIC_SUPABASE_URL='http://127.0.0.1:34127'
$env:NEXT_PUBLIC_SUPABASE_ANON_KEY='fixture-only-guest'
$env:SUPABASE_SERVICE_ROLE_KEY='fixture-only-admin'
$env:INTERNITY_CHECKOUT='disabled'
$env:INTERNITY_AI_MODEL=''
$env:OPENAI_API_KEY='fixture-only'
$env:NEXT_PUBLIC_SITE_URL='http://127.0.0.1:3212'
npm run build
npm run test:auth
```

Close this shell when finished. Build again with the intended environment before using npm start elsewhere. Never publish a test build. The fixture checks application behaviour with the installed Supabase client. Real email delivery, database permissions, paid services and provider responses still require private staging.
