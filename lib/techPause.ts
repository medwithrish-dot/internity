const tech = new Set(
  "software data ai product security cloud fintech backend frontend data-engineering sre ml-engineering".split(
    " ",
  ),
);
export function pausedTechnology(path: string, p: URLSearchParams) {
  if (/^\/coding(\/|$)/.test(path)) return true;
  if (
    path === "/learn/courses" &&
    [
      "python",
      "javascript",
      "algorithms",
      "dynamic",
      "data",
      "graphs",
      "systems",
    ].includes(p.get("course") || "")
  )
    return true;
  if (
    !/^\/(plan|learn|mocks|practice|interviews|shortlist|assessments)(\/|$)/.test(
      path,
    ) &&
    path !== "/"
  )
    return false;
  if (
    ["career", "fromPlan", "compare", "pack", "focus"].some((k) =>
      tech.has(p.get(k) || ""),
    )
  )
    return true;
  if (
    /^path-(software|data|ai|product|security|cloud|fintech|backend|frontend|sre|ml-engineering)-/.test(
      p.get("q") || "",
    )
  )
    return true;
  return (
    tech.has(p.get("role") || "") &&
    !["consulting", "tech-consulting"].includes(
      p.get("fromPlan") || p.get("career") || "",
    )
  );
}
