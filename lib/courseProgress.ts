import { rows, type Notebook, type CourseProgress } from "./notebook.ts";
import { course, type Section } from "./course.ts";

export function progressOf(book: Notebook, slug: string): CourseProgress {
  return (
    rows(book, "course").find((row) => row.id === slug)?.value ?? {
      step: 0,
      best: null,
    }
  );
}

export function nextSection(book: Notebook) {
  return course.find((section) => progressOf(book, section.slug).step < 3);
}

export function assess(
  section: Section,
  previous: CourseProgress,
  action: unknown,
  answers: unknown,
  codePassed: unknown,
) {
  const step = previous.step;
  if (action === "notes")
    return { progress: { ...previous, step: Math.max(step, 1) } };
  if (action === "practice" && step >= 1 && codePassed === true)
    return { progress: { ...previous, step: Math.max(step, 2) } };
  if (
    action !== "submit" ||
    step < 2 ||
    typeof codePassed !== "boolean" ||
    !Array.isArray(answers) ||
    answers.length !== section.questions.length ||
    !section.questions.every(
      (q, i) =>
        Number.isInteger(answers[i]) && q.options[answers[i]] !== undefined,
    )
  )
    return null;
  const feedback = section.questions.map(({ answer, why }, i) => ({
    answer,
    why,
    correct: answer === answers[i],
  }));
  const score = feedback.filter((q) => q.correct).length + Number(codePassed);
  const passed = score >= 3 && codePassed;
  return {
    progress: {
      step: passed ? 3 : step,
      best: Math.max(previous.best ?? 0, score),
    },
    report: {
      score,
      passed,
      feedback,
      solution: section.mock.solution,
      hint: section.mock.hint,
    },
  };
}
export type CourseResult = NonNullable<ReturnType<typeof assess>>;
