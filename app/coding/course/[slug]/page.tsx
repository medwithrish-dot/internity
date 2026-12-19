import { notFound } from "next/navigation";
import Link from "next/link";
import { LockKeyhole, ArrowLeft, ArrowRight } from "lucide-react";
import { course, canStudy, lessonFor, taster } from "@/lib/course";
import { progressOf } from "@/lib/courseProgress";
import { notebook, viewer } from "@/lib/store";
import CourseLesson from "@/components/CourseLesson";

export default async function Page({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = course.findIndex((s) => s.slug === slug);
  if (index < 0) notFound();
  const section = course[index],
    v = await viewer();
  if (!canStudy(section, v.premium))
    return (
      <main className="page narrow stack">
        <Link className="link" href="/coding/course">
          <ArrowLeft size={16} /> All sections
        </Link>
        <section className="panel stack">
          <div className="row eyebrow">
            <LockKeyhole size={17} /> Section {index + 1} · Premium
          </div>
          <h1>{section.title}</h1>
          <p>{section.goal}</p>
          <p>
            Premium opens all {course.length} sections, including worked
            examples, coding practice and a mock test for each topic.
          </p>
          <div className="row">
            <Link className="btn" href="/pricing#premium">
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
  const book = await notebook(v.owner);
  const next = course
    .slice(index + 1)
    .concat(course.slice(0, index))
    .find((s) => progressOf(book, s.slug).step < 3);
  return (
    <CourseLesson
      key={slug}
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
