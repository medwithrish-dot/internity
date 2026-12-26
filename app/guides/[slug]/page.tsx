import GuideProgress from "@/components/GuideProgress";
import { viewer, notebook, storageReady } from "@/lib/store";
import Link from "next/link";
import { notFound } from "next/navigation";

const guides = {
  "online-assessments": {
    stage: "Online assessments",
    title: "Approach your first assessment",
    intro:
      "Check the invitation for the deadline, permitted tools and any adjustment process. Use practice materials before starting your real test.",
    sections: [
      {
        heading: "Numerical reasoning",
        text: "Identify the base and the units. If applications rise from 80 to 100, divide the change of 20 by the starting 80 to get 25%. Try the same calculation with the numbers reversed.",
      },
      {
        heading: "Verbal and critical reasoning",
        text: "Use only what the passage establishes. If a report says some teams work remotely, you cannot conclude that every team does. Look for an explicit contradiction before choosing false.",
      },
      {
        heading: "Patterns and judgement",
        text: "Track one visual property at a time. In a workplace scenario, identify the risk, who needs to know and what you have authority to do. Practise untimed before increasing speed.",
      },
    ],
  },
  "finding-opportunities": {
    stage: "Finding Opportunities",
    title: "Finding Opportunities Guide",
    intro:
      "Learn where to find internships, how to track deadlines, and how to plan your applications throughout the year.",
    sections: [
      {
        heading: "Where to look",
        text: "Use company career pages, LinkedIn, Handshake, university portals, spring week trackers, student societies, and networking channels. Try Trackr, targetjobs and your university careers service. Confirm details on the employer’s own website. Build a shortlist of firms by sector and application opening month.",
      },
      {
        heading: "How to stay organised",
        text: "Track role title, firm, opening date, deadline, application link, current stage, and notes. This stops you missing early deadlines and helps you prioritise the strongest opportunities first.",
      },
      {
        heading: "How to choose what to apply for",
        text: "Balance ambition with realism. Apply across a range of firms and sectors rather than only targeting the hardest names. A broad application strategy gives you more interview exposure and more optionality.",
      },
    ],
  },
  "cv-ats": {
    stage: "CV & ATS",
    title: "CV & ATS Guide",
    intro:
      "Learn how to build a clear, tailored CV that is easy to read and presents your experience properly.",
    sections: [
      {
        heading: "What recruiters want",
        text: "A strong CV is concise, easy to scan, achievement-led, and tailored to the role. Focus on academics, relevant work experience, leadership, projects, and quantified impact.",
      },
      {
        heading: "How ATS screening works",
        text: "An applicant tracking system (ATS) helps recruiters organise applications. Use clear headings like Education and Experience. Match language to the job description naturally and keep formatting clean and simple.",
      },
      {
        heading: "How to improve weak experience",
        text: "If you do not yet have high-level experience, use societies, virtual internships, part-time work, volunteering, and personal projects to demonstrate ownership, skills, and initiative.",
      },
    ],
  },
  "video-hirevue": {
    stage: "Video / HireVue Interviews",
    title: "Prepare for a recorded interview",
    intro:
      "Prepare for recorded interviews with stronger structure, better delivery, and more confidence on camera.",
    sections: [
      {
        heading: "Question types",
        text: "Expect behavioural, motivational, commercial awareness, and situational questions. Use the STAR structure to describe the situation, task, action and result. Include what you learnt.",
      },
      {
        heading: "Answer structure",
        text: "Aim for answers that are clear and organised. A simple structure is point, example, impact, and reflection. Keep energy high and avoid sounding memorised.",
      },
      {
        heading: "Delivery",
        text: "Look at the camera, speak with intent, pause between points, and avoid rushing. Practising aloud matters more than silently planning answers.",
      },
    ],
  },
  "assessment-centres": {
    stage: "Assessment Centres",
    title: "Assessment Centres Guide",
    intro:
      "Understand the main exercises you may face and how to stand out across the whole day.",
    sections: [
      {
        heading: "Common formats",
        text: "Assessment centres may include group exercises, written tasks, case studies, presentations, interviews, and networking sessions.",
      },
      {
        heading: "What assessors look for",
        text: "They want teamwork, structure, judgement, communication, and professionalism. Being calm, collaborative, and commercially sensible usually matters more than dominating discussion.",
      },
      {
        heading: "How to prepare",
        text: "Practise reading case material quickly, summarising key points, speaking clearly under time pressure, and contributing useful ideas without over-speaking.",
      },
    ],
  },
  "final-interviews": {
    stage: "Final Interviews",
    title: "Final Interviews Guide",
    intro:
      "Prepare for final rounds with a sharper story, stronger commercial reasoning, and better interview control.",
    sections: [
      {
        heading: "What changes at final stage",
        text: "Final rounds often test depth rather than surface-level polish. You need stronger motivation, clearer examples, and better judgement under pressure.",
      },
      {
        heading: "Technical and behavioural prep",
        text: "Prepare role-specific technical foundations while also refining your key experiences, strengths, weaknesses, and motivations with strong examples.",
      },
      {
        heading: "How to leave a strong impression",
        text: "Be concise, thoughtful, and commercially aware. Ask sharp questions at the end and show real understanding of the team and role.",
      },
    ],
  },
} as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!Object.hasOwn(guides, slug)) return {};
  const g = guides[slug as keyof typeof guides];
  return { title: g.title + " | Internity", description: g.intro };
}
export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!Object.hasOwn(guides, slug)) notFound();
  const guide = guides[slug as keyof typeof guides];
  const [href, action] = (
    {
      "finding-opportunities": ["/applications", "Start a shortlist"],
      "cv-ats": ["/learn/cv", "Improve your CV and get the template"],
      "video-hirevue": ["/interviews/video", "Compare two interview takes"],
      "assessment-centres": [
        "/interviews/studio?topic=Case",
        "Practise a case",
      ],
      "online-assessments": ["/assessments", "Set up an assessment"],
      "final-interviews": ["/interviews/paths", "Choose a sector pack"],
    } as Record<string, string[]>
  )[slug];
  return (
    <main className="page narrow stack">
      <Link href="/learn" className="link">
        ← All guides
      </Link>
      <h1>{guide.title}</h1>
      <p>{guide.intro}</p>
      {slug === "cv-ats" && (
        <Link href="/learn/cv" className="link">
          Open the interactive CV workshop →
        </Link>
      )}
      {slug === "finding-opportunities" && (
        <Link className="link" href="/learn/finance">
          Compare finance divisions and plan a spring week →
        </Link>
      )}
      {guide.sections.map((s) => (
        <article key={s.heading} className="panel">
          <h3>{s.heading}</h3>
          <p>{s.text}</p>
        </article>
      ))}
      <Link className="btn" href={href}>
        {action}
      </Link>
      {storageReady && (
        <GuideProgress
          slug={slug}
          initial={await notebook((await viewer()).owner)}
        />
      )}
    </main>
  );
}
