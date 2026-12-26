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
    "Think of a busy shift. How did you handle a queue, balance a till or train a starter? Explain one check you performed and what it caught.",
  ],
  [
    "Personal project",
    "Technical skill",
    "Show a working feature, the test you used and a limitation you found. A short README with setup steps can make a small project easy to assess.",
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
    "Experience",
    "Put recent work first within the section. Give organisation, role and month/year dates. Use one to three bullets on decisions, tasks and evidence. Paid shifts and volunteering count.",
  ],
  [
    "Projects and leadership",
    "Choose work that fills a gap in the role requirements. Name the output, your contribution and the method. A relevant project can sit above unrelated employment.",
  ],
  [
    "Skills and interests",
    "List tools you could demonstrate, languages with an honest proficiency level and one specific interest you would be happy to discuss.",
  ],
];
export default function Page() {
  return (
    <main className={s.shell}>
      <Link className={s.back} href="/learn">
        <ArrowLeft size={17} />
        Student guides
      </Link>
      <div className={s.hero}>
        <div>
          <span className={s.kicker}>
            <FileText size={16} /> UK student applications
          </span>
          <h1>
            Make every CV bullet <em>earn its place.</em>
          </h1>
          <p>
            Give a recruiter one clear reason to believe each skill. A society
            budget or a bug you fixed can do more for a spring week application
            than a list of strengths.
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
        </div>
        <Examples />
      </div>
      <Workshop />
      <section className={s.section}>
        <div className={s.sectionTitle}>
          <span>02</span>
          <div>
            <h2>Find evidence before your first internship</h2>
            <p>
              Start with something you can show or explain. Pick a skill in the
              vacancy and work backwards.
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
            Use a count for scale, a time period for pace or a before-and-after
            measure for change. If you compared three suppliers, that count is
            evidence. Claiming a saving needs a genuine baseline and a purchase
            to compare it with. When neither exists, name the recommendation and
            who used it.
          </p>
        </div>
      </section>
      <section id="template" className={s.section}>
        <div className={s.sectionTitle}>
          <span>03</span>
          <div>
            <h2>Build a one-page CV</h2>
            <p>
              For a spring week or internship, start with a single A4 page
              unless the firm asks for something different.
            </p>
          </div>
        </div>
        <div className={s.template}>
          <div className={s.sheet}>
            <span>Your name</span>
            <p>City · Phone · Email · Portfolio</p>
            <b>Education</b>
            <strong>University · Degree</strong>
            <p>Dates and result</p>
            <b>Experience</b>
            <strong>Organisation · Role</strong>
            <p>Month year – Month year</p>
            <ul>
              <li>Action, method and result</li>
              <li>Evidence of responsibility</li>
            </ul>
            <b>Projects and leadership</b>
            <strong>Project · Contribution</strong>
            <ul>
              <li>Output and how you tested it</li>
            </ul>
            <b>Skills and interests</b>
            <p>Tools in context · Languages · Interests</p>
          </div>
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
          </div>
        </div>
      </section>
      <section className={s.section}>
        <div className={s.sectionTitle}>
          <span>04</span>
          <div>
            <h2>Tailor it to the role</h2>
            <p>
              Underline two or three tasks in the actual job description. Move
              the strongest relevant evidence into the top half of your CV.
            </p>
          </div>
        </div>
        <div className={s.tailoring}>
          <div>
            <h3>For a finance team</h3>
            <p>
              If the advert mentions financial modelling, describe the
              assumptions you tested in a university model, how you checked the
              result and what would change your conclusion. Label it as
              coursework.
            </p>
          </div>
          <div>
            <h3>For a technology team</h3>
            <p>
              If the team builds reliable services, show how you reproduced an
              error, chose a fix and tested it. Link to a public project only if
              you can share the work and explain the code.
            </p>
          </div>
        </div>
        <p>
          Use the firm’s terms when they describe your work accurately. You can
          show why that particular team interests you in a separate motivation
          question. Repeating the firm’s name in each bullet adds little.
        </p>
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
