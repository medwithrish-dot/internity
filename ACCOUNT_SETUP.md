# Premium and account access

Free is the default. Premium includes all practice, unlimited daily test and game starts and unlimited practice time. Optional AI interview reviews are metered separately by the existing server configuration. Never place service or payment secrets in the client.

1. Configure the Supabase variables in the README. In the matching database apply the updated `supabase/internity.sql` (including `start_prep`) followed by `supabase/account_sessions.sql`. The second script needs an owner able to read Auth sessions.
2. Set `INTERNITY_SESSION_LIMITS=1` in the server environment and redeploy after testing. Test a third sign-in, device removal, logout and recovery. An active session means a browser profile. This does not fingerprint hardware. Free practice time is shared between signed-in devices and resets at London midnight. Anonymous pages are still public. Already downloaded content cannot be recalled.
3. Keep checkout disabled until the server and Stripe are configured. Use the same Premium product for £7.99 monthly (STRIPE_PRICE_ID) and £79.99 yearly (STRIPE_ANNUAL_PRICE_ID) in GBP. Verify checkout and subscription events with test keys and a test webhook as described in the README. Test renewals and cancellations in the customer portal. Configure the canonical site URL and enable checkout only after validation. Disable checkout to pause new subscriptions and keep webhook processing active for existing customers.

## Circuit leaderboard

Apply `supabase/leaderboard.sql` to the same database. Check anonymous reads, explicit join, a completed Signal Dock run and withdrawal at /games/leaderboard. The server accepts only authenticated round reports with a valid single-use ticket and recalculates the metrics. The public rank uses future runs after joining. A game qualifies at three completed runs, the overall chart at three per game. Ranking uses raw points. Players can leave at any time to delete all board entries. Browser data is private to that browser profile and is never backfilled into public results. This practice leaderboard does not certify identity or an invigilated result.
