// A4 CV with section rules and right-aligned tab stops for dates and locations.
export const dynamic = "force-static";

const template = String.raw`{\rtf1\ansi\deff0
{\fonttbl{\f0\froman Times New Roman;}}
\paperw11907\paperh16840\margl935\margr935\margt850\margb850
\pard\qc\f0\fs44\b [Full name]\b0\par
\fs21 [City]  |  [Phone]  |  [Professional email]  |  [Profile link]\par
\pard\brdrb\brdrs\brdrw12\sb170\sa75\fs26\scaps Education\scaps0\par
\pard\tqr\tx10000\fs22\b [University]\b0\tab [Start - Expected graduation]\par
\i [Degree and subject, predicted result]\tab [Location]\i0\par
\pard\li410\fi-240\tx410\sa35\fs22\bullet\tab [Relevant modules and achieved results]\par
\bullet\tab [An assessed project or academic award]\par
\pard\tqr\tx10000\sb80\b [School or college]\b0\tab [Dates]\par
\pard\li410\fi-240\tx410\bullet\tab [Qualifications and achieved grades]\par
\pard\brdrb\brdrs\brdrw12\sb170\sa75\fs26\scaps Projects and competitions\scaps0\par
\pard\tqr\tx10000\fs22\b [Project or competition]\b0\tab [Month year]\par
\i [Role and team]\tab [Location]\i0\par
\pard\li410\fi-240\tx410\sa35\bullet\tab [Problem, your method and how you tested the result]\par
\bullet\tab [What the team delivered and how you contributed]\par
\pard\tqr\tx10000\sb80\b [Independent project]\b0\tab [Month year]\par
\pard\li410\fi-240\tx410\bullet\tab [What you built or investigated and what you learned]\par
\pard\brdrb\brdrs\brdrw12\sb170\sa75\fs26\scaps Work experience\scaps0\par
\pard\tqr\tx10000\fs22\b [Employer or organisation]\b0\tab [Month year - Present]\par
\i [Position]\tab [Location]\i0\par
\pard\li410\fi-240\tx410\sa35\bullet\tab [Action you took, method and outcome]\par
\bullet\tab [Decision you supported, its scale and impact]\par
\pard\tqr\tx10000\sb80\b [Organisation]\b0\tab [Month year - Month year]\par
\i [Part-time or volunteer role]\tab [Location]\i0\par
\pard\li410\fi-240\tx410\sa35\bullet\tab [Problem you solved and who benefited]\par
\bullet\tab [Responsibility or change you introduced]\par
\pard\brdrb\brdrs\brdrw12\sb170\sa75\fs26\scaps Skills and interests\scaps0\par
\pard\li410\fi-240\tx410\fs22\sa35\bullet\tab \b Skills\b0  - [Tool, method and where you applied it]\par
\bullet\tab \b Languages\b0  - [Language and proficiency if relevant]\par
\bullet\tab \b Interests\b0  - [Specific activity you would enjoy discussing]\par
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
