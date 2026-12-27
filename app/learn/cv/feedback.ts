export const roles = {
  Finance: {
    action: "Try an accurate verb such as compared, reconciled or forecast.",
    method:
      "Which figures did you compare, and what did you check them against?",
    result:
      "Did someone use your analysis to challenge an assumption or choose a budget?",
  },
  Technology: {
    action: "Choose a specific contribution such as built, tested or debugged.",
    method:
      "Which component did you change? Name the tool or test that mattered.",
    result:
      "Which failure did the fix prevent? A test case can show the result without a usage figure.",
  },
  Law: {
    action:
      "Start with your contribution, such as researched, drafted or summarised.",
    method:
      "What did you check against the brief? Identify the source and the uncertainty you flagged.",
    result:
      "Could someone act on your summary or ask a more precise question? Keep client details private.",
  },
  Engineering: {
    action:
      "Try a precise verb such as modelled, assembled, tested or measured.",
    method: "Which constraint did you test and how did you measure it?",
    result:
      "What did you change after testing? Distinguish model predictions from measured performance.",
  },
  Consulting: {
    action:
      "Name your contribution, such as interviewed, prioritised or recommended.",
    method:
      "What did you compare across the options? Name the constraint and the evidence you used.",
    result:
      "How did your work help the team make a decision? Identify who used your recommendation.",
  },
  "Any role": {
    action:
      "Try a specific verb such as arranged, trained, investigated or resolved.",
    method:
      "What did you change or check? Mention a step another person could repeat.",
    result:
      "Who used your work? Say what they could do afterwards, even if you have no figures.",
  },
};
export type Role = keyof typeof roles;
export type Note = {
  topic: string;
  detail: string;
  kind: "edit" | "check" | "keep";
};

export function reviewBullet(draft: string, role: Role, requirement: string) {
  const text = draft.trim().replace(/^(?:[•*–-]|\d+[.)])\s+/, "");
  const words = text.split(/\s+/).filter(Boolean);
  const cues = roles[role];
  const notes: Note[] = [];
  const add = (topic: string, detail: string, kind: Note["kind"] = "edit") =>
    notes.push({ topic, detail, kind });
  if (!words.length) return { words: 0, notes };

  const opening = text.match(
    /^(?:i(?:'m| am| was)?|we|my (?:job|role)(?: was)?|responsible for|helped(?: out)?(?: with)?|assisted(?: with)?|worked (?:on|with)|involved in|participated in|tasked with)\b/i,
  );
  if (opening)
    add(
      "Your contribution",
      "“" +
        opening[0] +
        "” can slow down your opening. Start with the action you personally took. " +
        cues.action,
    );
  else if (
    /^(?:[a-z-]+ed|ran|built|wrote|led|drew|grew|cut|made|taught|won|sold|took|set|read|organise|manage|run|maintain|mentor|analyse|build|lead|write|design|deliver|test|review|train|support|create)\b/i.test(
      text,
    )
  ) {
    add(
      "Your contribution",
      "“" +
        words[0] +
        "” puts the action first. Keep it if it accurately describes your part in the work.",
      "keep",
    );
  } else
    add(
      "Your contribution",
      "Does “" +
        words.slice(0, 3).join(" ") +
        "” tell the reader what you did? " +
        cues.action,
      "check",
    );

  const method = text.match(
    /\b(?:using|by [a-z]+ing|through|against|via|(?:in|with) (?:Excel|SQL|R|Python)|comparing|matching|checking|reviewing|testing)\b/i,
  );
  if (method)
    add(
      "Method",
      "Check the detail around “" +
        method[0] +
        "”. Could a reader picture the step you took?",
      "check",
    );
  else add("Method", cues.method);
  const outcome = text.match(
    /\b(?:so (?:that |the |our |a |[a-z]+\s)|result(?:ing|ed) in|enabl(?:ed|ing)|allow(?:ed|ing)|sav(?:ed|ing)|reduc(?:ed|ing)|cut(?:ting)?|increas(?:ed|ing)|prevent(?:ed|ing)|rais(?:ed|ing)|grew|selected|adopted|used (?:by|to)|from .+ to |which |helped .+ (?:to |choose|agree|decide))\b/i,
  );
  if (outcome)
    add(
      "Outcome",
      "You may have described a result. Separate what actually happened from what you hoped would happen.",
      "check",
    );
  else add("Outcome", cues.result);
  const figures = text.match(/(?:£|\$|€)?\d+(?:[.,]\d+)*(?:[%+]|[kKmM]\b)?/g);
  if (figures)
    add(
      "Evidence",
      "Check " +
        figures.slice(0, 3).join(", ") +
        " against your own records. For a change, give a baseline and period. For a count, name what you counted.",
      "check",
    );
  else
    add(
      "Evidence",
      "A handover, a decision or a passing test can be evidence. Include a number only if you can explain its source.",
      "check",
    );
  const filler = text.match(
    /\b(?:very|really|successfully|various|excellent|hard[- ]working|passionate|results[- ]driven|highly motivated|team player|detail[- ]oriented|significantly|leveraged|synergy|utilised)\b/i,
  );
  if (filler)
    add(
      "Plain English",
      "Try cutting “" +
        filler[0] +
        "”. Would the remaining facts show the same strength? Use a concrete detail if something is missing.",
    );
  if (words.length > 35)
    add(
      "Length",
      "At " +
        words.length +
        " words, this may stretch beyond two lines. Keep the strongest result and move any second task to its own bullet.",
    );
  else if (words.length < 8)
    add(
      "Detail",
      "This is a short starting point. Name one specific task, how you did it and who benefited.",
    );
  const phrase = requirement.trim();
  if (phrase) {
    const normalise = (s: string) => s.toLowerCase().replace(/\s+/g, " ");
    const tokens = (s: string) =>
      " " +
      normalise(s)
        .replace(/[^\p{L}\p{N}+#]+/gu, " ")
        .trim() +
      " ";
    const found =
      tokens(phrase).trim().length > 0 && tokens(text).includes(tokens(phrase));
    add(
      "Vacancy fit",
      found
        ? "You mention “" +
            phrase +
            "”. Would the surrounding example prove it if you removed that phrase?"
        : "Look for evidence of “" +
            phrase +
            "”. Explain the connection in your own words. Matching the exact wording is optional.",
      "check",
    );
  }
  return { words: words.length, notes };
}
