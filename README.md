# Internity

A UK student practice app. Next.js 16, TypeScript, React, Supabase and Stripe. This is a development preview. No live services are needed to try guest practice.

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
```

Smoke uses installed Google Chrome and the isolated development server on port 3210. PGlite tests PostgreSQL in memory. The content bank runs in server code, with no seed command. The Node test runner may warn about module detection for TypeScript. Lucide provides icons and Fontsource bundles DM Sans locally. Prettier is for consistent formatting.

## Configure a private staging environment

1. Use a separate Supabase project. See [.env.example](.env.example) for the names. Set INTERNITY_LOCAL to 0 and INTERNITY_DB to supabase. In dev, omitting the database setting selects file storage. For an entirely offline run always set INTERNITY_LOCAL to 1. Use only Internity credentials and keep all secrets server-side.
2. Inspect [the migration](supabase/internity.sql) against the actual schema before applying it. It expects profiles(id uuid, plan, stripe_customer_id, stripe_subscription_id), question_attempts(user_id uuid, id) and auth.users. It is an upgrade, not a blank-database bootstrap. Back up policies, grants, profile triggers and data. Resolve conflicts with any existing profile trigger or required columns. Check legacy user and storage grants including column-level grants. New rows use the existing profile ID. Prior attempts remain historical since the old schema cannot represent a timed multi-item session.
3. Review and apply the SQL transaction to staging. New session, content and usage tables deny direct browser access. The app server filters by verified subject or hashed guest token. Test with two users and a guest. Set the site URL without trailing slash and allow the exact /auth/callback and /auth/callback?recovery=1 URLs in Supabase. Check sign-up, confirmation, password reset and sign-out. Review the 18+ signup boundary and policy with counsel.
4. Only approved staff UUIDs belong in INTERNITY_EDITOR_IDS, separated by commas. At /admin/content select a revision or paste one original multiple-choice item using the example structure. Verify the key and source before publication. Revisions are append-only. A withdrawal hides the custom item from new draws. Existing sessions retain snapshots.
5. Billing requires the existing Internity test price, test secret, signed webhook secret and customer portal configuration. Set NEXT_PUBLIC_SITE_URL to the preview origin. Only enable INTERNITY_CHECKOUT=enabled in an isolated Stripe test environment after reviewing the price and entitlements. Route checkout.session.completed and customer.subscription.created, updated and deleted events to /api/stripe/webhook. Check retries, cancellation, price changes and duplicate subscriptions. The app reconciles current active/trialling subscriptions for one configured price. No CV orders or uploads.
6. To test opt-in coaching, use an Internity-only OPENAI_API_KEY, an available Responses model supporting structured output in INTERNITY_AI_MODEL and a positive integer INTERNITY_AI_MONTHLY_LIMIT. Set project spending controls separately. Never include these secrets in a public variable. See [rubric](docs/ai-interview-rubric.md).
7. For a private preview, build with the staging environment, serve with npm start behind HTTPS and repeat the manual gates in [QA](docs/qa-report.md). No deployment or live database change has been performed. For rollback, stop new writes, restore prior code and reviewed grants, triggers and policies from backup together. Retain the new tables privately for recovery. Do not reopen the old unchecked scoring endpoints to public traffic.

See [implementation notes](docs/assessment-implementation-plan.md), [catalogue](docs/assessment-content-catalogue.md), [game scoring](docs/game-design-and-scoring.md) and [sources](docs/source-register.md).
