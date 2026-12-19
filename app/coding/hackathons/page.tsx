import { projects } from "@/lib/projects";
import { viewer, notebook } from "@/lib/store";
import { rows } from "@/lib/notebook";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
export const metadata = { title: "Student hackathon projects | Internity" };
export default async function Page() {
  const work = rows(await notebook((await viewer()).owner), "project");
  return (
    <main className="wrap workspace stack">
      <span className="eyebrow">Build with friends or solo</span>
      <h1>Hackathon practice</h1>
      <p>
        Pick a fictional brief. Spend 10 minutes scoping, 60 building in your
        own tools and 20 testing and pitching. Split the work across design,
        code and demo if you have a team.
      </p>
      <div className="cards">
        {projects.map((p, i) => (
          <Link
            href={"/coding/hackathons/" + p.slug}
            className="panel tile"
            key={p.slug}
          >
            <div className="row spread">
              <span className={"icon c" + i}>0{i + 1}</span>
              <ArrowUpRight />
            </div>
            <h3>{p.title}</h3>
            <p>{p.brief}</p>
            <p>
              {work.find((x) => x.id === p.slug)?.value.tasks.length ?? 0} /{" "}
              {p.tasks.length} milestones
            </p>
          </Link>
        ))}
      </div>
      <p>
        Use these briefs to practise before an event. Check the event’s rules
        before bringing any work to a hackathon. Explore{" "}
        <a href="https://mlh.io/" className="link">
          Major League Hacking
        </a>
        .
      </p>
    </main>
  );
}
