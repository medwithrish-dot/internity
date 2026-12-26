// Lightweight, visible writing checks. No interview media is used for scoring.
type Cue = [label: string, pattern: RegExp, suggestion: string];
const reason: Cue = [
  "Reasoning",
  /\b(because|so that|in order to|since|which meant|to avoid|to make sure|therefore|rather than|as a result)\b/i,
  "Give the reason for one decision. What did you expect it to change?",
];
const evidence: Cue = [
  "Concrete evidence",
  /[0-9]|\b(feedback|confirmed|observed|measured|reported|approved|tested|compared|for example|for instance|demonstrated|verified|survey|reviewed|example)\b/i,
  "Name an observation, example or figure you can verify. A qualitative result is fine.",
];
const action: Cue = [
  "Personal action",
  /\bI\s+(?:personally\s+)?(?:did|spot|led|chose|decided|took|[a-z]+ed|built|made|wrote|ran|set|met|sent|spent|found|organised|gave|held|spoke|learnt|created|drew|taught|brought|kept|cut|saw|told|read|use|would|plan)\b/i,
  "Describe your own action in one sentence and give the team credit for shared work.",
];
const result: Cue = [
  "Outcome",
  /\b(result|outcome|improv\w*|reduc\w*|finish\w*|sav\w*|faster|grew|drop\w*|increas\w*|reached|changed|met|passed|delivered|achiev\w*|led to|as a result|missed|failed|cut|rose|fell|completed|resolved)\b/i,
  "Close with what changed, even if the outcome fell short.",
];
const reflection: Cue = [
  "Reflection",
  /\b(learn\w*|realised|realized|next time|in future|taught|would change|would now|differently|looking back|apply|applied)\b/i,
  "Explain what you learnt and one thing you would repeat or change.",
];
const caveat: Cue = [
  "Limits",
  /\b(assum\w*|risk\w*|if|unless|limitation|depend\w*|trade.off|constraint|uncertain\w*|alternativ\w*|however|except|otherwise)\b/i,
  "Name one assumption or risk that would change your answer.",
];
const nextStep: Cue = [
  "Recommendation",
  /\b(recommend\w*|suggest\w*|would|should|propose\w*|prioriti\w*|first|next step|choose|start)\b/i,
  "State the next action and who should own it.",
];
const example: Cue = [
  "Setting",
  /\b(during|when|at|while|in my|team|project|volunteer\w*|work|school|university|group|club|client|customer|task|course|internship|deadline|challenge)\b/i,
  "Give the reader a short setting and a specific challenge.",
];
const motivation: Cue = [
  "Interest",
  /\b(interest\w*|drawn|appeal\w*|enjoy\w*|excite\w*|want|motivat\w*|love|fascinat\w*|curious|keen|prefer\w*|value|like)\b/i,
  "Say which part of the work you enjoy and why it matters to you.",
];
const checks: Cue = [
  "Verification",
  /\b(check\w*|verify|validat\w*|test\w*|confirm\w*|compar\w*|monitor\w*|review\w*|measure\w*|reconcil\w*|benchmark\w*|sanity)\b/i,
  "Explain how you would verify your conclusion.",
];
const method: Cue = [
  "Method",
  /\b(first|next|then|finally|add\w*|subtract\w*|divid\w*|multip\w*|calculat\w*|formula|step|equal\w*|times|minus|plus)\b|[÷×=+]/i,
  "Talk through the calculation or reasoning in order.",
];
function rubric(kind: string): Cue[] {
  switch (kind) {
    case "Technical":
      return [method, evidence, reason, caveat, checks];
    case "Motivation":
      return [motivation, reason, example, action, reflection];
    case "Strengths":
      return [motivation, action, example, result, caveat];
    case "Case":
    case "Judgement":
    case "Commercial":
      return [nextStep, reason, evidence, caveat, checks];
    default:
      return [example, action, reason, result, reflection];
  }
}
export function reviewTranscript(text: string, kind: string) {
  const clean = text.trim().replace(/\s+/g, " ");
  const words = clean.match(/[\p{L}\d]+(?:[’'-][\p{L}\d]+)*/gu) ?? [];
  const enough = words.length >= 8;
  const rows = rubric(kind).map(([label, pattern, suggestion]) => {
    const match = clean.match(pattern);
    return { label, quote: match?.[0] ?? "", suggestion };
  });
  const found = rows.filter((row) => row.quote);
  const missing = rows.filter((row) => !row.quote);
  const sentence = clean
    .split(/(?<=[.!?])\s+/)
    .find(
      (line) =>
        result[1].test(line) || evidence[1].test(line) || action[1].test(line),
    );
  const anchor =
    sentence && sentence.length > 145 ? sentence.slice(0, 142) + "…" : sentence;
  return {
    score: enough ? found.length * 2 : null,
    words: words.length,
    found,
    missing,
    anchor,
  };
}
export function changedFigures(first: string, second: string) {
  function figures(t: string) {
    return new Set(t.match(/[£$€]?\d+(?:[.,]\d+)*(?:%|[kKmM]\b)?/g) ?? []);
  }
  const a = figures(first),
    b = figures(second);
  return [...new Set([...a, ...b])].filter((x) => a.has(x) !== b.has(x));
}
