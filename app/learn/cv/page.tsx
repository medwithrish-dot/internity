import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Download,
  FileText,
  MessagesSquare,
  PencilLine,
} from "lucide-react";
import Workshop, { Examples } from "./Workshop";
import { careers, cleanCompany, findCareer } from "@/lib/careerPaths";
import { profiles } from "../roles/profiles";
import { directory } from "../sectors/directory";
import { guides } from "@/app/mocks/paths";
import { listings } from "../sectors/index/catalogue";
import { employerKey } from "./employers";
import type { Role } from "./feedback";
import s from "./cv.module.css";

export const metadata = {
  title: "Student CV guide and bullet workshop | Internity",
  description:
    "Turn coursework, part-time roles and projects into a clear UK student CV. Try the private bullet workshop and download an editable one-page template.",
};
const proof = [
  [
    "Coursework",
    "Analysis",
    "Choose a decision you had to make. Which source did you use? What did you rule out, and why? A marked report, assumption log or calculation can support the claim.",
  ],
  [
    "Part-time work",
    "Reliability",
    "Ask the students’ union or campus shops about part-time shifts. Once you start, keep a note of one problem you solved, such as spotting a till discrepancy or improving a handover.",
  ],
  [
    "Personal project",
    "Technical skill",
    "Give yourself a weekend to answer one question. Compare two suppliers, test a small Python tool or summarise a public case. Keep a one-page explanation of your method, result and limits.",
  ],
  [
    "Competitions",
    "Judgement",
    "Look for a student case competition, moot, design challenge or hackathon. Pick one part of the entry to own. Save the submission, your contribution and feedback. You can describe the work even if you didn’t win.",
  ],
  [
    "Volunteering",
    "Initiative",
    "Ask a charity or society for one bounded task, such as improving a sign-up form. Agree what success looks like, test your change and ask the organiser what improved.",
  ],
  [
    "Societies or caring responsibilities",
    "Leadership",
    "Pick a moment when you coordinated people, handled a change or made a service easier to use. Describe your own decisions. Keep personal circumstances private.",
  ],
];
const outline = [
  [
    "Name and contact details",
    "City, phone, professional email and a relevant working link. Keep these in the main text. A street address, photo and date of birth are usually unnecessary.",
  ],
  [
    "Education",
    "Start with your current degree, university and expected graduation year. Distinguish achieved results from predictions. Include school qualifications if requested.",
  ],
  [
    "Projects and competitions",
    "Choose a project where you can explain your approach, your contribution and how you tested the result. Include your role and the scale of the competition if known.",
  ],
  [
    "Work experience",
    "List the employer and dates on the first line, with the role and location underneath. Use short bullets to show what you did and what changed. Put this section above projects if your work is more relevant.",
  ],
  [
    "Skills and interests",
    "List tools you could demonstrate, languages with an honest proficiency level and one specific interest you would be happy to discuss.",
  ],
];
function area(group: string): Role {
  if (group === "Law" || group === "Engineering" || group === "Technology")
    return group;
  return group.startsWith("Consulting") ? "Consulting" : "Finance";
}
const paths = careers.map(({ name, id, group, firms }) => ({
  name,
  id,
  group,
  firms,
  area: ["accounting", "audit", "tax", "deals"].includes(id)
    ? ("Finance" as const)
    : area(group),
  project: profiles[id].project,
}));
const links = Object.fromEntries([
  ...[...listings.law, ...listings.engineering].map((f) => [
    employerKey(f.name),
    "https://app.the-trackr.com/company/" + f.slug,
  ]),
  ...guides
    .filter((g) => !g.region || g.region === "UK")
    .map((g) => [employerKey(g.name), g.url]),
  ...[...directory.law, ...directory.engineering].map((g) => [
    employerKey(g.name),
    g.sources[0],
  ]),
]);
export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ career?: string; company?: string }>;
}) {
  const { career, company } = await searchParams;
  const options = {
    initialId: career ? findCareer(career).id : "",
    initialCompany: cleanCompany(company),
    paths,
    links,
  };
  return (
    <main className={s.shell}>
      <Link className={s.back} href="/learn">
        <ArrowLeft size={17} />
        Student guides
      </Link>
      <div className={s.hero}>
        <div>
          <span className={s.kicker}>
            <FileText size={16} /> Free CV workshop · UK applications
          </span>
          <h1>
            Make every CV bullet <em>earn its place.</em>
          </h1>
          <p>
            Start with coursework, a project or a shift at work. Turn it into a
            clear bullet, then choose what to highlight for a spring week,
            internship, vacation scheme or graduate role.
          </p>
          <div className={s.actions}>
            <a href="#workshop" className="btn">
              <PencilLine size={17} />
              Try the workshop
            </a>
            <a href="#template" className="btn alt">
              CV template <ArrowRight size={16} />
            </a>
          </div>
          <div className={s.jumps}>
            <a href="#starting">No experience yet?</a>
            <a href="#tailor">Tailor by role and company</a>
          </div>
        </div>
        <Examples />
      </div>
      <Workshop options={options}>
        <section id="starting" className={s.section}>
          <div className={s.sectionTitle}>
            <span>02</span>
            <div>
              <h2>Find evidence before your first internship</h2>
              <p>
                No work history yet? Pick one activity below. Start with your
                education and projects, then add work experience once you have
                it. Leave out empty sections.
              </p>
            </div>
          </div>
          <div className={s.evidence}>
            {proof.map(([name, skill, detail]) => (
              <div key={name}>
                <small>{skill}</small>
                <h3>{name}</h3>
                <p>{detail}</p>
              </div>
            ))}
          </div>
          <div className={s.aside}>
            <h3>When a number helps</h3>
            <p>
              Use a count for scale, a time period for pace or a
              before-and-after measure for change. If you compared three
              suppliers, that count is evidence. Claiming a saving needs a
              genuine baseline and a purchase to compare it with. When neither
              exists, name the recommendation and who used it.
            </p>
          </div>
        </section>
        <section id="template" className={s.section}>
          <div className={s.sectionTitle}>
            <span>03</span>
            <div>
              <h2>Build a one-page CV</h2>
              <p>
                Start with one A4 page, one column and a readable 11 or 12 point
                font. Use consistent dates, 1.5 to 2 cm margins and the most
                recent entry first in each section. Follow the employer’s
                instructions if they differ.
              </p>
            </div>
          </div>
          <div className={s.template}>
            <article className={s.sheet} aria-label="Illustrative student CV">
              <span>Your name</span>
              <p>City · Phone · Email · Profile link</p>
              <b>Education</b>
              <header>
                <strong>University name</strong>
                <time>2024 – 2027</time>
              </header>
              <footer>
                <em>Degree and subject</em>
                <em>Town, UK</em>
              </footer>
              <ul>
                <li>Relevant modules, results and expected graduation date</li>
              </ul>
              <header>
                <strong>School or college</strong>
                <time>2022 – 2024</time>
              </header>
              <ul>
                <li>Qualifications and achieved grades</li>
              </ul>
              <b>Projects and competitions</b>
              <header>
                <strong>Campus enterprise challenge</strong>
                <time>Mar 2026</time>
              </header>
              <footer>
                <em>Team coordinator</em>
                <em>Remote</em>
              </footer>
              <ul>
                <li>
                  Compared supplier quotes and flagged a minimum order that
                  would have doubled storage costs.
                </li>
                <li>Presented a smaller pilot to the judging panel.</li>
              </ul>
              <b>Work experience</b>
              <header>
                <strong>Community bookshop</strong>
                <time>Sep 2025 – Present</time>
              </header>
              <footer>
                <em>Weekend assistant</em>
                <em>Town, UK</em>
              </footer>
              <ul>
                <li>
                  Reconciled online reservations against shelf stock before
                  opening so colleagues could resolve missing orders.
                </li>
              </ul>
              <b>Skills and interests</b>
              <ul>
                <li>
                  <strong>Excel</strong> · Pivot tables for stock checks
                </li>
                <li>
                  <strong>Interests</strong> · Organising a monthly film club
                </li>
              </ul>
            </article>
            <div>
              <h3>What goes where?</h3>
              {outline.map(([name, detail], i) => (
                <details key={name} open={i === 0}>
                  <summary>{name}</summary>
                  <p>{detail}</p>
                </details>
              ))}
              <a
                className="btn"
                href="/learn/cv/template"
                download="Internity-student-CV.rtf"
              >
                <Download size={17} />
                Download editable CV
              </a>
              <small>
                RTF · Open in Word or LibreOffice. Replace the brackets, delete
                unused lines and check print preview. Export in the format
                requested by the employer.
              </small>
              <a
                href="https://www.overleaf.com/latex/templates/jakes-resume/syzfjbzwjncs"
                target="_blank"
                rel="noreferrer"
                className="link"
              >
                Use Jake’s Resume on Overleaf ↗
              </a>
              <small>
                Prefer LaTeX? Open the template, replace the example entries and
                check the compiled PDF.
              </small>
            </div>
          </div>
        </section>
      </Workshop>
      <section className={s.section}>
        <div className={s.sectionTitle}>
          <span>05</span>
          <h2>Check the file before sending</h2>
        </div>
        <div className={s.aside}>
          <h3>Check what the application system can read</h3>
          <p>
            An applicant tracking system (ATS) may extract details from your
            file. A single column, ordinary headings and selectable text make
            reading order easier to check. Keep essential information out of
            images, decorative skill bars and headers or footers.
          </p>
          <ol>
            <li>
              Follow the vacancy’s file type and size instructions. Keep an
              editable master copy.
            </li>
            <li>
              Copy the exported text into a blank plain-text document. Check the
              order, dates, symbols and contact details.
            </li>
            <li>
              Review any automatically filled fields in the portal. Fix errors
              manually and open every link before submitting.
            </li>
          </ol>
          <p>
            This is a formatting check. Different employers use different
            processes, and there is no universal ATS pass mark.
          </p>
        </div>
      </section>
      <div className={s.links}>
        <Link href="/learn/finance">
          <BookOpen size={21} />
          Explore finance careers
          <ArrowRight size={18} />
        </Link>
        <Link href="/interviews/video">
          <MessagesSquare size={21} />
          Practise a video answer
          <ArrowRight size={18} />
        </Link>
      </div>
    </main>
  );
}
