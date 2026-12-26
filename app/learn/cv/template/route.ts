// One-column A4 document in rich text, with editable placeholders only.
export const dynamic = "force-static";

const template = String.raw`{\rtf1\ansi\deff0
{\fonttbl{\f0\fswiss Arial;}}
\paperw11907\paperh16840\margl1134\margr1134\margt1134\margb1134
\pard\f0\fs36\b [Full name]\b0\par
\fs21 [City]  |  [Phone]  |  [Professional email]  |  [Relevant portfolio link]\par
\pard\sb240\sa100\fs24\b EDUCATION\b0\par
\pard\sa50\fs22\b [University]  |  [Degree and subject]\b0\par
\fs21 [Start year] - [Expected graduation year]  |  [Achieved or predicted result, if available]\par
[Relevant modules or assessed project]\par
\pard\sb120\fs22\b [School or college]\b0\par
\fs21 [Dates]  |  [Qualifications and achieved grades if requested]\par
\pard\sb240\sa100\fs24\b EXPERIENCE\b0\par
\pard\sa50\fs22\b [Employer or organisation]  |  [Role]\b0\par
\fs21 [Month year] - [Month year or Present]\par
\pard\li320\fi-320\sa70\fs21\bullet\tab [Action you took, method and outcome]\par
\bullet\tab [Another relevant task, with its scale or evidence of quality]\par
\pard\sb120\fs22\b [Organisation]  |  [Part-time or volunteering role]\b0\par
\fs21 [Month year] - [Month year or Present]\par
\pard\li320\fi-320\sa70\fs21\bullet\tab [Problem, your own contribution and who benefited]\par
\pard\sb240\sa100\fs24\b PROJECTS AND LEADERSHIP\b0\par
\pard\sa50\fs22\b [Project or society]  |  [Your role]\b0\par
\fs21 [Month year] - [Month year or Present]\par
\pard\li320\fi-320\sa70\fs21\bullet\tab [What you made or organised and how you checked it]\par
\bullet\tab [How the result was used, or what you changed after feedback]\par
\pard\sb240\sa100\fs24\b SKILLS AND INTERESTS\b0\par
\pard\sa60\fs21 [Skill] - [Where and how you used it]\par
[Languages and level of proficiency, if relevant]\par
[Specific interest or regular activity]\par
}`;

export function GET() {
  return new Response(template, {
    headers: {
      "Content-Type": "application/rtf",
      "Content-Disposition": 'attachment; filename="Internity-student-CV.rtf"',
      "X-Content-Type-Options": "nosniff",
    },
  });
}
