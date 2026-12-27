import { Lightbulb } from "lucide-react";
import type { Lesson } from "@/lib/course";

type Reading = Pick<Lesson, "notes" | "example" | "trace" | "pitfall">;

export default function CourseNotes({ lesson }: { lesson: Reading }) {
  return (
    <>
      <article className="panel stack courseNotes">
        <span className="eyebrow">Notes · {lesson.notes.length} key ideas</span>
        {lesson.notes.map(([title, text], i) => (
          <div key={title}>
            <h2>
              {i + 1}. {title}
            </h2>
            <p>{text}</p>
          </div>
        ))}
      </article>
      <aside className="panel stack courseNotes">
        <span className="eyebrow">Worked example · Python</span>
        <pre className="courseCode">{lesson.example}</pre>
        <p>{lesson.trace}</p>
        <div className="courseTip">
          <b className="row">
            <Lightbulb size={18} /> Watch out
          </b>
          <p>{lesson.pitfall}</p>
        </div>
      </aside>
    </>
  );
}
