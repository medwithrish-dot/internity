import { notFound } from "next/navigation";
import Link from "next/link";
import { LockKeyhole, ArrowLeft, ArrowRight } from "lucide-react";
import { course, canStudy, lessonFor, taster } from "@/lib/course";
import { progressOf } from "@/lib/courseProgress";
import { notebook, storageReady, viewer } from "@/lib/store";
import CourseLesson from "@/components/CourseLesson";
import CourseNotes from "../CourseNotes";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = course.findIndex((s) => s.slug === slug);
  if (index < 0) notFound();
  const section = course[index];
  const v = storageReady
    ? await viewer()
    : { owner: "", premium: false, user: null };
  if (!canStudy(section, v.premium)) {
    const following = course[index + 1];
    // Render notes on the server. No locked exercises, tests or solutions are
    // sent to CourseLesson or included in a client-side module.
    return (
      <main className="wrap workspace coursePage stack">
        <div className="row spread">
          <Link className="link" href="/coding/course">
            <ArrowLeft size={16} /> All sections
          </Link>
          <small>
            Section {index + 1} of {course.length} · Free lesson
          </small>
        </div>
        <h1>{section.title}</h1>
        <div className="courseColumns">
          <CourseNotes
            lesson={{
              notes: section.notes,
              example: section.example,
              trace: section.trace,
              pitfall: section.pitfall,
            }}
          />
          <div className="courseContinue">
            <Link
              className="btn"
              href={
                following
                  ? "/coding/course/" + following.slug
                  : "/coding/course"
              }
            >
              {following ? "Read next lesson" : "Back to course"}{" "}
              <ArrowRight size={17} />
            </Link>
          </div>
        </div>
        <section className="panel stack">
          <h2 className="row">
            <LockKeyhole size={19} /> Practice and mock test
          </h2>
          <p>
            Premium includes a Python exercise and a four-question mock for this
            section. Try both for free in the first lesson.
          </p>
          <div className="row">
            <Link className="btn alt" href="/pricing#premium">
              See Premium <ArrowRight size={16} />
            </Link>
            <Link className="link" href={"/coding/course/" + taster.slug}>
              Try the free section
            </Link>
          </div>
          {!v.user && (
            <Link href="/login" className="link">
              Already have Premium? Log in
            </Link>
          )}
        </section>
      </main>
    );
  }
  const book = storageReady ? await notebook(v.owner) : { rev: 0, items: [] };
  const next = course
    .slice(index + 1)
    .concat(course.slice(0, index))
    .find((s) => progressOf(book, s.slug).step < 3);
  return (
    <CourseLesson
      key={slug}
      preview={!storageReady}
      lesson={lessonFor(section)}
      number={index + 1}
      total={course.length}
      initial={progressOf(book, slug)}
      next={
        next
          ? {
              slug: next.slug,
              title: next.title,
              locked: !canStudy(next, v.premium),
            }
          : null
      }
    />
  );
}
