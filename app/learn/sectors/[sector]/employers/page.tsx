import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronDown } from "lucide-react";
import {
  listings,
  matchTracks,
  routes,
  guideFor,
  suggestedId,
} from "../../index/catalogue";
import Evidence from "../../index/Evidence";
import { PracticeLinks } from "../../Activities";
import s from "../../sectors.module.css";
import f from "./search.module.css";
export const metadata = {
  title: "UK employer and application index | Internity",
};
type Params = {
  params: Promise<{ sector: string }>;
  searchParams: Promise<{
    q?: string;
    route?: string;
    tag?: string;
    page?: string;
  }>;
};
const string = (v: unknown) => (typeof v === "string" ? v.slice(0, 80) : "");
export default async function Page({ params, searchParams }: Params) {
  const { sector } = await params;
  if (sector !== "law" && sector !== "engineering") notFound();
  const find = await searchParams;
  const q = string(find.q),
    route = string(find.route),
    tag = string(find.tag),
    law = sector === "law";
  const all = listings[sector],
    base = "/learn/sectors/" + sector;
  const results = all
    .map((firm) => ({ firm, tracks: matchTracks(firm, q, route, tag) }))
    .filter((r) => r.tracks.length);
  const count = Math.max(1, Math.ceil(results.length / 12)),
    page = Math.max(1, Math.min(count, Math.trunc(Number(find.page) || 1)));
  const next = (p: number) =>
    base +
    "/employers?" +
    new URLSearchParams({ q, route, tag, page: String(p) });
  const options = routes
    .map(([text, path], i) => ({ text, path, i }))
    .filter((t) => (law ? t.i < 4 : t.i >= 4));
  const tests = [
    ...new Set(
      all.flatMap((f) => f.tracks.flatMap((t) => (t.test ? [t.test] : []))),
    ),
  ].sort();
  const subjects = [
    ...new Set(
      all.flatMap((f) =>
        f.tracks.flatMap((t) => t.disciplines?.split(" ") ?? []),
      ),
    ),
  ].sort();
  return (
    <main className={"page stack " + s.shell}>
      <Link href={base + "#directory"} className="link">
        ← {law ? "Law" : "Engineering"} application guides
      </Link>
      <section className={s.hero}>
        <span className="eyebrow">
          UK {sector} · {all.length} employer listings
        </span>
        <h1>Find your application route</h1>
        <p>
          Choose a programme to see what to prepare. Open the linked listing to
          check dates and eligibility with the employer.
        </p>
        <form action={base + "/employers"} className={f.search}>
          <label>
            Employer or subject
            <input
              type="search"
              name="q"
              defaultValue={q}
              placeholder={law ? "e.g. Linklaters" : "e.g. Babcock"}
            />
          </label>
          <label>
            Programme
            <select aria-label="Programme" name="route" defaultValue={route}>
              <option value="">All routes</option>
              {options.map((o) => (
                <option value={o.i} key={o.i}>
                  {o.text}
                </option>
              ))}
            </select>
          </label>
          <label>
            Listing details
            <select aria-label="Listing details" name="tag" defaultValue={tag}>
              <option value="">All details</option>
              <optgroup label="Application materials">
                <option value="CV">CV</option>
                <option value="CL">Cover letter</option>
                {!law && <option value="WA">Written answers</option>}
              </optgroup>
              <optgroup label="Prep labels">
                {tests.map((x) => (
                  <option key={x}>{x}</option>
                ))}
              </optgroup>
              {!!subjects.length && (
                <optgroup label="Disciplines">
                  {subjects.map((x) => (
                    <option key={x}>{x}</option>
                  ))}
                </optgroup>
              )}
            </select>
          </label>
          <button className="btn">Search</button>
        </form>
      </section>
      <section className="panel stack">
        <div className="row spread">
          <h2>
            {results.length} {results.length === 1 ? "match" : "matches"}
          </h2>
          <Link className="link" href={base + "/employers"}>
            Clear filters
          </Link>
        </div>
        <small>
          Trackr snapshot · 28 December 2026. Includes past and upcoming
          intakes. Each link is one example per route and combination of labels.
          A listed document can be optional. Prep labels are clues, so check
          your invitation for the exact tests.
        </small>
        {!results.length && (
          <p>
            Try a shorter name or remove a filter. You can also{" "}
            <Link className="link" href="/#career">
              create a plan with any company name
            </Link>
            .
          </p>
        )}
        <div>
          {results.slice((page - 1) * 12, page * 12).map(({ firm, tracks }) => {
            const guide = guideFor(sector, firm.name);
            return (
              <details key={firm.slug} className={s.employer}>
                <summary>
                  <span>
                    <strong>{firm.name}</strong>
                    <small>
                      {[...new Set(tracks.map((t) => routes[t.route][0]))].join(
                        " · ",
                      )}
                    </small>
                  </span>
                  <span className={s.badge}>
                    {guide ? "Guide & listings" : "Route details"}
                  </span>
                  <ChevronDown size={19} />
                </summary>
                <div className={s.body}>
                  <Evidence tracks={tracks} />
                  {guide ? (
                    <>
                      <p>{guide.process}</p>
                      <a className="link" href={guide.sources[0]}>
                        Check the guide source ↗
                      </a>
                    </>
                  ) : (
                    <p>
                      Interview stages are unconfirmed for this entry. Check the
                      vacancy for the next step and any assessment instructions.
                    </p>
                  )}
                  <div className={s.task}>
                    <b>Practise for this route</b>
                    <p>{guide?.task ?? routes[tracks[0].route][2]}</p>
                  </div>
                  <PracticeLinks
                    employer={{
                      name: firm.name,
                      career: suggestedId(sector, firm, tracks[0], tag),
                    }}
                  />
                </div>
              </details>
            );
          })}
        </div>
        {count > 1 && (
          <nav className="row spread" aria-label="Employer pages">
            {page > 1 && (
              <Link className="link" href={next(page - 1)}>
                ← Previous
              </Link>
            )}
            <span>
              Page {page} of {count}
            </span>
            {page < count && (
              <Link className="link" href={next(page + 1)}>
                Next →
              </Link>
            )}
          </nav>
        )}
      </section>
      <div className="row">
        <strong>Source tables</strong>
        {options.map((o) => (
          <a
            className="link"
            key={o.path}
            href={"https://app.the-trackr.com/" + o.path}
          >
            {o.text} ↗
          </a>
        ))}
      </div>
    </main>
  );
}
