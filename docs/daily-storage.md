# Daily Challenge storage

Daily scores and attempts use separate keys. A player gets one start per UK calendar day per signed-in account, or per guest browser profile. Clearing cookies creates a new guest identity. Players see daily aliases and scores. Regular practice, profile history, billing and the three-game leaderboard use their own records.

## Use the existing Internity database

If the hosted app already has `public.prep_notebooks` from [the main migration](../supabase/internity.sql), leave both `INTERNITY_DAILY_*` settings unset. The server uses `NEXT_PUBLIC_SUPABASE_URL` and either `SUPABASE_SECRET_KEY` or `SUPABASE_SERVICE_ROLE_KEY`. Guest Daily storage works without a public auth key. Existing account sign-in still requires its usual configuration.

The adapter accepts only `daily-board-v1:YYYY-MM-DD` and `daily-ticket-v1:<24 lowercase hex digits>`. An insert reserves each attempt. Revision checks prevent simultaneous finishes from overwriting each other. No change to the main database schema is needed for this option.

## Connect an isolated Daily database

1. Use an Internity-owned Supabase project with the Data API enabled for the public schema. A separate project keeps this service key away from account data.
2. Run [daily.sql](../supabase/daily.sql) once in the project SQL editor. It creates only `public.internity_daily_v1`, enables row-level security and restricts table access to the server. If a table of that name exists the script stops. Inspect the existing schema before continuing.
3. Set both `INTERNITY_DAILY_SUPABASE_URL` and `INTERNITY_DAILY_SUPABASE_SECRET_KEY` in the hosting project's server environment. Use the project's HTTPS API URL and its secret or legacy service-role key. Keep the secret out of chat, source control, browser variables and logs. Leave the account and checkout settings alone.
4. Redeploy with `INTERNITY_LOCAL` unset or set to `0`. The dedicated pair takes priority over the main database. Setting just one variable disables shared rankings. The app never retries a failed database operation in a different store.

## Verify and maintain

Run `node --test tests/daily-db.test.mjs` for a disposable PostgreSQL check. For local UI tests, development file mode uses the ignored `.internity` folder. To test the real adapter in development, set `INTERNITY_DB=supabase` and `INTERNITY_LOCAL=0` with the dedicated pair pointing to a private test project.

On staging, visit `/games/daily` in two separate profiles. Finish a round in each and refresh. Check that both scores appear, percentiles update, a second start is blocked and regular game standings are unchanged. This read-only query checks writes without displaying identifiers or ticket data. For the main database option, substitute `public.prep_notebooks` as the table.

```sql
select count(*) filter (where owner like 'daily-board-v1:%') as boards,
       count(*) filter (where owner like 'daily-ticket-v1:%') as starts
from public.internity_daily_v1;
```

The board rotates at London midnight. Old records remain private in the selected database until an administrator removes them. Review retention and usage periodically. Schedule any switch between stores after active attempts finish and before the next daily round opens. Switching does not transfer earlier results or in-flight tickets. To roll back, restore the previous pair of settings or remove both together and redeploy. Keep the database intact.
