import Link from "next/link";
import { LockKeyhole } from "lucide-react";
export const metadata = { title: "Technology · Work in progress | Internity" };
export default function Page() {
  return (
    <main className="page">
      <section
        className="panel stack"
        style={{ maxWidth: 680, margin: "6vh auto" }}
      >
        <LockKeyhole size={30} color="#3055dd" />
        <span className="eyebrow">Technology & coding</span>
        <h1>Work in progress</h1>
        <p>
          Technology practice is temporarily closed while we update the courses,
          assessments and interview questions.
        </p>
        <div className="row">
          {[
            ["banking", "Finance"],
            ["law", "Law"],
            ["mechanical", "Engineering"],
          ].map(([id, label]) => (
            <Link
              key={id}
              className="btn alt"
              href={"/?career=" + id + "#career"}
            >
              {label}
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}
